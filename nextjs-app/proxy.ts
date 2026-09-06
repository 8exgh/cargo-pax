import { NextResponse, type NextRequest } from 'next/server';
import { getSiteUrl } from '@/lib/site';

/* One canonical origin, enforced at the request rather than only declared.

   The app answers on more than one hostname (cargopax.ca and the older
   cargopax.fusenv.com alias) and, because nothing forces HTTPS at the edge,
   over plain http as well. Every public page carries a canonical tag, but
   Search Console still listed http://cargopax.ca/ as an "alternate page with
   proper canonical tag": a crawler fetched it, received a complete page, and
   had to reconcile two copies. A permanent redirect leaves it one copy.

   Only requests that arrived through Cloudflare are touched, and Cloudflare
   is recognised by the headers only its edge adds (cf-visitor, cf-ray,
   cf-connecting-ip), which the tunnel passes through to the container.
   x-forwarded-proto on its own proves nothing: `next start` stamps it on
   every request it receives, so the background processor, the Docker
   HEALTHCHECK and the deploy readiness loop, which all talk to the container
   directly, would otherwise be redirected too. They carry no Cloudflare
   header and are left alone, as is `next dev`, which is not production. */

const site = new URL(getSiteUrl());

function visitorScheme(headers: Headers): 'http' | 'https' | null {
  const visitor = headers.get('cf-visitor');
  if (visitor) {
    const match = /"scheme"\s*:\s*"(https?)"/i.exec(visitor);
    if (match) return match[1].toLowerCase() as 'http' | 'https';
  }
  if (headers.has('cf-ray') || headers.has('cf-connecting-ip')) {
    const forwarded = (headers.get('x-forwarded-proto') ?? '').split(',')[0].trim().toLowerCase();
    if (forwarded === 'http' || forwarded === 'https') return forwarded;
  }
  return null;
}

/* A bare address is never a hostname to consolidate onto the canonical one.
   Should the tunnel ever hand the container its own address as Host, this
   keeps the scheme redirect a single hop rather than a loop. */
const ADDRESS_HOST = /^(localhost|\d{1,3}(\.\d{1,3}){3}|\[[^\]]*\])(:\d+)?$/i;

export function proxy(request: NextRequest) {
  if (process.env.NODE_ENV !== 'production') return NextResponse.next();

  const scheme = visitorScheme(request.headers);
  if (!scheme) return NextResponse.next();

  const host = (request.headers.get('host') ?? '').trim().toLowerCase();
  const wrongScheme = scheme !== site.protocol.replace(':', '');
  const wrongHost = host !== site.host && !ADDRESS_HOST.test(host);
  if (!wrongScheme && !wrongHost) return NextResponse.next();

  const target = new URL(request.nextUrl.pathname + request.nextUrl.search, site);
  return NextResponse.redirect(target, 308);
}

export const config = {
  // Everything except Next's hashed build assets, which a browser only ever
  // requests from a page that has already landed on the right origin.
  matcher: ['/((?!_next/static|_next/image).*)']
};
