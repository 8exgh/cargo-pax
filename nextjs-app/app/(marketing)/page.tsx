import Link from 'next/link';
import PhoneNotifications from '@/components/marketing/PhoneNotifications';
import { JsonLd, organizationSchema, pageMetadata, webSiteSchema } from '@/lib/seo';

export const metadata = pageMetadata({
  path: '/',
  title: 'CargoPax: parcel tracking from your shipping emails',
  description:
    'Forward a shipping email to your own @cargopax.ca address and get a phone notification when the parcel ships, goes out for delivery and arrives. UPS, FedEx, USPS, DHL, Canada Post and Purolator in one shared view.',
  keywords: ['email package tracking', 'shared package tracking', 'multi-carrier parcel tracker']
});

const WITHOUT = [
  'Dig the tracking number out of every order email',
  'Keep a tab open for each carrier: UPS, Canada Post, USPS, FedEx…',
  'Refresh to find out whether today is the day',
  'Miss the knock because nobody knew it was out for delivery',
  'Ask around the office whether the parcel came'
];

const WITH = [
  'Forward the email. The tracking number is found for you',
  'Every parcel from every carrier on one page',
  'Checked for you every day, and every hour on delivery day',
  'A notification on your phone when it is out for delivery',
  'Everyone in your organization sees the same list'
];

const DASHBOARD_POINTS = [
  {
    title: 'Where each parcel is, at a glance',
    body: 'Label created, on the way, out for delivery, delivered, with the date of each step and the carrier’s estimated delivery date.'
  },
  {
    title: 'One page for every carrier',
    body: 'UPS next to Canada Post next to USPS. No more working out which site a number belongs to.'
  },
  {
    title: 'It keeps checking so you do not have to',
    body: 'Every parcel is re-checked daily until it arrives, and hourly on the day it is due, so “out for delivery” reaches you in time to be home.'
  }
];

const INSTALL_STEPS = [
  { title: 'Open cargopax.ca on your phone', body: 'Sign in with the same account you use on your computer.' },
  {
    title: 'Add it to your Home Screen',
    body: 'On iPhone, tap Share in Safari, then Add to Home Screen. On Android, choose Install app from Chrome’s menu.'
  },
  { title: 'Turn on notifications', body: 'In Settings, tap Turn on notifications. That is it: no app store, no account to link.' }
];

const STEPS = [
  {
    title: 'You get your own address',
    body: 'Signing up gives your organization a real mailbox, yours@cargopax.ca. It is an actual inbox with IMAP and SMTP, not a webhook.'
  },
  {
    title: 'You forward the shipping email',
    body: 'The order confirmation from the shop, or the notice from the carrier. Nothing to copy out of it, and no browser extension.'
  },
  {
    title: 'CargoPax finds what is trackable',
    body: 'It reads the email, keeps the links that carry a real tracking number in that carrier’s format, and ignores the marketing links sitting next to them.'
  },
  {
    title: 'It follows the parcel and tells you',
    body: 'Label created, on the way, out for delivery, delivered — by email, and as a notification on your phone if you want one.'
  }
];

export default function Home() {
  return (
    <>
      <JsonLd data={organizationSchema()} />
      <JsonLd data={webSiteSchema()} />

      <section className="max-w-6xl mx-auto px-4 pt-14 pb-12 lg:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_auto]">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-blue-700">
              Parcel tracking without the checking
            </p>
            <h1 className="mt-3 text-4xl sm:text-5xl font-bold text-gray-900 tracking-tight text-balance">
              Know the moment your parcel is out for delivery
            </h1>
            <p className="mt-5 text-lg text-gray-700 max-w-xl leading-8">
              Forward the shipping email to your own <span className="font-mono">@cargopax.ca</span> address, once.
              CargoPax finds the tracking number, keeps checking with the carrier, and puts a notification on your
              phone when the parcel ships, when it is out for delivery, and when it arrives.
            </p>
            <ul className="mt-6 space-y-2 text-gray-800">
              {['No tracking numbers to copy', 'No carrier websites to refresh', 'No app store: add it to your Home Screen'].map(
                item => (
                  <li key={item} className="flex items-start gap-2">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                )
              )}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/register"
                className="bg-blue-600 text-white px-5 py-3 rounded-md hover:bg-blue-700 font-medium"
              >
                Create an account
              </Link>
              <Link
                href="/how-it-works"
                className="px-5 py-3 rounded-md border border-gray-300 text-gray-800 hover:bg-gray-50 font-medium"
              >
                See how it works
              </Link>
            </div>
            <p className="mt-4 text-sm text-gray-500">
              Works with UPS, FedEx, USPS, DHL, Canada Post and Purolator.{' '}
              <Link href="/carriers" className="text-blue-700 hover:underline">
                What we read from each carrier
              </Link>
              .
            </p>
          </div>
          <div>
            <PhoneNotifications />
            <p className="mt-4 text-center text-sm text-gray-500 max-w-[320px] mx-auto">
              What arrives on your lock screen. The wording is exactly what CargoPax sends.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-50" aria-labelledby="difference">
        <div className="max-w-5xl mx-auto px-4 py-14">
          <h2 id="difference" className="text-2xl sm:text-3xl font-semibold text-gray-900 text-center text-balance">
            Stop chasing parcels. Let them report in.
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h3 className="font-semibold text-gray-500">Tracking parcels the usual way</h3>
              <ul className="mt-4 space-y-3">
                {WITHOUT.map(item => (
                  <li key={item} className="flex items-start gap-3 text-gray-600">
                    <CrossIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border-2 border-blue-600 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-blue-700">With CargoPax</h3>
              <ul className="mt-4 space-y-3">
                {WITH.map(item => (
                  <li key={item} className="flex items-start gap-3 text-gray-900">
                    <CheckIcon />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-16" aria-labelledby="one-page">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
          <figure>
            <img
              src="/screenshots/dashboard.webp"
              alt="The CargoPax dashboard: the organization's forwarding address at the top, then a list of shipments from UPS, Canada Post and USPS, each with a four-step journey and an estimated delivery date."
              width={1536}
              height={1733}
              loading="lazy"
              decoding="async"
              className="w-full h-auto rounded-xl border border-gray-200 shadow-xl"
            />
            <figcaption className="mt-3 text-sm text-gray-500 text-center">
              The CargoPax dashboard, with sample parcels.
            </figcaption>
          </figure>
          <div>
            <h2 id="one-page" className="text-2xl sm:text-3xl font-semibold text-gray-900 text-balance">
              Every parcel you are waiting for, on one page
            </h2>
            <dl className="mt-8 space-y-6">
              {DASHBOARD_POINTS.map(point => (
                <div key={point.title}>
                  <dt className="font-semibold text-gray-900">{point.title}</dt>
                  <dd className="mt-1 text-gray-700 leading-7">{point.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b from-blue-700 to-indigo-900 text-white" aria-labelledby="on-your-phone">
        <div className="max-w-5xl mx-auto px-4 py-16">
          <h2 id="on-your-phone" className="text-2xl sm:text-3xl font-semibold text-balance">
            Notifications like an app, without the app store
          </h2>
          <p className="mt-4 text-blue-100 max-w-2xl leading-7">
            CargoPax installs from the browser in a few seconds and sends system notifications on iPhone, iPad and
            Android, right next to your messages. Prefer email? Every update arrives there too.
          </p>
          <ol className="mt-10 grid gap-6 sm:grid-cols-3">
            {INSTALL_STEPS.map((step, index) => (
              <li key={step.title} className="rounded-xl bg-white/10 p-5 ring-1 ring-white/15">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-white text-blue-700 text-sm font-semibold">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold">{step.title}</h3>
                <p className="mt-1 text-blue-100 leading-7">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-semibold text-gray-900">How it works</h2>
          <ol className="mt-6 grid gap-6 sm:grid-cols-2">
            {STEPS.map((step, index) => (
              <li key={step.title} className="bg-white rounded-lg border border-gray-200 p-5">
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-blue-600 text-white text-sm font-semibold">
                  {index + 1}
                </span>
                <h3 className="mt-3 font-semibold text-gray-900">{step.title}</h3>
                <p className="mt-1 text-gray-700 leading-7">{step.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-gray-700">
            <Link href="/how-it-works" className="text-blue-700 underline">
              The longer version, including what happens to the email itself
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold text-gray-900">Built for a team, not just a person</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <div>
            <h3 className="font-semibold text-gray-900">One shared view</h3>
            <p className="mt-1 text-gray-700 leading-7">
              Everyone in your organization sees the same parcels. Whoever ordered it, whoever is waiting for it.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Read-only by default</h3>
            <p className="mt-1 text-gray-700 leading-7">
              People you add can see every shipment and ask for a fresh check, without being able to change what
              is tracked.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">Sorted your way</h3>
            <p className="mt-1 text-gray-700 leading-7">
              Put parcels into groups by project, client or person, so everyone finds theirs without scrolling.
            </p>
          </div>
        </div>
        <p className="mt-7">
          <Link href="/shared-package-tracking" className="text-blue-700 underline">
            See how shared package tracking works for small teams
          </Link>
          .
        </p>
      </section>

      <section className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h2 className="text-2xl font-semibold text-gray-900">Why forwarding, instead of connecting an account</h2>
          <p className="mt-4 text-gray-700 leading-7 max-w-3xl">
            Carrier APIs need an account with each carrier, and most of them expect a business relationship
            before they will tell you where your own parcel is. Shipping emails need none of that: the shop
            already sent you one, and it already contains the tracking link. Forwarding turns a thing you were
            going to delete into the thing that does the work.
          </p>
          <p className="mt-4 text-gray-700 leading-7 max-w-3xl">
            It also means CargoPax never needs your mailbox password or read access to your inbox. You send it
            one email at a time, and it only ever sees what you forward.
          </p>
          <p className="mt-6 text-gray-700">
            Read:{' '}
            <Link href="/blog/track-packages-from-email-without-inbox-access" className="text-blue-700 underline">
              how email tracking works without giving an app your inbox
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold text-gray-900">Practical package tracking guides</h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-3">
          <article className="rounded-lg border border-gray-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Guide</p>
            <h3 className="mt-2 font-semibold text-gray-900">
              <Link href="/blog/track-multiple-packages-in-one-place" className="hover:text-blue-700">
                Track multiple packages in one place
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Compare carrier tabs, inbox features, universal apps and forwarding.</p>
          </article>
          <article className="rounded-lg border border-gray-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Teams</p>
            <h3 className="mt-2 font-semibold text-gray-900">
              <Link href="/blog/shared-package-tracking-workflow-for-small-teams" className="hover:text-blue-700">
                A small-team receiving workflow
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Make ordering, arrival updates and handoffs visible to the same people.</p>
          </article>
          <article className="rounded-lg border border-gray-200 p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-blue-700">Behind the tracking</p>
            <h3 className="mt-2 font-semibold text-gray-900">
              <Link href="/blog/what-carrier-tracking-pages-actually-say" className="hover:text-blue-700">
                What carrier pages actually say
              </Link>
            </h3>
            <p className="mt-2 text-sm leading-6 text-gray-600">Why overlapping numbers, missing years and rendered pages cause wrong answers.</p>
          </article>
        </div>
        <p className="mt-6">
          <Link href="/blog" className="text-blue-700 underline">Browse all package tracking guides</Link>.
        </p>
      </section>

      <section className="border-t border-gray-200 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4 py-14">
          <h2 className="text-2xl font-semibold text-gray-900">Start with one parcel</h2>
          <p className="mt-3 text-gray-700 leading-7 max-w-2xl">
            Create an account, forward the next shipping email you get, and see whether the dates it shows you
            match the ones the carrier eventually delivers on.
          </p>
          <Link
            href="/register"
            className="mt-6 inline-block bg-blue-600 text-white px-5 py-3 rounded-md hover:bg-blue-700 font-medium"
          >
            Create an account
          </Link>
        </div>
      </section>
    </>
  );
}

function CheckIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-blue-600">
      <path
        fillRule="evenodd"
        d="M16.7 5.3a1 1 0 0 1 0 1.4l-8 8a1 1 0 0 1-1.4 0l-4-4a1 1 0 1 1 1.4-1.4L8 12.6l7.3-7.3a1 1 0 0 1 1.4 0Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

function CrossIcon() {
  return (
    <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-gray-400">
      <path d="M5.3 5.3a1 1 0 0 1 1.4 0L10 8.6l3.3-3.3a1 1 0 1 1 1.4 1.4L11.4 10l3.3 3.3a1 1 0 0 1-1.4 1.4L10 11.4l-3.3 3.3a1 1 0 0 1-1.4-1.4L8.6 10 5.3 6.7a1 1 0 0 1 0-1.4Z" />
    </svg>
  );
}
