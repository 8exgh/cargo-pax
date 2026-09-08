# Carrier keyword research — 8 September 2026

## Recommended post

**Tracking number formats: UPS, DHL, FedEx and Canada Post**

- Primary topic: `tracking number format`.
- Supporting intent: `what carrier is my tracking number`.
- Carrier variants: `UPS tracking number format`, `DHL tracking number format`, `FedEx tracking number format`, `Canada Post tracking number format`.
- Path: `/blog/tracking-number-format-ups-dhl-fedex-canada-post`.
- Reader: a Canadian recipient with a number but no clear carrier or service name.
- Useful outcome: identify likely carriers, confirm the service, and keep the carrier link with the shipment in CargoPax.

## Method and limits

Reviewed live web search results, the existing CargoPax articles, official carrier documentation and the app's tracking-input behaviour. Queries used English and Canadian terms where relevant; this was not a location-controlled Google Canada ranking audit. Results are a dated sample, not a measurement of demand.

No Keyword Planner, Search Console, Ahrefs or Semrush metrics were available in this research. Monthly search volume, keyword difficulty, CPC and expected traffic are **unmeasured**. Priorities below are editorial judgments about search intent, product fit and existing coverage. They do not imply low competition or a ranking forecast. Closely related phrases are keyword candidates, not confirmed autocomplete or People Also Ask entries.

Representative queries reviewed:

- `UPS vs DHL vs FedEx vs Canada Post shipping Canada cheapest`
- `UPS DHL FedEx Canada Post customs fees self clear Canada`
- `UPS DHL FedEx Canada Post tracking all packages one place`
- `Canada package tracking multiple carriers app`
- `UPS DHL FedEx Canada Post tracking number format identify carrier`
- Each carrier's exact `tracking number format` phrase.
- `"what carrier" "tracking number"`
- Follow-up queries restricted to the carriers' domains to verify format claims.

## Keyword opportunities

| Cluster / candidate phrases | Reader intent | Evidence and fit | Editorial priority |
| --- | --- | --- | --- |
| `tracking number format`; `what carrier is my tracking number`; `identify carrier by tracking number` | Identify the correct tracking service | Results included format guides and a carrier detector. CargoPax has matching functionality, and no existing article owns this question. | Write now |
| `UPS tracking number format`; `UPS tracking number starts with 1Z` | Recognize a UPS number and understand exceptions | UPS documents several accepted formats. The existing UPS/FedEx post only briefly addresses carrier ambiguity. | Section in this post |
| `DHL tracking number format`; `DHL Express vs eCommerce tracking`; `DHL 10 digit tracking number` | Choose the correct DHL service | Official Express and eCommerce documentation distinguishes the formats. This is useful detail absent from a generic carrier list. | Section in this post |
| `FedEx tracking number format`; `12 digit tracking number carrier` | Identify a numeric reference | FedEx documents 12-digit Express numbers, while UPS also accepts a 12-digit format. Explain why a length match needs confirmation. | Section in this post |
| `Canada Post tracking number format`; `Canada Post 16 digit tracking number`; `Canada Post delivery notice card tracking` | Recognize parcel and delivery-notice references | Canada Post documents parcel formats separately from its 15-digit notice-card number. | Section in this post |
| `UPS tracking`; `DHL tracking Canada`; `FedEx tracking Canada`; `Canada Post tracking` | Perform a tracking lookup | Official tracking forms are the natural destination; examples are linked below. These are broad seeds, not the new article's primary promise. | Support naturally in copy |
| `DHL tracking not updating`; `FedEx tracking not updating`; `Canada Post tracking not updating` | Troubleshoot missing scans | Already addressed by the September 4 article. | Link to existing post |
| `track UPS FedEx Canada Post in one place`; `multi carrier package tracking Canada` | Consolidate incoming packages | Fits CargoPax, but the multiple-packages and UPS/FedEx articles already cover it. | Strengthen existing coverage |
| `UPS vs FedEx vs DHL Canada`; `cheapest shipping Canada Post vs UPS` | Buy shipping or compare rates | Initial results included shipping comparisons and rate tools. CargoPax organizes incoming tracking rather than selling labels or quoting postage. | Defer |
| `UPS brokerage fees Canada`; `DHL customs fees Canada`; `FedEx self clear Canada` | Understand import costs | Initial results included carrier fee pages and recipient discussions. Would require a separate, maintained customs article with careful official sourcing. | Defer |

## Search-result evidence

The format searches returned [a multi-carrier format guide](https://trackpackage.live/guides/tracking-number-formats), [a DHL-specific guide](https://trackingadvice.com/dhl-tracking-numbers/), and [17TRACK's FedEx page](https://www.17track.net/en/carriers/fedex). This supports an informational format-guide interpretation of the sampled results; it does not quantify traffic or rankability.

The carrier-identification search also returned [ParcelTracking's number detector](https://parceltracking.com/tools/tracking-number-detector). Some searchers want an immediate tool. The article should answer quickly with a table, then show how CargoPax handles ambiguous numbers, without promising an on-page tracking form.

Official lookup destinations inspected include [UPS tracking support](https://www.ups.com/ca/en/support/tracking-support), [DHL Canada tracking](https://www.dhl.com/ca-en/home/tracking.html), [FedEx Canada tracking](https://www.fedex.com/en-ca/tracking.html) and [Canada Post Track](https://www.canadapost-postescanada.ca/track-reperage/en). These support the inference that bare carrier-tracking searches call for a lookup rather than a long article.

## Differentiation and source checks

Use a compact comparison table, then explain exceptions and what to do next. Avoid claiming a digit count definitively identifies a carrier. Keep these official sources next to the relevant claims in the post:

- [UPS Canada tracking FAQ](https://www.ups.com/ca/en/support/tracking-support): 1Z and other accepted formats.
- [DHL Express format FAQ](https://www.dhlexpress.nl/en/consumer/faq/express-account-zendingsnummer/my-shipment-number-dhl-express-or-dhl-ecommerce): Express shipment-number format. This is a Netherlands help page; use only its Express-format explanation, not a universal classification rule for all DHL services.
- [DHL eCommerce Canada FAQ](https://www.dhl.com/ca-en/home/customer-service/ecommerce-tracking-faq.html): eCommerce IDs and the original merchant tracking link.
- [FedEx Canada Open Ship documentation](https://developer.fedex.com/api/en-ca/catalog/open-ship/docs.html): Express tracking-number length and distinction from the barcode. Do not generalize this into a complete FedEx service catalogue.
- [Canada Post: How to use Track](https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/how-to-use-track.page): parcel numbers and delivery-notice lookup.
- [DHL Canada tracking help](https://www.dhl.com/ca-en/home/tracking.html): initial tracking-event timing, attributed specifically to DHL.

Product claims checked against `nextjs-app/lib/tracking/carrier.ts`, `tracking-input.ts`, and shipment command handlers. CargoPax recognizes a subset of carrier formats; an apparent match is not a verification. Use the original carrier URL for service-specific references. Do not promise exhaustive detection, continuous tracking, automatic partner-number discovery or an unauthenticated lookup on the blog page.

## Existing coverage and implementation

The new article owns carrier identification. Keep general lookup instructions in `/blog/track-ups-fedex-tracking-numbers`, scan-delay troubleshooting in `/blog/why-tracking-number-is-not-updating`, and consolidation workflows in `/blog/track-multiple-packages-in-one-place`.

The post links to the relevant troubleshooting and missing-number articles, `/how-it-works` and `/carriers`. Its distinct title, description, date and topics feed the existing metadata and BlogPosting schema. The shared posts registry automatically includes it in the blog index, related-post lists, RSS feed, sitemap and static route generation.

After deployment, assess actual query impressions, clicks and CTR in Search Console when data is available. Separate format and carrier-identification queries from broad tracking queries before deciding whether to extend this article or update an existing one.
