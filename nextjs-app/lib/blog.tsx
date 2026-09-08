import Link from 'next/link';
import type { ReactNode } from 'react';

/* Posts live as typed modules rather than a CMS or MDX. They are all known at
   build time, so keeping the content here gives readers static HTML without
   adding a content service to a small application. */

export interface Post {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  published: string; // ISO date
  modified: string;
  readingMinutes: number;
  category: string;
  audience: string;
  topics: string[];
  body: ReactNode;
}

const P = ({ children }: { children: ReactNode }) => <p className="text-gray-700 leading-7">{children}</p>;
const H2 = ({ children }: { children: ReactNode }) => (
  <h2 className="text-xl font-semibold text-gray-900 mt-10 mb-3">{children}</h2>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="text-lg font-semibold text-gray-900 mt-7 mb-2">{children}</h3>
);
const Code = ({ children }: { children: ReactNode }) => (
  <code className="font-mono text-[0.9em] bg-gray-100 text-gray-800 px-1.5 py-0.5 rounded">{children}</code>
);

export const posts: Post[] = [
  {
    slug: 'package-delivered-but-not-received-canada',
    title: 'Package says delivered but not received? What to do in Canada',
    seoTitle: 'Package delivered but not received? A Canadian guide',
    description:
      'Package marked delivered but missing? Check the delivery evidence, lockers and mailroom, then follow the Canadian reporting steps for your carrier.',
    published: '2026-09-08',
    modified: '2026-09-08',
    readingMinutes: 8,
    category: 'Delivery help',
    audience: 'Canadian households and teams looking for a parcel marked delivered',
    topics: [
      'package delivered but not received',
      'package says delivered but not received Canada',
      'Canada Post delivered but not received',
      'FedEx delivered but no package',
      'UPS says delivered but no package',
      'DHL delivered but not received',
      'delivered to mailroom but not received'
    ],
    body: (
      <>
        <P>
          The delivery email has arrived. The package has not. At home, that may mean an empty doorstep;
          at work, it may mean everyone can see the delivered status but nobody knows who took the box.
          Start by finding out what the carrier recorded, then use that evidence to check the receiving
          location and report anything that does not match.
        </P>
        <div className="my-5 rounded-lg border border-blue-200 bg-blue-50 p-5 text-gray-800 leading-7">
          <strong>What to do first:</strong> open the official carrier tracking page, save the delivery
          details, and check the location or person named there. Confirm the shipping address with the
          seller. If you still cannot locate the parcel, use the carrier&rsquo;s missing-package process
          below and notify the sender. You do not need to decide whether it was misdelivered or stolen
          before reporting that you have not received it.
        </div>
        <P>
          This guide covers packages whose latest carrier status is <strong>Delivered</strong>. If yours
          still says out for delivery, on hold or exception, start with our{' '}
          <Link href="/blog/delivery-exception-meaning-what-to-do" className="text-blue-700 underline">
            delivery-exception guide
          </Link>
          . A delivery attempt and a completed delivery call for different checks.
        </P>

        <H2>1. Confirm which parcel was marked delivered</H2>
        <P>
          Open the shipping details for the missing item, rather than relying only on an order-level
          notification. Check whether the seller assigned more than one tracking number to the order.
          Then match the number in the notification to the parcel you are looking for.
        </P>
        <P>
          Compare the address on the order confirmation with the address you intended to use, including the
          unit or suite. If the carrier shows a destination city or postal code, compare those too. When
          the details do not agree, send the discrepancy to the seller and ask them to verify the shipping
          label and tracking number together.
        </P>
        <P>
          Save the carrier&rsquo;s delivery timestamp, location note and any available photograph or signature.
          FedEx Canada, for example, explains how to access{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/delivery-management/proof-of-delivery.html"
            className="text-blue-700 underline"
          >
            picture or signature proof of delivery
          </a>
          . A picture is available only when one was captured and provided; its absence alone does not tell
          you where the package went.
        </P>

        <H2>2. Follow the delivery location, including the handoff inside your building</H2>
        <H3>A house or safe-drop location</H3>
        <P>
          Look at the delivery note or photo before searching. Check the entrance it shows, sheltered spots
          around the property, and whether someone at home brought the parcel inside. UPS recommends checking
          alternate locations around the home and with people who may have collected it in its{' '}
          <a href="https://www.ups.com/ca/en/support/tracking-support" className="text-blue-700 underline">
            Canadian tracking FAQ
          </a>
          .
        </P>
        <P>
          If the photograph shows an unfamiliar doorway, save it and describe the visible difference in your
          report: for example, &ldquo;The photo shows a wooden porch; our entrance has concrete steps.&rdquo;
          Ask the carrier to verify the delivery location. An observable mismatch is more useful than a guess
          about what happened.
        </P>

        <H3>An apartment, condo or community mailbox</H3>
        <P>
          Check your own mailbox as well as the building&rsquo;s package area. Canada Post&rsquo;s{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/personal/mailboxes-and-lockers/parcel-lockers.page"
            className="text-blue-700 underline"
          >
            apartment and condo parcel lockers
          </a>{' '}
          use a key left in your mailbox to identify the compartment containing your parcel. Its{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/missing-package-showing-as-delivered.page"
            className="text-blue-700 underline"
          >
            missing-delivery checklist
          </a>{' '}
          also covers community-mailbox parcel compartments, concierge desks and building security.
        </P>
        <P>
          If there is no key, a key that does not open the indicated compartment, or an empty compartment,
          report that exact problem to Canada Post with the tracking number. Note the compartment label if
          you have one. For a separate locker system operated by your building, ask the concierge or building
          manager to check its access notification and receiving record.
        </P>

        <H3>An office, mailroom or campus</H3>
        <P>
          Canada Post notes that an institution&rsquo;s mailroom can be its final delivery point, with internal
          distribution happening later. That makes the receiving desk the next place to investigate. See its{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/missing-package-showing-as-delivered.page"
            className="text-blue-700 underline"
          >
            guidance for business and institutional deliveries
          </a>
          .
        </P>
        <P>
          Give reception the carrier, tracking number, delivery time and any recorded recipient name. Ask
          whether the package was logged, placed on a shelf, handed to another department or moved by an
          internal courier. Searching only under the buyer&rsquo;s name can miss a parcel addressed to the
          company or a different employee.
        </P>
        <P>
          For example, if tracking records a delivery at 10:20 a.m. but your desk is empty, ask the receiving
          team to check that time in its log. A matching entry gives you an internal handoff to follow.
          If there is no match, include that result when reporting the missing parcel to the carrier.
        </P>

        <H2>3. Report the missing package through the right carrier</H2>
        <P>
          Use the carrier identified in the delivery event. If an international tracking page names a local
          delivery partner, keep both references and ask the sender to confirm which one records the final
          delivery. DHL eCommerce, for example, documents its use of delivery partners in its{' '}
          <a
            href="https://www.dhl.com/ca-en/home/customer-service/ecommerce-tracking-faq.html"
            className="text-blue-700 underline"
          >
            Canadian tracking FAQ
          </a>
          . A DHL label alone does not identify the company that brought a particular parcel to your door.
        </P>
        <div className="my-5 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[680px] text-left text-sm">
            <caption className="px-4 py-3 text-left font-medium text-gray-900">
              Canadian reporting routes for a parcel marked delivered but still missing
            </caption>
            <thead className="bg-gray-50 text-gray-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Carrier or service</th>
                <th scope="col" className="px-4 py-3 font-semibold">Where to start</th>
                <th scope="col" className="px-4 py-3 font-semibold">What to know</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Canada Post</th>
                <td className="px-4 py-3">
                  Complete the location checks, then follow the investigation link in{' '}
                  <a
                    href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/missing-package-showing-as-delivered.page"
                    className="text-blue-700 underline"
                  >
                    Canada Post&rsquo;s missing-delivery guide
                  </a>
                  .
                </td>
                <td className="px-4 py-3">
                  Reporting a missing delivery and seeking compensation are different steps. Only the
                  sender can start a compensation claim.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">FedEx</th>
                <td className="px-4 py-3">
                  Enter the tracking number and select <strong>Report Missing Package</strong> below the
                  status or delivery picture. Follow the{' '}
                  <a
                    href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/delivery-management/report-package-missing.html"
                    className="text-blue-700 underline"
                  >
                    FedEx Canada reporting steps
                  </a>
                  .
                </td>
                <td className="px-4 py-3">
                  Confirm the original destination address and your contact details, then save the case
                  number. This reporting option excludes FedEx Freight.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">UPS</th>
                <td className="px-4 py-3">
                  Contact the sender or use{' '}
                  <a href="https://www.ups.com/ca/en/support/file-a-claim" className="text-blue-700 underline">
                    UPS Canada&rsquo;s claim page
                  </a>
                  , which offers guest filing for recipients.
                </td>
                <td className="px-4 py-3">
                  Some shipper accounts restrict recipient claims. If that blocks you, ask the sender to
                  proceed. UPS also directs recipients to the shipper for claim updates.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">DHL Express</th>
                <td className="px-4 py-3">
                  Use{' '}
                  <a href="https://www.dhl.com/discover/en-ca/contact" className="text-blue-700 underline">
                    DHL Express Canada support
                  </a>{' '}
                  with your shipment number and delivery details.
                </td>
                <td className="px-4 py-3">
                  Explain that tracking records delivery but you have not received the parcel, and ask
                  for the delivery location to be checked. Keep the sender informed.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">DHL eCommerce</th>
                <td className="px-4 py-3">
                  Contact the merchant or online shop, as directed in the{' '}
                  <a
                    href="https://www.dhl.com/ca-en/home/customer-service/ecommerce-tracking-faq.html"
                    className="text-blue-700 underline"
                  >
                    DHL eCommerce Canada FAQ
                  </a>
                  .
                </td>
                <td className="px-4 py-3">
                  Include any local-carrier tracking reference. Ask the merchant to check the delivery
                  with its shipping partner; use the named local carrier&rsquo;s reporting route too.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <P>
          These are starting points for reporting, not guarantees that a claim will be accepted. If a form
          does not accept the shipment, save its explanation and send it to the seller or carrier support.
          Ask what the next step is and who needs to take it.
        </P>

        <H2>Do you have to wait 24 or 48 hours?</H2>
        <P>
          Do the location checks and save the evidence as soon as you notice the problem. For the Canadian
          reporting routes above, there is no single waiting period to apply to all four carriers. Canada
          Post directs you to an investigation after its checks; FedEx provides a reporting flow for parcels
          already marked delivered. Follow the instructions for your shipment and any separate process the
          seller gives you.
        </P>
        <P>
          Distinguish a request to allow time for an investigation from a reason to postpone reporting a
          clear mismatch. If the photo, address or recorded recipient does not fit, tell the carrier and
          sender what differs. If support asks you to wait, record the case number and the date you should
          follow up. A vague &ldquo;check later&rdquo; is harder to act on than a specific next contact date.
        </P>

        <H2>4. Send the seller a report they can act on</H2>
        <P>
          Keep your order confirmation, tracking record, available delivery evidence and carrier case number
          together. Tell the seller what you checked and what remains unexplained. The following is a message
          template; replace the brackets and include only details you have verified.
        </P>
        <div className="my-5 rounded-lg border border-gray-200 bg-gray-50 p-5 text-gray-800 leading-7 space-y-3">
          <p className="font-semibold">Subject: Order [order number] marked delivered, parcel not received</p>
          <p>
            Hello, [carrier] tracking number [number] shows delivery on [date and time], but I have not
            received this parcel. The shipping address on my order is [address, including unit or suite].
          </p>
          <p>
            I checked [locations and people actually checked]. The delivery record shows [location,
            recipient name or photo details]. The unresolved issue is [describe the mismatch or missing
            parcel without assuming a cause].
          </p>
          <p>
            I reported this to [carrier] under case [number], with a follow-up expected on [date, if given].
            I have attached the tracking record and relevant delivery evidence.
          </p>
          <p>
            Please confirm that this tracking number and shipping label belong to my order, help investigate
            the delivery, and let me know your next step if the parcel cannot be located.
          </p>
        </div>
        <P>
          Send the address and attachments through the seller&rsquo;s or carrier&rsquo;s support channel.
          In a workplace, have one person coordinate the follow-up so reception, the buyer and the supplier
          use the same case reference.
        </P>

        <H2>Who handles an investigation, claim or replacement?</H2>
        <P>
          Ask the carrier to investigate the delivery record and location. Ask the seller about the order
          and its proposed resolution. Those conversations can run together, but the people authorized to
          request a carrier payment may differ from the people reporting a missing package.
        </P>
        <P>
          Canada Post&rsquo;s{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/claims/missing-packages.page"
            className="text-blue-700 underline"
          >
            investigation guidance
          </a>{' '}
          distinguishes sender and recipient inquiries from compensation, which the sender must pursue.
          UPS likewise involves the shipper in its{' '}
          <a href="https://www.ups.com/ca/en/support/file-a-claim" className="text-blue-700 underline">
            claim review and updates
          </a>
          . This is why keeping the seller informed matters even when you have already opened a case yourself.
        </P>
        <P>
          A delivered scan alone does not explain why the parcel is missing, and opening a case does not
          promise a replacement or refund. Ask for the investigation result and the seller&rsquo;s response
          for your order. Keep any response deadlines supplied by the seller or marketplace with your records.
        </P>

        <H2>Keep carrier delivery and personal receipt visible</H2>
        <P>
          For a team, finish the receiving process by recording where the parcel actually went and who
          collected it. A simple receiving log can use four fields: tracking number, person who accepted
          it, storage location, and handoff time. That gives the next person somewhere concrete to look.
        </P>
        <P>
          CargoPax keeps supported carrier links, tracking numbers and published journey dates in a shared
          list. Its delivered milestone reflects the carrier information, not confirmation that the final
          person has the box. Open the saved carrier link for delivery evidence and follow-up;{' '}
          <strong>Refresh all</strong> skips shipments already marked delivered. Keep the receiving log and
          any missing-package case separately. Our{' '}
          <Link href="/blog/shared-package-tracking-workflow-for-small-teams" className="text-blue-700 underline">
            shared tracking workflow
          </Link>{' '}
          explains how to organize incoming parcels before that final handoff.
        </P>
      </>
    )
  },
  {
    slug: 'delivery-exception-meaning-what-to-do',
    title: 'What does delivery exception mean? A guide for UPS, FedEx, DHL and Canada Post',
    seoTitle: 'Delivery exception meaning: when to wait or act',
    description:
      'Learn what delivery exception means for UPS and FedEx, how DHL holds and Canada Post notices differ, and when to wait, contact the sender or arrange pickup.',
    published: '2026-09-08',
    modified: '2026-09-08',
    readingMinutes: 6,
    category: 'Tracking help',
    audience: 'Anyone whose package shows an exception, hold or interrupted delivery',
    topics: [
      'delivery exception meaning',
      'what does delivery exception mean',
      'UPS exception',
      'FedEx delivery exception',
      'DHL shipment on hold',
      'Canada Post check delivery progress'
    ],
    body: (
      <>
        <P>
          Your package was moving toward its delivery date. Now the tracking page says &ldquo;delivery
          exception&rdquo;, and it is unclear whether you should wait, call someone or go looking for it.
          The useful answer is usually in the event details underneath that headline. A weather delay,
          a missing apartment number and an unsuccessful delivery attempt need different responses.
        </P>
        <div className="my-5 rounded-lg border border-blue-200 bg-blue-50 p-5 text-gray-800 leading-7">
          <strong>The short answer:</strong> a delivery exception means something has interrupted the normal
          delivery process. Read the reason, check the latest delivery estimate and follow any request for
          information or pickup. The status alone does not establish that a parcel is lost or being returned.
        </div>
        <P>
          UPS and FedEx use exception language in their tracking. DHL may show a shipment hold, while Canada
          Post describes particular situations such as an interrupted delivery or a notice left for pickup.
          Those messages are worth reading individually: they are not interchangeable instructions.
        </P>

        <H2>What each carrier&rsquo;s message means</H2>
        <H3>UPS exception: open the shipment progress details</H3>
        <P>
          UPS says an exception means the parcel is in its network, but an unexpected problem could change
          the scheduled delivery date. The explanation appears in the Shipment Progress section of Tracking
          Detail, and a changed delivery date will appear in tracking. See{' '}
          <a
            href="https://www.ups.com/ca/en/support/tracking-support/where-is-my-package/understanding-tracking-status"
            className="text-blue-700 underline"
          >
            UPS Canada&rsquo;s tracking-status guide
          </a>
          .
        </P>
        <P>
          Read the latest event before making a plan. If it asks for an address correction, follow up on
          that request. If it reports a network disruption and supplies a new estimate, use the new estimate
          when arranging to receive the parcel.
        </P>

        <H3>FedEx delivery exception: check the reason in Travel History</H3>
        <P>
          FedEx Canada gives examples including holiday closures and a required signature when nobody is
          available. It says FedEx may contact the person able to supply information or take action. Its{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/delivery-exception.html"
            className="text-blue-700 underline"
          >
            delivery-exception explanation
          </a>{' '}
          covers these situations, and its{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/my-delay-mean.html"
            className="text-blue-700 underline"
          >
            delay guide
          </a>{' '}
          points readers to Travel History for the specific event.
        </P>
        <P>
          An exception does not necessarily mean the shipment will arrive late, according to{' '}
          <a
            href="https://www.fedex.com/en-us/customer-support/faqs/receiving/tracking-questions/delivery-exception.html"
            className="text-blue-700 underline"
          >
            FedEx&rsquo;s U.S. tracking FAQ
          </a>
          . Treat the delivery estimate and the exception reason as two pieces of information to check together.
        </P>

        <H3>DHL shipment on hold: find out what is holding it</H3>
        <P>
          A DHL Express hold can involve waiting for a transport connection, clearance processing or other
          checks. DHL describes those possibilities in its{' '}
          <a
            href="https://www.dhl.com/discover/en-sg/ship-with-dhl/general-queries"
            className="text-blue-700 underline"
          >
            Express tracking FAQ for Singapore
          </a>
          . That explanation helps interpret the phrase; the event details and instructions for your own
          shipment determine what to do next.
        </P>
        <P>
          Open the original tracking link to confirm the DHL service and any requested action. If the reason
          is unclear, use{' '}
          <a href="https://www.dhl.com/ca-en/home/customer-service.html" className="text-blue-700 underline">
            DHL Canada&rsquo;s customer-service page
          </a>{' '}
          to reach the appropriate division. A hold message by itself is not enough to conclude that you owe
          a payment or that the parcel is ready to collect.
        </P>

        <H3>Canada Post: check the specific delivery or pickup status</H3>
        <P>
          Canada Post&rsquo;s &ldquo;Check delivery progress&rdquo; message directs you to details about an
          interrupted delivery. &ldquo;Notice left&rdquo; means the parcel was sent to a post office for pickup;
          &ldquo;Available for pickup&rdquo; confirms it has arrived there. A rescheduled delivery attempt can
          instead mean the parcel went back to the depot and cannot yet be collected. These distinctions
          appear in{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/tracking-statuses.page"
            className="text-blue-700 underline"
          >
            Canada Post&rsquo;s status guide
          </a>
          .
        </P>
        <P>
          Follow the card or tracking instructions for when and where to collect it. Bring your notice card,
          if you have one, and government-issued photo ID. A missed doorstep delivery is not a reason to
          visit the nearest depot without checking the collection instructions first.
        </P>

        <H2>Should you wait or take action?</H2>
        <P>
          Use the specific reason to choose your next step. These are practical responses to the situations
          above, rather than a promise that every carrier will resolve them on the same schedule.
        </P>
        <div className="my-5 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="px-4 py-3 text-left font-medium text-gray-900">
              Match the tracking detail to a useful next step
            </caption>
            <thead className="bg-gray-50 text-gray-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">What the detail says</th>
                <th scope="col" className="px-4 py-3 font-semibold">What to do</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Weather or transport disruption</th>
                <td className="px-4 py-3">
                  Check the revised estimate and any instructions. If none require a response, monitor for
                  the next update; contact the carrier if the estimate passes without a useful update.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Address or access information needed</th>
                <td className="px-4 py-3">
                  Check the apartment, unit, postal code and access details with the sender. Follow the
                  carrier&rsquo;s process for supplying the correction.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Signature or recipient unavailable</th>
                <td className="px-4 py-3">
                  Read the delivery notice and available options. Arrange receipt, redelivery or collection
                  as instructed for that shipment.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Clearance information requested</th>
                <td className="px-4 py-3">
                  Identify which documents are missing and who can provide them. Ask the sender to help
                  with shipment paperwork, and use the carrier&rsquo;s official channel to respond.
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Ready to collect</th>
                <td className="px-4 py-3">
                  Confirm the location, collection time, identification requirements and pickup deadline
                  before travelling.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <P>
          Two easily missed details illustrate why the reason matters. FedEx Canada lists missing apartment
          or buzzer information among causes of an{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/operational-delay.html"
            className="text-blue-700 underline"
          >
            operational delay
          </a>
          . Its{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/clearance-delay.html"
            className="text-blue-700 underline"
          >
            clearance-delay guidance
          </a>{' '}
          lists incomplete or missing paperwork and says FedEx may contact the person able to supply it.
          Repeatedly refreshing the page cannot supply either a buzzer code or an invoice.
        </P>

        <H2>What to have ready before contacting the carrier</H2>
        <P>
          Keep the full tracking number, latest event text and timestamp, delivery estimate, and sender&rsquo;s
          name together. If you are unsure which carrier owns the number, use our{' '}
          <Link href="/blog/tracking-number-format-ups-dhl-fedex-canada-post" className="text-blue-700 underline">
            tracking-number format guide
          </Link>{' '}
          to find the right starting point.
        </P>
        <P>
          Ask a specific question: &ldquo;Tracking says address information is missing. Which detail is
          needed, who can submit it, and what happens after it is corrected?&rdquo; That gives the conversation
          a clearer purpose than asking only why a parcel is late. Save any case number and follow-up date
          the carrier provides.
        </P>
        <P>
          Involve the seller or supplier when the missing information concerns the order, shipping label or
          contents. If the shipment is explicitly returning to the sender, contact that sender about the next
          step. An old delivery estimate is not evidence that a return has been stopped.
        </P>

        <H2>How long does a delivery exception last?</H2>
        <P>
          The phrase does not provide a countdown. UPS says the delivery date may change; FedEx distinguishes
          several causes that need different responses. Use the latest estimate and the carrier&rsquo;s
          instructions for the particular service. Avoid assuming every exception clears in 24 or 48 hours.
        </P>
        <P>
          Respond promptly when information is requested. When no action is requested, check for the next
          event or revised date. If that date passes, the reason remains unclear, or a promised follow-up does
          not happen, contact the carrier and sender. If there is simply a gap between scans with no exception
          reported, our guide to{' '}
          <Link href="/blog/why-tracking-number-is-not-updating" className="text-blue-700 underline">
            tracking that stops updating
          </Link>{' '}
          covers that situation.
        </P>

        <H2>Keep the shipment visible while you follow up</H2>
        <P>
          CargoPax keeps supported carrier links, tracking numbers, journey milestones and estimated delivery
          dates in one shared list. Forward a shipping email to your CargoPax address or add the carrier link,
          then give the parcel a useful name, such as &ldquo;office replacement router&rdquo;.
        </P>
        <P>
          A shipment gets an initial check when it is added. Use <strong>Refresh all</strong> to request fresh
          checks for undelivered shipments on supported carriers. Open the saved carrier link for the complete
          exception explanation and any action required: CargoPax&rsquo;s journey view summarizes milestones
          and dates, and does not reproduce every carrier event or resolve delivery exceptions.
        </P>
        <P>
          If CargoPax shows &ldquo;Could not update&rdquo;, that means its tracking check failed. It does not
          establish that the carrier reported a delivery exception. Open the carrier page to check the parcel
          directly. See{' '}
          <Link href="/how-it-works" className="text-blue-700 underline">how CargoPax works</Link>{' '}
          or build a{' '}
          <Link href="/blog/shared-package-tracking-workflow-for-small-teams" className="text-blue-700 underline">
            shared receiving workflow for your team
          </Link>
          .
        </P>
      </>
    )
  },
  {
    slug: 'tracking-number-format-ups-dhl-fedex-canada-post',
    title: 'Tracking number formats: UPS, DHL, FedEx and Canada Post',
    seoTitle: 'Tracking number formats: UPS, DHL, FedEx & Canada Post',
    description:
      'Identify a possible carrier from your tracking number. Compare UPS, DHL, FedEx and Canada Post formats, then confirm which service has your package.',
    published: '2026-09-08',
    modified: '2026-09-08',
    readingMinutes: 7,
    category: 'Tracking help',
    audience: 'Anyone with a tracking number but no clear carrier name',
    topics: [
      'tracking number format',
      'what carrier is my tracking number',
      'UPS tracking number format',
      'DHL tracking number format',
      'FedEx tracking number format',
      'Canada Post tracking number format'
    ],
    body: (
      <>
        <P>
          You have a tracking number in an email, a screenshot or a supplier&rsquo;s message, but no carrier name.
          Should you paste it into UPS, DHL, FedEx or Canada Post? The tracking number format can help narrow
          that down. Its length and first few characters are useful clues, especially when the original
          shipping link is missing.
        </P>
        <P>
          Start with the shipping confirmation if you still have it. A carrier name and its official tracking
          link are stronger evidence than the number&rsquo;s shape. Several carriers use the same number lengths,
          and one carrier can accept several kinds of tracking references.
        </P>

        <div className="my-5 rounded-lg border border-blue-200 bg-blue-50 p-5 text-gray-800 leading-7">
          <strong>Quick check:</strong> <Code>1Z</Code> followed by 16 characters points to UPS. A 10-digit
          number is a familiar DHL Express format; 12 digits is a FedEx Express format; and Canada Post lists
          16-digit or 13-character parcel numbers. Use these as starting points, then confirm with the sender
          or the carrier&rsquo;s tracking result.
        </div>

        <H2>Tracking number formats at a glance</H2>
        <P>
          This table covers useful parcel-tracking clues for Canadian recipients. It is not a complete list
          of every freight, return or partner-service identifier. The carrier sections below link to the
          official documentation behind each format.
        </P>
        <div className="my-5 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="px-4 py-3 text-left font-medium text-gray-900">
              Common tracking formats and where to confirm them
            </caption>
            <thead className="bg-gray-50 text-gray-900">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Carrier or service</th>
                <th scope="col" className="px-4 py-3 font-semibold">Format clue</th>
                <th scope="col" className="px-4 py-3 font-semibold">Where to check</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">UPS</th>
                <td className="px-4 py-3"><Code>1Z</Code> + 16 letters or digits; other formats exist</td>
                <td className="px-4 py-3">
                  <a href="https://www.ups.com/track" className="text-blue-700 underline">UPS tracking</a>
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">DHL Express</th>
                <td className="px-4 py-3">10 digits for an Express shipment number</td>
                <td className="px-4 py-3">
                  <a href="https://www.dhl.com/ca-en/home/tracking.html" className="text-blue-700 underline">
                    DHL tracking
                  </a>
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">DHL eCommerce</th>
                <td className="px-4 py-3">10–39 characters; may contain letters and digits</td>
                <td className="px-4 py-3">The DHL tracking link in the merchant&rsquo;s shipping email</td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">FedEx</th>
                <td className="px-4 py-3">12 digits for Express; length alone cannot identify the carrier</td>
                <td className="px-4 py-3">
                  <a href="https://www.fedex.com/en-ca/tracking.html" className="text-blue-700 underline">
                    FedEx Canada tracking
                  </a>
                </td>
              </tr>
              <tr>
                <th scope="row" className="px-4 py-3 font-medium text-gray-900">Canada Post</th>
                <td className="px-4 py-3">16 digits or 13 alphanumeric characters; notice cards have 15 digits</td>
                <td className="px-4 py-3">
                  <a
                    href="https://www.canadapost-postescanada.ca/track-reperage/en"
                    className="text-blue-700 underline"
                  >
                    Canada Post Track
                  </a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <H2>UPS tracking number format: look for 1Z, but allow exceptions</H2>
        <P>
          The familiar UPS parcel number starts with <Code>1Z</Code> and has 18 characters in total.
          However, UPS also lists 12-digit, 9-digit and T-prefixed formats, plus separate identifiers for
          services such as Mail Innovations. A number without <Code>1Z</Code> can still belong to UPS.
          See the examples in{' '}
          <a href="https://www.ups.com/ca/en/support/tracking-support" className="text-blue-700 underline">
            UPS Canada&rsquo;s tracking support FAQ
          </a>
          .
        </P>
        <P>
          If the supplier says UPS, try the complete number on UPS tracking even when it looks unfamiliar.
          Avoid adding a prefix or removing digits to make it resemble the format you expected. If you copied
          it from a photograph, compare each character with the printed tracking line before trying again.
        </P>

        <H2>DHL tracking number format: Express and eCommerce differ</H2>
        <P>
          DHL Express uses a 10-digit shipment number, as explained in{' '}
          <a
            href="https://www.dhlexpress.nl/en/consumer/faq/express-account-zendingsnummer/my-shipment-number-dhl-express-or-dhl-ecommerce"
            className="text-blue-700 underline"
          >
            DHL Express&rsquo;s number-format FAQ
          </a>
          . DHL eCommerce has a wider range: its{' '}
          <a
            href="https://www.dhl.com/ca-en/home/customer-service/ecommerce-tracking-faq.html"
            className="text-blue-700 underline"
          >
            Canadian tracking FAQ
          </a>{' '}
          describes IDs between 10 and 39 characters, using numbers, letters or both.
        </P>
        <P>
          That makes the service name useful. Keep the merchant&rsquo;s original DHL link, particularly for an
          eCommerce shipment, instead of assuming every DHL identifier belongs in an Express tracking form.
          If the sender supplied only a number, ask which DHL service carried the order.
        </P>

        <H2>FedEx tracking number format: 12 digits is a clue</H2>
        <P>
          FedEx documents a 12-digit Express tracking number in its{' '}
          <a
            href="https://developer.fedex.com/api/en-ca/catalog/open-ship/docs.html"
            className="text-blue-700 underline"
          >
            official shipping-label specifications
          </a>
          . The same documentation distinguishes the tracking number from the longer barcode that contains
          it. When reading a label, copy the printed tracking number rather than assuming that every digit
          encoded in a barcode belongs in the tracking box.
        </P>
        <P>
          Twelve digits cannot settle the carrier on their own: UPS also lists a 12-digit format. If a tracking
          app suggests FedEx but the shipping confirmation says UPS, follow the confirmation and check the
          official result. Do not treat a different number length as proof that a FedEx shipment is invalid;
          use the sender&rsquo;s carrier link when the format is unfamiliar.
        </P>

        <H2>Canada Post tracking number format: parcel number or notice card?</H2>
        <P>
          Canada Post lists two parcel-number formats: 16 numeric digits or 13 alphanumeric characters. A
          Delivery Notice Card has a separate 15-digit number that can also be entered in Track. These
          options are explained in{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/how-to-use-track.page"
            className="text-blue-700 underline"
          >
            Canada Post&rsquo;s guide to using Track
          </a>
          .
        </P>
        <P>
          If the number came from a card left at your door, use Canada Post&rsquo;s lookup even if an app
          suggests another carrier. You are holding a delivery-notice reference, which may overlap with
          another carrier&rsquo;s parcel-number format. If the number came from a retailer instead, look for
          the shipping confirmation rather than the order receipt.
        </P>

        <H2>How to identify the carrier when the format is ambiguous</H2>
        <ol className="list-decimal pl-6 text-gray-700 space-y-3 my-4 leading-7">
          <li>
            <strong>Find the shipping message.</strong> Search your email for the shop name and words such as
            &ldquo;shipped&rdquo;, &ldquo;tracking&rdquo; or &ldquo;waybill&rdquo;. Check the order&rsquo;s shipment
            details too; one order may have more than one parcel.
          </li>
          <li>
            <strong>Identify what you copied.</strong> An order number identifies a purchase. A tracking
            number identifies a shipment. A delivery-notice number refers to the carrier&rsquo;s notice.
            Start with the field explicitly labelled for tracking.
          </li>
          <li>
            <strong>Use the carrier&rsquo;s own link.</strong> Open the official tracking site named in the
            shipping details. Keep the full identifier, including leading zeroes and letters, and enter it
            without the visual spacing used on a label.
          </li>
          <li>
            <strong>Check that the result fits the shipment.</strong> Compare the shipping date and any
            destination details shown with your order. If the result is missing or does not match, ask the
            sender to confirm the carrier, service and complete tracking number together.
          </li>
        </ol>
        <P>
          For example, suppose a supplier sends you a 12-digit number and CargoPax suggests more than one
          carrier. The useful next step is to retrieve the carrier link from that supplier&rsquo;s email.
          Choosing a carrier just to dismiss the prompt can leave you watching the wrong tracking page.
        </P>

        <H2>What if the number looks right but tracking finds nothing?</H2>
        <P>
          A format match does not prove that the carrier has received the parcel. DHL says tracking events
          usually appear within 24–48 hours of receiving the tracking ID, generally once the shipment reaches
          its facility. Its{' '}
          <a href="https://www.dhl.com/ca-en/home/tracking.html" className="text-blue-700 underline">
            tracking help
          </a>{' '}
          recommends contacting the sender when an ID does not work. Treat that timing as DHL guidance,
          rather than a deadline shared by every carrier.
        </P>
        <P>
          First confirm the number and service. If tracking already showed movement and then went quiet,
          that is a different problem; our guide to{' '}
          <Link href="/blog/why-tracking-number-is-not-updating" className="text-blue-700 underline">
            why a tracking number stops updating
          </Link>{' '}
          explains the next checks. If you cannot find a number at all, start with{' '}
          <Link href="/blog/track-package-without-tracking-number" className="text-blue-700 underline">
            ways to locate a UPS or FedEx shipment without its tracking number
          </Link>
          .
        </P>

        <H2>Keep the carrier and tracking number together in CargoPax</H2>
        <P>
          Once you have identified the shipment, save its carrier link or paste its number into CargoPax.
          Recognized formats can select a carrier for you. When supported formats overlap, CargoPax asks
          you to choose; an official carrier URL supplies that context directly. If a valid number is not
          recognized, select the known carrier or paste its tracking link.
        </P>
        <P>
          For DHL eCommerce and other service-specific references, prefer the original supported carrier link.
          Format detection is a convenience, and does not cover every identifier a carrier accepts. Forwarding
          a shipping email to your CargoPax address can also add supported tracking links from the message.
          Give the parcel a useful name, such as &ldquo;replacement monitor&rdquo;, so you can find it later.
        </P>
        <P>
          CargoPax checks a shipment when it is added. Use <strong>Refresh all</strong> to request fresh checks
          for undelivered shipments on supported carriers. Your UPS, DHL, FedEx and Canada Post parcels can
          then share one list, with the carrier&rsquo;s published milestones and estimated delivery dates.
          See{' '}
          <Link href="/how-it-works" className="text-blue-700 underline">how email forwarding works</Link>{' '}
          or check the{' '}
          <Link href="/carriers" className="text-blue-700 underline">supported carriers</Link>
          .
        </P>
      </>
    )
  },
  {
    slug: 'why-tracking-number-is-not-updating',
    title: 'Why is my tracking number not updating? 8 reasons package status goes quiet',
    seoTitle: 'Why is my tracking number not updating? 8 reasons',
    description:
      'A tracking number can stop updating while a package is still moving. Learn why scans lag, labels appear early and how CargoPax keeps watch.',
    published: '2026-09-04',
    modified: '2026-09-08',
    readingMinutes: 9,
    category: 'Tracking help',
    audience: 'Anyone waiting on a package that appears stuck',
    topics: [
      'tracking number not updating',
      'package tracking not updating',
      'tracking status not updating',
      'why is my package not moving',
      'keep track of packages'
    ],
    body: (
      <>
        <P>
          A tracking number can stay unchanged while the package carrying it travels hundreds of kilometres.
          That feels contradictory only because a tracking page looks like a live map. Usually it is not. It is
          a record of events — label created, accepted, sorted, departed, out for delivery — published when the
          carrier captures and shares them.
        </P>
        <P>
          Refreshing the page can reveal a newly published event. It cannot create a scan the carrier has not
          made. That distinction explains most cases where package tracking is not updating, and it is central to
          how CargoPax works: keep every tracking number in one place, ask all supported carriers for a fresh
          status together, record what changed and show you when a check itself failed.
        </P>

        <div className="my-5 rounded-lg border border-blue-200 bg-blue-50 p-5 text-gray-800 leading-7">
          <strong>The short answer:</strong> a quiet tracking page usually means the sender has created a label but
          not handed over the parcel, the package is travelling between scan points, or another organization is
          handling the next part of the journey. Wait when the delivery estimate is still current. Investigate
          when that date has passed, the carrier reports an exception, or a delivered parcel is missing.
        </div>

        <H2>Tracking is a stream of scans, not a live location</H2>
        <P>
          UPS says movement information is captured each time a package is scanned. Canada Post says it tracks
          delivery by scanning package barcodes, while Purolator says its online information changes whenever a
          shipment passes through one of its facilities. Those descriptions matter: no new checkpoint can mean
          no new public event even while a truck, aircraft or container is moving normally.
        </P>
        <P>
          The carrier page remains the source record. CargoPax reads the public tracking result — using a compact
          tracking answer when one is available and the carrier page as the fallback — then turns different
          carrier vocabulary into a short common journey: label created, on the way, out for delivery, estimated
          delivery and delivered. It makes the information easier to follow across carriers; it cannot see beyond
          what a carrier has published.
        </P>

        <H2>1. The label exists before the carrier has the box</H2>
        <P>
          A merchant can reserve a tracking number and print a label before packing the order or arranging a
          pickup. UPS defines &ldquo;Label Created&rdquo; as having received shipment and billing details; the status
          changes after UPS takes possession. FedEx similarly says details begin updating once it receives the
          package. DHL eCommerce says the first tracking event generally appears only after the shipment leaves
          the merchant&rsquo;s fulfilment centre.
        </P>
        <P>
          This is the most common reason a brand-new tracking number is not updating. The carrier is not
          necessarily late, because its journey has not started. If the merchant promised that the order shipped
          days ago but the status still says only &ldquo;label created&rdquo;, ask the merchant when the physical handoff
          happened.
        </P>

        <H2>2. Long travel produces long gaps between scans</H2>
        <P>
          UPS notes that a long-distance shipment may remain &ldquo;On the Way&rdquo; until it reaches its destination
          hub. FedEx says a package can go more than 24 hours without a new scan, particularly during long travel.
          Canada Post says several days without a public update can occur after departure, and Purolator says the
          same can happen when the next facility is more than a day away.
        </P>
        <P>
          Four carriers describing the same behaviour is a useful reality check: a stale-looking timestamp is not
          by itself evidence that the parcel is stationary. Compare it with the estimated delivery date and any
          exception message before deciding that it is stuck.
        </P>

        <H2>3. Some services publish milestones, not every movement</H2>
        <P>
          Tracking detail depends on the service that was purchased. DHL eCommerce explicitly describes many of
          its shipments as &ldquo;milestone tracking&rdquo;, with time between visible events, and notes that some
          packages have limited events in the destination country. USPS likewise says the tracking information
          available depends on the mail class and extra services attached to the item.
        </P>
        <P>
          A sparse history is therefore not always missing data. Sometimes sparse history is the product. A
          tracker can organize those milestones and notify you when they change, but it cannot turn a
          milestone-only service into door-to-door telemetry.
        </P>

        <H2>4. Another carrier may handle the last mile</H2>
        <P>
          One logo at checkout does not guarantee one network all the way to the door. DHL eCommerce says it
          works with postal providers around the world for delivery, and cross-border mail commonly passes from
          the originating carrier to a destination postal service. Updates can pause during that handoff or
          appear with less detail after it.
        </P>
        <P>
          Keep the original tracking link because it is usually the best place to see the consolidated journey.
          If the page names a local delivery partner or shows another reference number, save that too. CargoPax
          follows the carrier link it was given; it does not assume an undocumented second number belongs to the
          same parcel.
        </P>

        <H2>5. Customs creates a real information gap</H2>
        <P>
          An international parcel can be moving perfectly normally until it enters customs review. Canada Post
          explains that clearance times vary with the package, its paperwork and current volume, and that neither
          Canada Post nor the other postal administration can intervene while customs is reviewing it. DHL also
          lists customs among the reasons tracking may remain unchanged.
        </P>
        <P>
          In that situation, more frequent refreshes do not make the review faster. Watch for a request for duties,
          taxes or documents, verify any payment request through the carrier&rsquo;s official site, and wait for a
          release or exception event.
        </P>

        <H2>6. A scan and its public appearance are separate events</H2>
        <P>
          A barcode can be scanned before the corresponding status becomes visible online. Canada Post says some
          network conditions prevent it from displaying current or past tracking events, and that a delivery
          event is normally visible immediately but can take until noon the next business day. Its help centre
          also warns that tracking information can be temporarily unavailable even when the parcel was mailed.
        </P>
        <P>
          This is why CargoPax distinguishes &ldquo;the carrier reported no new milestone&rdquo; from &ldquo;we could not
          read the tracking page.&rdquo; A visible check error is more honest than silently presenting an old status
          as though it was just confirmed.
        </P>

        <H2>7. The delivery date is a forecast, not a scan</H2>
        <P>
          Estimated delivery can change without a dramatic tracking event. UPS says an exception may change the
          scheduled date and that the tracking result will show the new date. Weather, road closures, customs,
          address problems and network volume can all move the forecast.
        </P>
        <P>
          CargoPax stores an estimated-delivery change separately from physical milestones. That prevents a new
          date from being mistaken for proof that the package reached another facility, while still surfacing the
          change that matters when somebody is planning to receive it.
        </P>

        <H2>8. &ldquo;Delivered&rdquo; describes the carrier event, not the handoff inside your building</H2>
        <P>
          UPS says an unsigned delivery may be left in a safe place, and Canada Post has distinct states for a
          safe drop, community mailbox, parcel locker and post-office pickup. USPS makes the reverse point too:
          the absence of a delivery scan does not necessarily prove that an item was not delivered because the
          scan itself may have been missed.
        </P>
        <P>
          Treat &ldquo;Delivered&rdquo; as the start of the receiving check. Look at the carrier&rsquo;s timestamp,
          photo or location note, then check entrances, mailrooms, lockers, neighbours and colleagues. CargoPax
          records the carrier&rsquo;s milestone; it is not proof that the parcel reached the final person.
        </P>
        <P>
          If those checks do not locate it, follow our Canadian checklist for a{' '}
          <Link href="/blog/package-delivered-but-not-received-canada" className="text-blue-700 underline">
            package marked delivered but not received
          </Link>{' '}
          to gather the delivery evidence and find the right reporting process.
        </P>

        <H2>How CargoPax keeps a mixed carrier list current</H2>
        <P>
          CargoPax is designed for the part carriers do not solve together. Forward a shipping email or paste a
          tracking number, and the parcel gets an initial status check. When you choose <strong>Refresh all</strong>,
          every undelivered shipment on a supported carrier is queued for a new read, so UPS, FedEx, USPS, DHL,
          Canada Post and Purolator do not require six rounds of copying and pasting.
        </P>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 my-4 leading-7">
          <li>
            <strong>One intake:</strong> shipping emails from several people can go to the same CargoPax address.
          </li>
          <li>
            <strong>One vocabulary:</strong> different carrier phrases become the same five useful journey stages.
          </li>
          <li>
            <strong>Change detection:</strong> an unchanged refresh creates no new milestone; a changed estimate or
            status is recorded and can trigger a notification.
          </li>
          <li>
            <strong>Visible failures:</strong> a blocked, empty or unreadable carrier page is shown as an error you
            can retry, rather than disguised as a current result.
          </li>
          <li>
            <strong>Shared context:</strong> useful names such as &ldquo;site 14 fasteners&rdquo; replace a wall of
            numbers, and everyone in the organization sees the same list.
          </li>
        </ul>
        <P>
          CargoPax checks when a tracker is added and when you request a refresh; it does not claim continuous GPS
          tracking. That deliberate boundary keeps the status faithful to published carrier information and makes
          a failed check visible.
        </P>

        <H2>When should you wait, refresh or ask for help?</H2>
        <div className="my-5 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-900">
              <tr>
                <th className="px-4 py-3 font-semibold">What you see</th>
                <th className="px-4 py-3 font-semibold">What it usually means</th>
                <th className="px-4 py-3 font-semibold">Useful next step</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Not found or label created</td>
                <td className="px-4 py-3">The sender created the number before handoff.</td>
                <td className="px-4 py-3">Wait 24–48 hours, then ask the sender if it remains unchanged.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">In transit with no new scan</td>
                <td className="px-4 py-3">The parcel may be travelling to its next hub.</td>
                <td className="px-4 py-3">Refresh later and watch the estimated delivery date.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Customs or exception</td>
                <td className="px-4 py-3">The shipment may need time, payment or information.</td>
                <td className="px-4 py-3">Read the official carrier detail and follow its requested action.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Past the expected date</td>
                <td className="px-4 py-3">The original forecast is no longer useful.</td>
                <td className="px-4 py-3">Check service alerts, then contact the sender or carrier.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Delivered but missing</td>
                <td className="px-4 py-3">It may be safe-dropped, misdelivered or inside a receiving area.</td>
                <td className="px-4 py-3">Check the carrier detail and location before starting a claim.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <H2>Official carrier guidance behind these answers</H2>
        <P>
          These behaviours are documented in the carriers&rsquo; own current help pages: UPS on{' '}
          <a
            href="https://www.ups.com/ca/en/support/tracking-support/where-is-my-package/understanding-tracking-status"
            className="text-blue-700 underline"
          >
            tracking-status meanings
          </a>
          , FedEx on{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/package-not-moving.html"
            className="text-blue-700 underline"
          >
            packages that appear not to move
          </a>
          , Canada Post on{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/support/kb/tracking/tracking-status-not-updating.page"
            className="text-blue-700 underline"
          >
            tracking that is not updating
          </a>
          , Purolator in its{' '}
          <a href="https://www.purolator.com/en/resources-support/faqs/receiving" className="text-blue-700 underline">
            receiving FAQ
          </a>
          , DHL in its{' '}
          <a href="https://www.dhl.com/ca-en/home/customer-service/ecommerce-tracking-faq.html" className="text-blue-700 underline">
            tracking and shipment-status FAQ
          </a>{' '}
          and USPS in{' '}
          <a href="https://faq.usps.com/articles/FAQ/USPS-Tracking-The-Basics" className="text-blue-700 underline">
            USPS Tracking: The Basics
          </a>
          .
        </P>

        <H2>Stop monitoring numbers; monitor meaningful change</H2>
        <P>
          The useful question is rarely &ldquo;Did the page produce another line?&rdquo; It is &ldquo;Did the delivery
          become something I need to act on?&rdquo; Keep every incoming parcel in one named list, refresh that list
          together, and pay attention to changed dates, exceptions, out-for-delivery events and delivery.
        </P>
        <P>
          See{' '}
          <Link href="/how-it-works" className="text-blue-700 underline">
            how CargoPax reads a forwarded shipping email
          </Link>{' '}
          or compare the ways to{' '}
          <Link href="/blog/track-multiple-packages-in-one-place" className="text-blue-700 underline">
            track multiple packages in one place
          </Link>
          .
        </P>
      </>
    )
  },
  {
    slug: 'track-package-without-tracking-number',
    title: 'How to track a UPS or FedEx package without a tracking number',
    seoTitle: 'Track a UPS or FedEx package without a tracking number',
    description:
      'Lost the tracking number, or never had it? Every way to find it or work around it: the shipping email, the order page, UPS My Choice and FedEx Delivery Manager, reference numbers, the sender, and a forwarding address that means you never need the number again.',
    published: '2026-09-04',
    modified: '2026-09-04',
    readingMinutes: 7,
    category: 'UPS & FedEx',
    audience: 'Anyone waiting on a parcel they cannot look up',
    topics: [
      'track package without tracking number',
      'lost UPS tracking number',
      'track FedEx package without tracking number',
      'find tracking number in email',
      'UPS My Choice',
      'FedEx Delivery Manager'
    ],
    body: (
      <>
        <P>
          The carrier sites are blunt about it: you cannot look up a parcel on ups.com or fedex.com without its
          tracking number. What they do not say is that you almost certainly have the number already, and that
          both carriers offer a way to see parcels headed to your address without typing a number at all. Here
          are the routes, fastest first, and one way to stop needing the number altogether.
        </P>

        <H2>1. It is in the shipping email, even when you cannot see it</H2>
        <P>
          Every retailer sends a message when the parcel leaves. Search your inbox for the store&rsquo;s name
          together with &ldquo;shipped&rdquo;, &ldquo;on its way&rdquo;, or &ldquo;tracking&rdquo;. The number is
          usually printed under a heading like &ldquo;Track your package&rdquo;, and it looks like one of a few
          shapes: <Code>1Z</Code> followed by sixteen letters and digits for UPS, twelve or fifteen digits for
          FedEx, twenty to twenty-two digits starting with 9 for USPS, sixteen digits for Canada Post.
        </P>
        <P>
          Sometimes the email shows only a button. The number is still there; it is inside the link. On a phone,
          press and hold the button and choose copy link, then paste it somewhere you can read it. On a computer,
          hover the button and read the address in the corner of the browser. The long token after{' '}
          <Code>tracknum=</Code>, <Code>trackingnumber=</Code>, or <Code>tracknumbers=</Code> is the number. Paste
          the whole link into CargoPax and it pulls the number out for you; the{' '}
          <Link href="/carriers" className="text-blue-700 underline">
            carriers page
          </Link>{' '}
          lists which links it understands.
        </P>

        <H2>2. The retailer&rsquo;s order page keeps it when the email is gone</H2>
        <P>
          If the message was deleted or went to someone else&rsquo;s inbox, the order itself still exists. Sign in
          to the store, open your orders, and look for a track button or a shipment section. Large marketplaces
          show the carrier and number on the order; most independent stores run a hosted order-status page that
          shows the same thing. This is also the place to look when a single order shipped in more than one box,
          because each box has its own number and the email often lists only the first.
        </P>

        <H2>3. Let the carrier show you what is coming to your address</H2>
        <P>
          This is the answer to the literal question. Both major carriers run a free service that lists parcels
          addressed to you, without you supplying a number.
        </P>
        <H3>UPS My Choice</H3>
        <P>
          A UPS My Choice account, once your address is confirmed, shows UPS parcels headed to that address and
          sends delivery alerts as they move. It is free at the basic level. It also lets you change delivery
          options for eligible shipments, which the plain tracking page does not. UPS describes its tracking
          options, including reference tracking, in its{' '}
          <a href="https://www.ups.com/us/en/support/tracking-support" className="text-blue-700 underline">
            tracking support guide
          </a>
          .
        </P>
        <H3>FedEx Delivery Manager</H3>
        <P>
          <a href="https://www.fedex.com/en-ca/delivery-manager.html" className="text-blue-700 underline">
            FedEx Delivery Manager
          </a>{' '}
          works the same way: sign up, confirm your address, and shipments to it appear with their status and
          numbers, at no extra charge, with the option to redirect a delivery to a FedEx location if you will not
          be home.
        </P>
        <P>
          Two limits apply to both. They show parcels only after the carrier has received the shipment data, so a
          box the retailer has not handed over yet will not be there. And they show parcels addressed to the
          address you verified, so a delivery going to the office, a parent&rsquo;s house, or a parcel locker will
          not appear on your home account.
        </P>

        <H2>4. Track by reference number</H2>
        <P>
          When a shipper creates a label they can attach a reference: usually your order number, sometimes a
          purchase-order or invoice number. UPS and FedEx both let you look a parcel up by that reference instead
          of the tracking number, typically together with the ship date range and the destination postal code.
          FedEx exposes this on its{' '}
          <a href="https://www.fedex.com/en-us/tracking/advanced.html" className="text-blue-700 underline">
            advanced tracking page
          </a>
          ; UPS offers it from its tracking page. It works only when the shipper actually attached a reference,
          which large retailers usually do and small ones often do not.
        </P>

        <H2>5. Ask the person who sent it</H2>
        <P>
          The sender has the number on the receipt and on the label. A gift, a marketplace purchase from an
          individual, or a return shipment from a repair shop are the cases where this is the fastest route, and
          the sender can usually paste it from their own confirmation in seconds. If a UPS driver left a slip on
          the door, the InfoNotice number printed on it, a letter followed by ten digits, tracks the parcel on its
          own.
        </P>

        <H2>6. Stop needing the number</H2>
        <P>
          Every route above is a search for a string of characters that was in your email the whole time. The
          reason it feels like work is that the number has to be copied from where it arrived to where you check
          it, once per parcel, for every parcel, by whoever happened to get the message.
        </P>
        <P>
          CargoPax removes that step. Each account gets its own forwarding address at cargopax.ca. Forward the
          shipping email to it, or set a rule in your mail client to forward store messages automatically, and the
          number is read out of the message, the carrier is identified, and the parcel is added to one list.
          CargoPax checks it once immediately; later, one <strong>Refresh all</strong> request checks every
          undelivered parcel and reports newly found changes. Nobody types a number or looks up which site to type
          it into. If several people at home or at work receive shipping emails, they all forward to the same
          address and see the same list.
        </P>
        <P>
          Forwarding a message is not the same as connecting your inbox; the tracker sees only what you send it.
          The trade-offs between the two are in{' '}
          <Link href="/blog/track-packages-from-email-without-inbox-access" className="text-blue-700 underline">
            our post on tracking from email without inbox access
          </Link>
          . And when you do have a bare number, pasting it works too: the carrier is worked out from the
          number&rsquo;s format, and you are asked to choose only when two carriers use the same shape.
        </P>

        <H2>When you have the number and it still says nothing</H2>
        <P>
          A number that returns &ldquo;not found&rdquo; or sits at &ldquo;label created&rdquo; is usually a parcel
          the carrier has not picked up yet, not a wrong number. FedEx says as much in its{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/no-updates.html"
            className="text-blue-700 underline"
          >
            guide to shipments with no updates
          </a>
          . Give it a business day. What each status means and when to worry is covered in{' '}
          <Link href="/blog/why-tracking-number-is-not-updating" className="text-blue-700 underline">
            why a tracking number is not updating
          </Link>
          .
        </P>

        <H2>Quick answers</H2>
        <H3>Can I track a UPS package by address?</H3>
        <P>
          Not from the public tracking page, but a free UPS My Choice account tied to your verified address lists
          the UPS parcels headed there.
        </P>
        <H3>Can I track a FedEx package by name or address?</H3>
        <P>
          Through FedEx Delivery Manager, yes, for the address you verified. Without an account, FedEx needs the
          tracking number or a shipper reference with a date range and destination.
        </P>
        <H3>What does a tracking number look like?</H3>
        <P>
          UPS: <Code>1Z</Code> plus sixteen characters. FedEx: twelve or fifteen digits, sometimes twenty or
          twenty-two. USPS: twenty to twenty-two digits beginning with 9. Canada Post: sixteen digits, or two
          letters, nine digits and <Code>CA</Code> for international. Purolator: a twelve-digit PIN.
        </P>
      </>
    )
  },
  {
    slug: 'track-ups-fedex-tracking-numbers',
    title: 'How to track UPS and FedEx tracking numbers in one place',
    seoTitle: 'Track UPS and FedEx tracking numbers in one place',
    description:
      'Track UPS and FedEx tracking numbers without juggling carrier tabs. Learn the quickest workflow for checking, organizing and sharing package updates.',
    published: '2026-09-04',
    modified: '2026-09-04',
    readingMinutes: 7,
    category: 'UPS & FedEx',
    audience: 'Online shoppers, households and small teams',
    topics: [
      'UPS tracking number',
      'FedEx tracking number',
      'track UPS and FedEx packages',
      'UPS and FedEx tracking in one place'
    ],
    body: (
      <>
        <P>
          A UPS tracking number and a FedEx tracking number solve the same basic problem: each tells you where a
          package is and what should happen next. The inconvenience begins when the numbers are scattered across
          order emails, text messages and two carrier websites — especially when several people need the answer.
        </P>
        <P>
          The quickest approach is simple. Use the carrier page when you need to manage one delivery. Use one
          package list when you need to remember several UPS and FedEx shipments, recognize what is inside them,
          or share their progress with somebody else.
        </P>

        <H2>How to track a UPS tracking number</H2>
        <P>
          Copy the number from the retailer&rsquo;s shipping confirmation or the message from UPS, open the{' '}
          <a href="https://www.ups.com/track" className="text-blue-700 underline">
            official UPS tracking page
          </a>{' '}
          and paste it into the tracking field. UPS says its own tracking page provides the most up-to-date
          information about a shipment. For a familiar small-package number, look for <Code>1Z</Code> followed by
          16 letters and digits. UPS also uses other formats for services such as InfoNotice and Mail Innovations,
          as its{' '}
          <a href="https://www.ups.com/us/en/support/tracking-support" className="text-blue-700 underline">
            tracking support guide
          </a>{' '}
          explains.
        </P>
        <P>
          The result may show that UPS has received only the shipment details, that the parcel is on the way, that
          it is out for delivery or that it has been delivered. If you need to reroute the parcel, correct an
          address, request a hold or see every scan, continue on UPS. A multi-carrier tracker is useful for the
          overview; the carrier remains the place for delivery controls.
        </P>

        <H2>How to track a FedEx tracking number</H2>
        <P>
          Find the tracking ID in the shipping message, then enter it on the{' '}
          <a href="https://www.fedex.com/en-ca/tracking.html" className="text-blue-700 underline">
            official FedEx tracking page
          </a>
          . FedEx&rsquo;s page can show the current status, an estimated delivery window when available, and options
          for email, text or app notifications. It may also offer a hold at a FedEx retail location or other
          delivery choices for an eligible shipment.
        </P>
        <P>
          Do not assume a new FedEx tracking number is broken just because it has no scans. FedEx explains in its{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/no-updates.html"
            className="text-blue-700 underline"
          >
            guide to tracking numbers without updates
          </a>{' '}
          that shipment details appear after it receives the package; a retailer can create the number while the
          box is still at the sender&rsquo;s location. A pause at &ldquo;label created&rdquo; can therefore be a handoff
          delay, not a tracking failure.
        </P>

        <H2>How to track UPS and FedEx packages in one place</H2>
        <P>
          Repeating the two lookups above works for an occasional order. It becomes surprisingly easy to lose
          track when one purchase is split into three boxes, UPS is delivering office supplies, and FedEx is
          carrying the part somebody needs tomorrow. A combined list removes the memory work.
        </P>
        <div className="my-5 rounded-lg border border-gray-200 bg-gray-50 p-5">
          <ol className="list-decimal pl-5 text-gray-700 space-y-3 leading-7">
            <li>Paste each UPS or FedEx tracking number into CargoPax, or forward the original shipping email.</li>
            <li>Give the parcel a useful name such as &ldquo;reception printer&rdquo; or &ldquo;Mara&rsquo;s replacement laptop&rdquo;.</li>
            <li>Check one dashboard for what is moving, arriving next or already delivered.</li>
            <li>Let email or device notifications bring important status changes to you.</li>
          </ol>
        </div>
        <P>
          Forwarding is often the most convenient intake method because the carrier link and tracking number are
          already in the message. CargoPax receives only the shipping emails you choose to send to your tracking
          address; it does not need access to search your personal or work inbox. If you already have the number,
          pasting it is just as valid.
        </P>

        <H2>Why CargoPax may ask which carrier you have</H2>
        <P>
          A typical UPS number beginning with <Code>1Z</Code> identifies itself clearly. Numeric tracking numbers
          can be less obvious. A 12-digit number, for example, can fit both FedEx and Purolator, while longer
          numeric formats can overlap across several carriers. Guessing would risk following the wrong page and
          reporting no result.
        </P>
        <P>
          CargoPax selects the carrier when the number format is distinctive and asks you to choose when it is
          not. You can avoid the question by pasting the original carrier link, because its UPS or FedEx domain
          settles the answer. See the complete list of{' '}
          <Link href="/carriers" className="text-blue-700 underline">
            supported carrier tracking-number formats
          </Link>
          .
        </P>

        <H2>What one package list makes easier</H2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 my-4 leading-7">
          <li>
            <strong>Less tab switching:</strong> UPS and FedEx shipments appear in the same view even though each
            carrier still has its own tracking system.
          </li>
          <li>
            <strong>Names instead of numbers:</strong> a label tells you what is arriving without reopening the
            retailer&rsquo;s order email.
          </li>
          <li>
            <strong>One notification habit:</strong> after a refresh finds a change, you do not need separate
            alert settings for every package on every carrier.
          </li>
          <li>
            <strong>Shared visibility:</strong> a household or team can see the same incoming deliveries without
            forwarding every status update to one another.
          </li>
          <li>
            <strong>A short delivery history:</strong> when a box seems missing, you can first confirm whether it
            was marked delivered and on what day.
          </li>
        </ul>

        <H2>Why is my UPS or FedEx tracking number not working?</H2>
        <P>
          First, copy the number again without surrounding punctuation. CargoPax removes ordinary spaces and
          dashes, but it cannot repair a missing digit. Next, check whether the sender has handed the parcel to
          the carrier. A created label is not the same as a carrier pickup, and the first useful scan may take
          time to appear. Also look for a second number: retailers often split one order into several packages.
        </P>
        <P>
          If the number still produces no result, open the shipping email&rsquo;s original tracking link. That
          confirms the carrier and takes you to its source record. FedEx notes that scans can be more than 24
          hours apart during long-distance travel in its{' '}
          <a
            href="https://www.fedex.com/en-ca/contact-us/faq/track-packages/package-status/package-not-moving.html"
            className="text-blue-700 underline"
          >
            explanation of packages that are not moving
          </a>, so a package that has not changed today is not necessarily stuck. Contact the seller or carrier when
          the source page reports an exception, a missed delivery or a delivered package you cannot find.
        </P>

        <H2>Can I track UPS and FedEx without an account?</H2>
        <P>
          You can enter an individual tracking number on the public UPS or FedEx tracking page without creating
          a carrier account. Carrier accounts become useful when you want their enhanced delivery-management
          features. CargoPax is the better fit when the job is keeping packages from different carriers in one
          recognizable, shareable list.
        </P>

        <H2>The convenient rule of thumb</H2>
        <P>
          Keep the carrier sites as the source of detail and control. Use CargoPax as the place you remember what
          is coming. Forward the shipping email when it arrives, name the package for the person who cares about
          it, and use one refresh to check every undelivered shipment for meaningful changes.
        </P>
        <P>
          If UPS and FedEx are only part of the mix, CargoPax also supports USPS, DHL, Canada Post and Purolator.
          Read how to{' '}
          <Link href="/blog/track-multiple-packages-in-one-place" className="text-blue-700 underline">
            track multiple packages in one place
          </Link>{' '}
          or{' '}
          <Link href="/how-it-works" className="text-blue-700 underline">
            see how email forwarding becomes package tracking
          </Link>
          .
        </P>
      </>
    )
  },
  {
    slug: 'track-multiple-packages-in-one-place',
    title: 'How to track multiple packages in one place (without another spreadsheet)',
    seoTitle: 'How to track multiple packages in one place',
    description:
      'A practical comparison of carrier tabs, inbox search, tracking apps and email forwarding for anyone juggling deliveries from more than one store or courier.',
    published: '2026-09-02',
    modified: '2026-09-02',
    readingMinutes: 8,
    category: 'Guide',
    audience: 'Frequent shoppers and small teams',
    topics: ['track multiple packages', 'all-in-one package tracking', 'multi-carrier package tracking'],
    body: (
      <>
        <P>
          One package is easy: open the message from the shop and follow its link. The problem changes when five
          orders become seven boxes and those boxes move through UPS, FedEx, Canada Post and Purolator. Now the
          job is not looking up a number. It is remembering which numbers exist, which person ordered each thing,
          and which delivery has actually changed.
        </P>
        <P>
          There are four sensible ways to track multiple packages. The right one depends less on how many carrier
          logos a tool supports and more on how the tracking information enters the system.
        </P>

        <H2>The four workable approaches</H2>
        <div className="my-5 overflow-x-auto rounded-lg border border-gray-200">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-gray-50 text-gray-900">
              <tr>
                <th className="px-4 py-3 font-semibold">Method</th>
                <th className="px-4 py-3 font-semibold">Best for</th>
                <th className="px-4 py-3 font-semibold">The trade-off</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 text-gray-700">
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Carrier websites</td>
                <td className="px-4 py-3">One or two active parcels</td>
                <td className="px-4 py-3">Authoritative, but every carrier is a separate tab and notification list.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Inbox features</td>
                <td className="px-4 py-3">Personal orders already in one mailbox</td>
                <td className="px-4 py-3">Convenient, but tied to one email provider and usually one person.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Tracking app</td>
                <td className="px-4 py-3">Broad carrier coverage and mobile use</td>
                <td className="px-4 py-3">Automatic import may require mailbox access; manual import still means copying numbers.</td>
              </tr>
              <tr>
                <td className="px-4 py-3 font-medium text-gray-900">Email forwarding</td>
                <td className="px-4 py-3">A deliberate, shareable workflow</td>
                <td className="px-4 py-3">You forward each shipping message, or carefully configure a mail rule.</td>
              </tr>
            </tbody>
          </table>
        </div>

        <H2>Option 1: keep using the carrier sites</H2>
        <P>
          This is the baseline and it is often good enough. Keep the shipping messages, open the UPS or FedEx
          link when you care, and let each carrier send its own alerts. You are seeing the carrier&rsquo;s source
          record, with all of the scans and delivery controls it chooses to expose.
        </P>
        <P>
          The method breaks down through fragmentation. A search for &ldquo;desk chair&rdquo; in your inbox might
          find the order receipt but not the later carrier message. Split shipments create several tracking
          numbers for one purchase. And a colleague cannot see what is coming unless you forward the updates to
          them too. Carrier tabs are a lookup system, not a shared list.
        </P>

        <H2>Option 2: use the tracking already in your inbox</H2>
        <P>
          Some inboxes can identify shipping messages for you. Google, for example, documents package status and
          estimated arrival cards in Gmail for participating carriers in the United States. It is convenient
          because the order email is already there, though{' '}
          <a
            href="https://support.google.com/mail/answer/13073650?hl=en"
            className="text-blue-700 underline"
          >
            Google&rsquo;s current help page
          </a>{' '}
          describes the feature as US-only and says it depends on smart features being enabled.
        </P>
        <P>
          Inbox tracking is a strong personal default. It is less useful when orders arrive in several inboxes,
          your team does not share an email provider, or the person receiving the parcel is not the person who
          bought it.
        </P>

        <H2>Option 3: use a universal package tracking app</H2>
        <P>
          This is the broad-coverage answer. Universal trackers normalize many carrier statuses into one list,
          send notifications and often detect a carrier from its tracking number. Some can import orders after
          you connect Gmail or Outlook; others let you paste numbers or forward messages. AfterShip, for example,
          documents both email linking and forwarding in{' '}
          <a
            href="https://support.aftership.com/en/tracking/articles/15441927-introduction-to-aftership-mobile-app"
            className="text-blue-700 underline"
          >
            its current mobile-app guide
          </a>
          .
        </P>
        <P>
          Choose this route when international carrier breadth matters most. Before connecting an inbox, check
          what permission is requested, what is retained, whether you can add another person, and whether the
          product is for incoming purchases or for merchants sending orders to customers. Both are called
          &ldquo;multi-carrier tracking,&rdquo; but they solve different jobs.
        </P>

        <H2>Option 4: forward shipping emails to one tracking address</H2>
        <P>
          Forwarding keeps the automation but makes the boundary explicit. Instead of authorizing a service to
          search an inbox, you send the one message it needs. The tracking address becomes a collection point:
          you, a colleague or a family member can all forward shipping notices into the same parcel list.
        </P>
        <P>
          That is the CargoPax model. Each organization gets its own <Code>@cargopax.ca</Code> inbox. CargoPax
          checks the message for links containing a real number in the named carrier&rsquo;s format, creates the
          shipment, follows its page and reports status changes. If forwarding by hand gets repetitive, a narrow
          rule for known order senders can automate it without forwarding the rest of your mail.
        </P>

        <H2>What to look for in any multi-package tracker</H2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 my-4 leading-7">
          <li>
            <strong>Fast capture:</strong> a list is only complete if adding the next package is easier than
            forgetting it.
          </li>
          <li>
            <strong>Clear ownership:</strong> &ldquo;printer ink&rdquo; is more useful than a 22-digit number,
            especially in a shared view.
          </li>
          <li>
            <strong>Honest carrier detection:</strong> number formats overlap. A good tool asks when the number
            alone cannot settle the carrier.
          </li>
          <li>
            <strong>Useful milestones:</strong> label created, moving, out for delivery and delivered are easier
            to scan than six carriers&rsquo; different vocabulary.
          </li>
          <li>
            <strong>Visible failures:</strong> &ldquo;the check failed&rdquo; is actionable; a stale status that looks
            current is not.
          </li>
          <li>
            <strong>The right sharing model:</strong> decide whether the list belongs to a phone, an inbox or a
            group of people.
          </li>
        </ul>

        <H2>A simple rule of thumb</H2>
        <P>
          For one person with occasional deliveries, use the inbox and carrier tools you already have. For a
          person who orders internationally, choose breadth. For a household or small team that needs the same
          answer to &ldquo;what is arriving?&rdquo;, choose a shared list and make forwarding the intake habit.
        </P>
        <P>
          CargoPax is deliberately built for that last case. See the{' '}
          <Link href="/shared-package-tracking" className="text-blue-700 underline">
            shared package tracking workflow
          </Link>{' '}
          or start by forwarding one real shipping email.
        </P>
      </>
    )
  },
  {
    slug: 'shared-package-tracking-workflow-for-small-teams',
    title: 'A shared package tracking workflow for small teams',
    // Distinct from the /shared-package-tracking product page, which owns
    // that phrase: Search Console treats two pages with one title as rivals.
    seoTitle: 'A five-step package tracking workflow for small teams',
    description:
      'A lightweight way for offices, studios, clinics and field teams to know what is arriving, who ordered it and when someone should be ready for it.',
    published: '2026-08-31',
    modified: '2026-08-31',
    readingMinutes: 7,
    category: 'Teams',
    audience: 'Office managers and operations teams',
    topics: ['shared package tracking', 'business package tracker', 'incoming delivery tracking'],
    body: (
      <>
        <P>
          Small-team delivery tracking usually begins as an accidental system. The person who placed the order
          has the email. Someone else answers the door. A third person needs the equipment inside the box. The
          only shared record is a message in chat asking, &ldquo;Did that arrive yet?&rdquo;
        </P>
        <P>
          You do not need a warehouse platform to fix that. You need a reliable intake step, one visible list,
          and a small set of rules for naming and closing shipments.
        </P>

        <H2>Who benefits from a shared parcel list</H2>
        <P>
          The useful dividing line is not company size. It is whether ordering, receiving and using the item are
          done by different people. That shows up in design studios ordering samples, clinics receiving supplies,
          trades waiting on parts, nonprofits ordering event materials, property teams coordinating equipment,
          and small offices where anyone near the door becomes the receiver.
        </P>
        <P>
          Canadian ecommerce is not shrinking back into a single-carrier world. Canada Post&rsquo;s 2025 annual
          report says the domestic ecommerce market is projected to double over the next decade while competition
          among parcel carriers is intensifying. The operational result for a small team is simple: more purchases
          can arrive through more carrier systems.{' '}
          <a
            href="https://www.canadapost-postescanada.ca/cpc/en/our-company/financial-and-sustainability-reports/2025-annual-report/executive-summary.page"
            className="text-blue-700 underline"
          >
            Read Canada Post&rsquo;s executive summary
          </a>
          .
        </P>

        <H2>The five-step workflow</H2>
        <H3>1. Give incoming parcels one destination</H3>
        <P>
          Pick a tracking inbox that represents the team, not an employee. Every buyer forwards the dispatch or
          carrier message there. A dedicated address is easier to remember and easier to hand over when roles
          change than a spreadsheet owned by one person.
        </P>

        <H3>2. Name shipments for the person waiting</H3>
        <P>
          A tracking number is an identifier for a carrier, not a useful label for a team. Use a short label such
          as &ldquo;laser toner — Mara&rdquo;, &ldquo;site 14 fasteners&rdquo; or &ldquo;September event signs&rdquo;.
          Include the project, location or person that will make the parcel recognizable at a glance.
        </P>

        <H3>3. Let most people view, not administer</H3>
        <P>
          Everyone who depends on deliveries should be able to see them and request a current status. Far fewer
          people need to delete trackers, rename the organization or manage members. Read-only access keeps the
          shared view dependable without making it private to operations.
        </P>

        <H3>4. Act on milestones, not every scan</H3>
        <P>
          A depot scan at 2:14 a.m. rarely changes someone&rsquo;s day. &ldquo;Out for delivery&rdquo; might. Decide
          which milestones cause action: prepare access, tell the site lead, clear a receiving area or follow up
          because an estimate slipped. A useful tracking system reduces notification noise instead of reproducing
          every carrier event.
        </P>

        <H3>5. Keep delivered shipments as a short history</H3>
        <P>
          Delivery status answers the first question when an item seems missing: did the carrier mark it
          delivered, and on what day? Keep enough history to answer that before deleting or archiving the entry.
          The tracking list is not inventory, but it is useful evidence during the handoff from carrier to team.
        </P>

        <H2>A weekly operating pattern</H2>
        <div className="my-5 rounded-lg border border-gray-200 bg-gray-50 p-5">
          <ul className="space-y-3 text-gray-700 leading-7">
            <li><strong>When you order:</strong> wait for the shipping message, then forward it and check the label.</li>
            <li><strong>Each morning:</strong> scan what is out for delivery and tell anyone who needs to receive it.</li>
            <li><strong>When a date moves:</strong> update the project or person depending on the arrival.</li>
            <li><strong>When it arrives:</strong> confirm the physical handoff before treating &ldquo;Delivered&rdquo; as complete.</li>
            <li><strong>Once a week:</strong> review old or errored trackers and clean up what no longer matters.</li>
          </ul>
        </div>

        <H2>What CargoPax covers — and what it does not</H2>
        <P>
          CargoPax gives an organization one forwarding mailbox and one shipment dashboard. Members see the same
          shipments, read-only members can request a fresh check, and admins manage trackers and people. It
          follows UPS, FedEx, USPS, DHL, Canada Post and Purolator and sends milestone updates by email or device
          notification.
        </P>
        <P>
          It is for inbound visibility before the carrier reaches you. It is not a mailroom receiving log: it
          does not scan labels at the front desk, collect recipient signatures, assign lockers or prove that a
          parcel reached its final person. If your risk begins after the driver drops the box, use a proper
          mailroom system. If the recurring question is &ldquo;what is coming and when?&rdquo;, a shared tracker is the
          smaller, better fit.
        </P>

        <H2>Start with the workflow, not the software</H2>
        <P>
          Write one sentence your team can follow: &ldquo;When a supplier sends a shipping notice, forward it to
          this address and rename the parcel for the project.&rdquo; If that habit works, the list stays trustworthy.
          If it does not, adding integrations only automates an incomplete process.
        </P>
        <P>
          For the product-level version, visit{' '}
          <Link href="/shared-package-tracking" className="text-blue-700 underline">
            shared package tracking for small teams
          </Link>
          .
        </P>
      </>
    )
  },
  {
    slug: 'track-packages-from-email-without-inbox-access',
    title: 'How to track packages from email without giving an app your inbox',
    seoTitle: 'Track packages from email without inbox access',
    description:
      'Email can automate package tracking in three different ways. Here is what inbox scanning, manual entry and selective forwarding actually expose.',
    published: '2026-08-28',
    modified: '2026-08-28',
    readingMinutes: 7,
    category: 'Privacy',
    audience: 'Privacy-conscious shoppers and teams',
    topics: ['email package tracking', 'package tracker privacy', 'track packages without email access'],
    body: (
      <>
        <P>
          The useful part of a shipping email is tiny: usually a merchant name, a carrier and one tracking link.
          Yet the easiest way for software to find that information is often to ask for read access to the inbox
          containing everything else.
        </P>
        <P>
          That does not make inbox-connected package trackers inherently unsafe. OAuth access can be read-only,
          revocable and carefully operated. It does mean you should understand the boundary you are accepting —
          and know that selective email forwarding is another way to get most of the convenience.
        </P>

        <H2>Three ways to get a shipping email into a tracker</H2>
        <H3>1. Connect the whole inbox</H3>
        <P>
          With a connected account, the tracker searches for order and shipping messages as they arrive. This is
          the lowest-effort method once set up, and it can recover older orders. Route&rsquo;s documentation, for
          example, says automatic tracking uses read-only access to connected email accounts and extracts order
          information from relevant messages.{' '}
          <a
            href="https://shoppers.help.route.com/hc/en-us/articles/6045160006679-Route-mobile-app-data-and-privacy-FAQ"
            className="text-blue-700 underline"
          >
            Route explains its access here
          </a>
          .
        </P>
        <P>
          &ldquo;Read-only&rdquo; is an important limit: the app cannot send or delete mail. It still means the
          service has permission to read enough of the mailbox to find relevant messages. Review the exact scope,
          retention policy, deletion controls and security practices rather than treating the word read-only as
          the whole privacy answer.
        </P>

        <H3>2. Paste the tracking number yourself</H3>
        <P>
          Manual entry shares the least email data because the tracker receives no email at all. It receives the
          carrier, tracking number and whatever label you add. This is the clearest choice for a rare or sensitive
          shipment, and the easiest to understand.
        </P>
        <P>
          The cost is completeness. A tracker that depends on copying every number tends to miss the parcel added
          while you were on a phone, the second number in a split shipment, or the order made by somebody else.
          Manual entry protects the boundary by making you do every handoff.
        </P>

        <H3>3. Forward only the shipping message</H3>
        <P>
          Selective forwarding moves the permission decision from the account level to the message level. The
          tracker does not receive a key to your inbox. It receives the complete contents of the messages you
          deliberately send to its address, just as any email recipient would.
        </P>
        <P>
          That last sentence matters: forwarding is not the same as sharing only a tracking number. A shipping
          message can include your name, delivery area, order details and parts of the earlier conversation. Trim
          the thread before forwarding if it contains anything the tracking service does not need, and read what
          the service says it stores.
        </P>

        <H2>Why the permission question matters</H2>
        <P>
          People routinely make this trade-off outside package tracking. In Consumer Reports&rsquo; 2025
          cyber-readiness survey, four in five US adults said they adjust smartphone permissions when an app does
          not need access to something such as contacts, location or the camera.{' '}
          <a
            href="https://innovation.consumerreports.org/2025-Consumer-Cyber-Readiness-Report.pdf"
            className="text-blue-700 underline"
          >
            See the survey and methodology
          </a>
          . The relevant principle is data minimization: give a tool the information required for the job, with a
          scope you can explain later.
        </P>
        <P>
          Email providers also offer their own processing. Google says Gmail package tracking identifies tracking
          numbers through automatic processing and shares only the number with carrier partners. It is a useful
          example of a different trust model: the inbox provider already holds the mail, so no new third-party
          inbox connection is needed.{' '}
          <a href="https://support.google.com/mail/answer/13073650?hl=en" className="text-blue-700 underline">
            Google documents the flow here
          </a>
          .
        </P>

        <H2>A practical privacy checklist</H2>
        <ul className="list-disc pl-6 text-gray-700 space-y-2 my-4 leading-7">
          <li>
            <strong>Scope:</strong> does the app receive a tracking number, selected messages or access to search
            the mailbox?
          </li>
          <li>
            <strong>Content:</strong> what personal or order information is inside the message you are sharing?
          </li>
          <li>
            <strong>Retention:</strong> is the original email kept, reduced to shipment fields or deleted after
            processing?
          </li>
          <li>
            <strong>Subprocessors:</strong> which carriers, model providers, mail hosts or notification services
            receive any part of the data?
          </li>
          <li>
            <strong>Controls:</strong> can you revoke access, delete a shipment and close the account without a
            support maze?
          </li>
          <li>
            <strong>Audience:</strong> if it is a shared tracker, who else in the group can read the forwarded
            message?
          </li>
        </ul>

        <H2>How CargoPax draws the boundary</H2>
        <P>
          CargoPax never connects to your personal or work inbox. Your organization gets a separate mailbox and
          the software sees what you forward there. It stores the forwarded message text so members can see which
          email produced a parcel, sends that text to OpenAI to label the shipment, and later sends carrier-page
          text to OpenAI to interpret status. The carrier receives a request for the tracking link, as it would
          if you opened it yourself.
        </P>
        <P>
          Those are real data flows, not a claim that forwarding makes data disappear. The benefit is control:
          you choose each message that crosses the boundary, and CargoPax never holds credentials or an OAuth
          grant for the inbox where the rest of your life or business lives. The full current disclosure is on{' '}
          <Link href="/privacy" className="text-blue-700 underline">
            the CargoPax privacy page
          </Link>
          .
        </P>

        <H2>Which method should you choose?</H2>
        <P>
          Connect an inbox when zero-touch capture is worth the broader permission and you trust the provider&rsquo;s
          controls. Paste numbers when volume is low and you want the smallest possible disclosure. Forward
          selected messages when you want automatic extraction without granting ongoing access to the source
          mailbox. There is no universally correct answer — only a boundary that should match the job.
        </P>
      </>
    )
  },
  {
    slug: 'what-carrier-tracking-pages-actually-say',
    title: 'What a carrier tracking page actually says, and why software keeps getting it wrong',
    seoTitle: 'Why carrier tracking software gets updates wrong',
    description:
      'Six lessons from reading UPS, FedEx, USPS, DHL, Canada Post and Purolator pages: overlapping numbers, missing dates and rendered status updates.',
    published: '2026-08-24',
    modified: '2026-08-24',
    readingMinutes: 7,
    category: 'Behind the tracking',
    audience: 'Anyone evaluating tracker accuracy',
    topics: ['carrier tracking pages', 'tracking number formats', 'parcel tracking accuracy'],
    body: (
      <>
        <P>
          CargoPax follows parcels by reading the same tracking pages you would read yourself. That sounds
          straightforward until you do it for every carrier at once. These are the six problems that actually
          came up, and what we do about each — written down because every one of them cost us a wrong answer
          first.
        </P>

        <H2>1. A tracking number is not a generic string</H2>
        <P>
          The tempting rule is &ldquo;a long-ish run of letters and digits is probably a tracking number&rdquo;.
          It is not. Shipping emails are full of long-ish runs of letters and digits: campaign identifiers,
          session tokens, unsubscribe hashes. Several of them sit on the carrier&rsquo;s own domain, because the
          carrier sent the marketing too.
        </P>
        <P>
          Carrier numbers have real formats, and using them turns guesswork into a test:
        </P>
        <ul className="list-disc list-inside text-gray-700 space-y-1 my-4">
          <li>
            <strong>UPS</strong> — <Code>1Z</Code> followed by 16 characters; also <Code>T</Code> plus 10 digits,
            and 18- or 22-digit Mail Innovations numbers
          </li>
          <li>
            <strong>FedEx</strong> — 12 digits, or 15, 20 or 22
          </li>
          <li>
            <strong>USPS</strong> — 20 to 26 digits, or the international <Code>XX999999999XX</Code> form
          </li>
          <li>
            <strong>DHL</strong> — 10 or 11 digits for Express, or a <Code>JD</Code>/<Code>GM</Code> prefix
          </li>
          <li>
            <strong>Canada Post</strong> — 16 digits, or the same international form
          </li>
          <li>
            <strong>Purolator</strong> — a 12-digit PIN, or 3–4 letters followed by 8–9 digits
          </li>
        </ul>
        <P>
          We tested this with a shipping email containing a genuine UPS link and a UPS marketing link whose
          campaign id was 24 hex characters. The length rule takes both. The format rule takes one.
        </P>

        <H2>2. The formats overlap, and pretending otherwise is worse than asking</H2>
        <P>
          Twelve digits is a FedEx number. Twelve digits is also a Purolator PIN. Twenty-two digits could be
          FedEx, USPS or UPS Mail Innovations. No amount of cleverness resolves that from the number alone —
          only the person holding the parcel knows who is carrying it.
        </P>
        <P>
          So when you paste a number into CargoPax, the carrier dropdown fills itself in when the format belongs
          to exactly one carrier, and asks you when it does not. Guessing would produce a tracker that quietly
          says &ldquo;not found&rdquo; forever, which looks like a broken product rather than an ambiguous
          number.
        </P>

        <H2>3. The page you want is rendered after the page loads</H2>
        <P>
          Fetching a carrier tracking URL over plain HTTP mostly returns an application shell: some markup, a
          pile of JavaScript, and no delivery date anywhere in it. The status arrives afterwards, from an
          internal API the page calls once it is running.
        </P>
        <P>
          That is why CargoPax drives a real browser. One recent read of a live UPS page came back as 1.7&nbsp;MB
          of HTML that reduced to 5,715 characters of actual text — and the delivery status was in the text, not
          the markup.
        </P>

        <H2>4. Dates arrive without years</H2>
        <P>
          Carriers write <em>Scheduled Delivery: Saturday, 08/30</em> or <em>Delivered On Thursday, 08/21 at
          2:14 P.M.</em> The year is absent because a human reading it in the moment does not need one.
          Software does. Stamp the current year on and every parcel delivered in late December becomes a
          delivery eleven months in the future, which then sorts to the top of a list of what is arriving next.
        </P>
        <P>
          We hand the model today&rsquo;s date and ask for ISO dates back, with the instruction that a scheduled
          delivery is in the near future and a completed one is in the recent past. Then we check what comes
          back is a real calendar date before it becomes an event — <Code>2026-02-30</Code> is not a date, no
          matter how confidently anything produces it.
        </P>

        <H2>5. Some pages say &ldquo;Delivered&rdquo; without saying when</H2>
        <P>
          UPS&rsquo;s own sample tracking number does exactly this. The page shows <em>Delivered</em>, a
          destination, and who signed for it. There is no delivery date anywhere on it. Under the &ldquo;Latest
          Update&rdquo; heading it says <em>No Information Available</em>.
        </P>
        <P>
          Our first version treated that as an error, because a delivery with no date failed validation. That
          was the wrong call: the parcel is definitively delivered, and the user cares far more about that than
          about the exact day. We now record it as delivered on the day we observed it, which is the most honest
          date available, and the shipment moves to Delivered where it belongs.
        </P>

        <H2>6. A search engine often reads the carrier better than the carrier does</H2>
        <P>
          For UPS, FedEx, USPS and DHL, a search engine&rsquo;s package-tracking answer box holds the same status
          in a fraction of the markup, and is far less hostile to automation than the carriers&rsquo; own pages.
          CargoPax tries that first for those four and falls back to the carrier page when the box is not there.
          It is not a trick so much as an acknowledgement that carrier sites are built for humans with cursors.
        </P>

        <H2>What this adds up to</H2>
        <P>
          Every one of these is small. Together they are the difference between a tracker that mostly works and
          one you stop checking, because the first time it shows a delivery date eleven months out, or a parcel
          stuck at &ldquo;not found&rdquo; because a marketing link got tracked instead of the shipment, you go
          back to opening the carrier email yourself.
        </P>
        <P>
          If you want to see it work on your own parcels,{' '}
          <Link href="/how-it-works" className="text-blue-700 underline">
            read how the forwarding address works
          </Link>{' '}
          — you forward a shipping email and the tracking happens without you pasting anything.
        </P>
      </>
    )
  }
];

export function getPost(slug: string): Post | undefined {
  return posts.find(post => post.slug === slug);
}

export function sortedPosts(): Post[] {
  return [...posts].sort((a, b) => b.published.localeCompare(a.published));
}
