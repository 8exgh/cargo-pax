import { describe, expect, it } from '@jest/globals';
import { extractTrackableLinks, extractTrackingNumbersFromText, extractUrls, htmlToVisibleText } from './email-url-extractor';

describe('extractUrls', () => {
  it('finds links in text and html, decodes entities, trims junk', () => {
    const text = 'Track it here: https://www.ups.com/track?tracknum=1Z999AA10123456784&loc=en_CA. Thanks!';
    const html = '<a href="https://www.fedex.com/fedextrack/?trknbr=123456789012&amp;trkqual=2460">Track</a> <p>https://example.org/unsubscribe/abcdefghijklmnop123/</p>';
    const urls = extractUrls(`${text}\n${html}`);
    expect(urls).toEqual([
      'https://www.ups.com/track?tracknum=1Z999AA10123456784&loc=en_CA',
      'https://www.fedex.com/fedextrack/?trknbr=123456789012&trkqual=2460',
      'https://example.org/unsubscribe/abcdefghijklmnop123'
    ]);
  });

  it('dedupes', () => {
    const urls = extractUrls('https://www.ups.com/track?tracknum=1Z999AA10123456784 https://www.ups.com/track?tracknum=1Z999AA10123456784');
    expect(urls).toHaveLength(1);
  });
});

describe('extractTrackableLinks', () => {
  it('keeps only carrier links whose number fits that carrier, one per number', () => {
    const text = [
      'Your order shipped! https://www.ups.com/track?tracknum=1Z999AA10123456784',
      'Also https://www.ups.com/track?loc=en_US&tracknum=1Z999AA10123456784&requester=WT (same package)',
      'Second box: https://tools.usps.com/go/TrackConfirmAction?tLabels=9400111899223397938644',
      'Third: https://www.fedex.com/fedextrack/?trknbr=123456789012&trkqual=2460',
      'Manage preferences: https://example.org/prefs/abcdefghijklmnopqrs1234',
      'Carrier home: https://www.ups.com/ca/en/Home.page',
      'Survey: https://www.ups.com/campaign?cid=ac9f8123bd7742aa9931f0e5'
    ].join('\n');
    const links = extractTrackableLinks(text, '');
    expect(links.map(l => [l.company, l.trackingNumber])).toEqual([
      ['ups', '1Z999AA10123456784'],
      ['usps', '9400111899223397938644'],
      ['fedex', '123456789012']
    ]);
  });

  it('returns nothing for an email without carrier links', () => {
    expect(extractTrackableLinks('Hello, no links here', '<p>none</p>')).toEqual([]);
  });
});

/* The shapes below are the forwarded emails that produced no tracker in
   production: store notifications whose only links are the store's own
   click-tracking redirects, with the number printed in the body. */

// Shopify "A shipment from order ... is on the way", forwarded from Apple
// Mail: html only, no text part
const SHOPIFY_FORWARD_HTML = `
<html><head><meta http-equiv="content-type" content="text/html; charset=utf-8">
<style>.button__cell { background: #1990C6; } /* 1Z000AA10000000000 */</style></head>
<body dir="auto"><div dir="ltr"></div><div dir="ltr"><br><blockquote type="cite">Begin forwarded message:</blockquote></div>
<blockquote type="cite"><div dir="ltr"><b>From:</b> Acme Tools CA &lt;store+92350120240@t.shopifyemail.com&gt;<br>
<b>Date:</b> November 26, 2026 at 12:13:10 PM CST<br><b>To:</b> someone@example.com<br>
<b>Subject:</b> <b>A shipment from order CA2701 is on the way</b><br></div></blockquote>
<table class="body"><tr><td>
  <img src="https://cdn.shopify.com/s/files/1/0923/5012/0240/files/logo.png?v=1761616689" alt="Acme Tools CA" width="180">
  <h2>One item in your order is on the way</h2>
  <p>One item in your order is on the way. Track your shipment to see the delivery status.</p>
  <table class="actions"><tr>
    <td class="button__cell"><a href="https://ca.acmetools.example/_t/c/v3/AAHK3ZSUDK7MF4E3OKQXZ2ZTQ5J2YH4W6RZC2LQ5D7HNN6J4ZQ" class="button__text">View your order</a></td>
    <td class="link__cell">or <a href="https://ca.acmetools.example/_t/c/v3/AAHK3ZSUDK7MF4E3OKQXZ2ZTQ5J2YH4W6RZC2LQ5D7HNN6J4ZR">Visit our store</a></td>
  </tr></table>
  <p class="disclaimer__subtext">UPS tracking number: <a href="https://ca.acmetools.example/_t/c/v3/AAHK3ZSUDK7MF4E3OKQXZ2ZTQ5J2YH4W6RZC2LQ5D7HNN6J4ZS">1Z999AA10123456784</a></p>
  <h3>Items in this shipment</h3>
  <span class="order-list__item-title">Shipping Protection&nbsp;&times;&nbsp;1</span>
</td></tr></table></body></html>`;

// eBay "Your shipping label is ready", forwarded as quoted plain text: the
// carrier, the word and the number sit on three separate lines
const EBAY_FORWARD_TEXT = [
  '> Service',
  '> USPS Ground Advantage',
  '> Tracking',
  '> 9400111899223397938644',
  '> [alt]',
  '> [Some Wrestling DVD Set (2001)](https://www.ebayadservices.com/marketingtracking/v1/redirect?mpre=https%3A%2F%2Fwww.ebay.com%2Fitm%2F287687904136&mkevt=1&euid=7feaaa285de54f39a6e3456651b0d89b&bu=43097296499&crd=20261105150238)',
  '> Item Number',
  '> 287687904136',
  '> Buyer',
  '> rock-1995',
  '> Order total:',
  '> USPS Ground Advantage USD 6.19',
  '> [Find drop-off locations](https://tools.usps.com/locations/home.htm?locationType=PO,SSK,NR,CPU,GP,VPO&serviceType=lbroretail&searchRadius=3&address=92284-1604)'
].join('\n');

describe('htmlToVisibleText', () => {
  it('keeps what a person reads and keeps neighbouring cells apart', () => {
    const text = htmlToVisibleText('<head><title>x</title></head><table><tr><td>Tracking</td><td>9400111899223397938644</td></tr></table><!-- 1Z999AA10123456784 -->');
    expect(text).toContain('Tracking');
    expect(text).toMatch(/Tracking\s+9400111899223397938644/);
    expect(text).not.toContain('1Z999AA10123456784');
  });
});

describe('extractTrackableLinks: emails with no carrier link', () => {
  it('reads the number out of a Shopify shipping notice (html only, every link a store redirect)', () => {
    expect(extractTrackableLinks('', SHOPIFY_FORWARD_HTML)).toEqual([
      { url: null, company: 'ups', trackingNumber: '1Z999AA10123456784' }
    ]);
  });

  it('reads it past a carrier service name', () => {
    const html = '<p>or <a href="https://www.store.example/_t/c/v3/AAAA">Track your order</a></p><p>UPS PARCEL 2024 OAUTH tracking number: <a href="https://www.store.example/_t/c/v3/BBBB">1Z999AA10123456784</a></p>';
    expect(extractTrackableLinks('', html).map(l => [l.company, l.trackingNumber])).toEqual([['ups', '1Z999AA10123456784']]);
  });

  it('reads an eBay label email and leaves the item number alone', () => {
    expect(extractTrackableLinks(EBAY_FORWARD_TEXT, '')).toEqual([
      { url: null, company: 'usps', trackingNumber: '9400111899223397938644' }
    ]);
  });

  it('finds the same number once when it is in both the text and the html part', () => {
    const links = extractTrackableLinks('UPS tracking number: 1Z999AA10123456784', '<p>UPS tracking number: <b>1Z999AA10123456784</b></p>');
    expect(links).toHaveLength(1);
  });

  it('prefers a carrier link over the body text when the email has one', () => {
    const text = 'UPS tracking number: 1Z999AA10123456784 https://www.ups.com/track?tracknum=1Z999AA10123456784\nFedEx tracking reference 123456789012';
    expect(extractTrackableLinks(text, '')).toEqual([
      { url: 'https://www.ups.com/track?tracknum=1Z999AA10123456784', company: 'ups', trackingNumber: '1Z999AA10123456784' }
    ]);
  });
});

describe('extractTrackingNumbersFromText', () => {
  const numbers = (text: string) => extractTrackingNumbersFromText(text).map(l => [l.company, l.trackingNumber]);

  it('takes a 1Z number with no introduction at all', () => {
    expect(numbers('Your parcel 1z999aa10123456784 left the warehouse')).toEqual([['ups', '1Z999AA10123456784']]);
  });

  it('needs the carrier named for plain digits, and picks the one that fits', () => {
    expect(numbers('FedEx tracking number: 123456789012')).toEqual([['fedex', '123456789012']]);
    expect(numbers('Shipped with Purolator. Tracking PIN 123456789012')).toEqual([['purolator', '123456789012']]);
    expect(numbers('Numéro de suivi Postes Canada : 7023210123456789')).toEqual([['canada_post', '7023210123456789']]);
  });

  it('uses the carrier named nearest to the number when two fit', () => {
    expect(numbers('Not FedEx this time. Purolator tracking number 123456789012')).toEqual([['purolator', '123456789012']]);
  });

  it('ignores digits nobody called a tracking number', () => {
    expect(numbers('Order number: 123456789012')).toEqual([]);                    // no carrier
    expect(numbers('Tracking number: 123456789012')).toEqual([]);                 // FedEx or Purolator? unknown
    expect(numbers('FedEx will deliver it. Invoice 123456789012')).toEqual([]);   // carrier, but not "tracking"
    expect(numbers('USPS tracking number: 123456789012')).toEqual([]);            // 12 digits is not a USPS format
    expect(numbers(`FedEx tracking is on its way.${' '.repeat(120)}Call 123456789012`)).toEqual([]); // too far apart
  });

  it('ignores tokens inside links and email addresses', () => {
    expect(numbers('UPS tracking: https://store.example/t/1Z999AA10123456784')).toEqual([]);
    expect(numbers('DHL tracking updates come from <store+92350120240@t.shopifyemail.com>')).toEqual([]);
  });
});
