import striptags from 'striptags';
import {
  carriersForTrackingNumber,
  deliveryCompanyForUrl,
  DeliveryCompany,
  isTrackingNumberForCompany,
  normalizeTrackingNumberInput,
  trackingNumberFromUrl
} from './carrier.js';
import { decodeEntities } from './strip-html.js';

/* Pulls the trackable shipments out of a forwarded email. The original
   scraper regexed raw MIME (decoding base64 parts by hand); here mailparser
   has already produced text and html, so the url regex runs over both.
   A link counts when its host is a known carrier AND it carries a token in
   that carrier's own tracking-number format (see carrier.ts), so the
   "manage your preferences" and campaign links that ride in the same
   emails are left alone. One link per tracking number.

   Store emails (Shopify, eBay) carry no carrier link at all: every link is
   the store's own click-tracking redirect, and the number is only printed
   in the body ("UPS tracking number: 1Z..."). So when no carrier link is
   found, the body text is read for a number instead (see
   extractTrackingNumbersFromText). */

export interface TrackableLink {
  // null when the number was read out of the body text: there is no link,
  // and the app builds the carrier's tracking url from the number
  url: string | null;
  company: DeliveryCompany;
  trackingNumber: string;
}

const URL_PATTERN = /https?:\/\/[^\s<>"'()\]]+/gi;

function cleanUrl(raw: string): string {
  let url = raw
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/=3D/g, '=');
  // Trailing punctuation that belongs to the sentence, not the link
  url = url.replace(/[.,;:!?]+$/, '');
  while (url.endsWith('/')) {
    url = url.slice(0, -1);
  }
  return url;
}

export function extractUrls(content: string): string[] {
  const matches = content.match(URL_PATTERN) || [];
  const seen = new Set<string>();
  const urls: string[] = [];
  for (const match of matches) {
    const url = cleanUrl(match);
    if (!url || seen.has(url)) {
      continue;
    }
    try {
      new URL(url);
    } catch {
      continue;
    }
    seen.add(url);
    urls.push(url);
  }
  return urls;
}

/* How each carrier is named in the sentence that introduces a number. */
const CARRIER_NAMES: { company: DeliveryCompany; pattern: RegExp }[] = [
  { company: 'ups', pattern: /\bUPS\b|\bUnited Parcel Service\b/gi },
  { company: 'fedex', pattern: /\bFedEx\b|\bFederal Express\b/gi },
  { company: 'usps', pattern: /\bUSPS\b|\bU\.?S\.? Postal Service\b|\bUnited States Postal Service\b/gi },
  { company: 'dhl', pattern: /\bDHL\b/gi },
  { company: 'canada_post', pattern: /\bCanada Post\b|\bPostes Canada\b/gi },
  { company: 'purolator', pattern: /\bPurolator\b/gi }
];

// "tracking number", "Track your shipment", "Numéro de suivi", "waybill"
const TRACKING_CUE = /track|suivi|waybill|\bAWB\b/i;

// The one format no other number looks like, so it needs no introduction
const UPS_1Z = /^1Z[0-9A-Z]{16}$/;

// How far back from a number its carrier and "tracking" have to appear.
// Store emails put them on the same line or the two lines above.
const CONTEXT_CHARS = 100;

const EMAIL_ADDRESS_PATTERN = /[^\s<>()\[\]]+@[^\s<>()\[\]]+/g;
const TOKEN_PATTERN = /(?<![A-Za-z0-9])[A-Za-z0-9]{8,34}(?![A-Za-z0-9])/g;

/* The words a person reads in an html email. Tags become spaces so that
   neighbouring cells ("Tracking" | "9400...") stay separate words. */
export function htmlToVisibleText(html: string): string {
  if (!html) {
    return '';
  }
  const body = html
    .replace(/<(script|style|head|noscript|svg|template)\b[^>]*>[\s\S]*?<\/\1>/gi, ' ')
    .replace(/<!--[\s\S]*?-->/g, ' ');
  return decodeEntities(striptags(body, [], ' '));
}

function nearestNamedCarrier(context: string, fitting: DeliveryCompany[]): DeliveryCompany | null {
  let nearest: DeliveryCompany | null = null;
  let nearestAt = -1;
  for (const { company, pattern } of CARRIER_NAMES) {
    if (!fitting.includes(company)) {
      continue;
    }
    for (const match of context.matchAll(pattern)) {
      if (match.index > nearestAt) {
        nearestAt = match.index;
        nearest = company;
      }
    }
  }
  return nearest;
}

/* Tracking numbers printed in the body of an email. Plain digits mean
   nothing by themselves (an order number, a phone number and a FedEx
   number can all be 12 digits), so a number only counts when:
     - it is a UPS 1Z number, which nothing else resembles; or
     - just before it the email names a carrier whose format the number
       fits, and says "tracking" ("USPS Ground Advantage / Tracking / 9400...").
   Urls and email addresses are dropped first: tokens inside them are the
   link pass's business, not prose. */
export function extractTrackingNumbersFromText(text: string): TrackableLink[] {
  const prose = text.replace(URL_PATTERN, ' ').replace(EMAIL_ADDRESS_PATTERN, ' ');
  const byTrackingNumber = new Map<string, TrackableLink>();

  for (const match of prose.matchAll(TOKEN_PATTERN)) {
    const trackingNumber = normalizeTrackingNumberInput(match[0]);
    if (byTrackingNumber.has(trackingNumber)) {
      continue;
    }
    const fitting = carriersForTrackingNumber(trackingNumber);
    if (fitting.length === 0) {
      continue;
    }

    let company: DeliveryCompany | null = null;
    if (UPS_1Z.test(trackingNumber)) {
      company = 'ups';
    } else {
      const context = prose.slice(Math.max(0, match.index - CONTEXT_CHARS), match.index);
      if (TRACKING_CUE.test(context)) {
        company = nearestNamedCarrier(context, fitting);
      }
    }
    if (company) {
      byTrackingNumber.set(trackingNumber, { url: null, company, trackingNumber });
    }
  }
  return [...byTrackingNumber.values()];
}

export function extractTrackableLinks(text: string, html: string): TrackableLink[] {
  const byTrackingNumber = new Map<string, TrackableLink>();
  for (const url of extractUrls(`${text}\n${html}`)) {
    const company = deliveryCompanyForUrl(url);
    if (company === 'unknown') {
      continue;
    }
    const trackingNumber = trackingNumberFromUrl(url, company);
    if (!isTrackingNumberForCompany(company, trackingNumber)) {
      continue;
    }
    const key = trackingNumber.toLowerCase();
    if (!byTrackingNumber.has(key)) {
      byTrackingNumber.set(key, { url, company, trackingNumber });
    }
  }
  if (byTrackingNumber.size > 0) {
    return [...byTrackingNumber.values()];
  }

  // No carrier link: a carrier link is the stronger evidence, so the body
  // text is only read when there is none
  return extractTrackingNumbersFromText(`${text}\n${htmlToVisibleText(html)}`);
}
