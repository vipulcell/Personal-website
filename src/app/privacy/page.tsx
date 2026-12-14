import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { addressLine, getStaticPage, legalName, legalUpdated, site } from "@/lib/site";

const page = getStaticPage("/privacy");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path, noindex: page.noindex });

export default function Page() {
  return (
    <Section inner="legal">
      <h1>{page.h1}</h1>
      <p className="meta">Last updated: {legalUpdated}</p>

      <h2>1. Who we are</h2>
      <p>This website is operated by {legalName} (“Vipul Chems”, “we”, “us”), {addressLine}. We decide why and how personal information collected through this website is used. You can contact us at {site.email} or {site.phoneDisplay}.</p>

      <h2>2. What this policy covers</h2>
      <p>This policy applies to this website and to the personal information you give us when you enquire, request a quotation, or deal with us by email, telephone or messaging. We supply materials to businesses, and this policy also applies to individuals who act for those businesses. It does not cover other websites or services that we link to.</p>

      <h2>3. Information we collect</h2>
      <h3>Information you give us</h3>
      <ul>
        <li>Through our forms: name, company, phone number, email address, product, grade, quantity and any message you write.</li>
        <li>By phone, email or messaging: whatever you choose to tell us.</li>
        <li>When you become a customer: business details needed for quotations, orders, invoices and delivery, such as GST number, delivery address and copies of licences or permits we ask for to confirm lawful purchase.</li>
      </ul>
      <h3>Information collected automatically</h3>
      <ul>
        <li>Hosting and security logs kept by our website host: IP address, browser and device type, pages requested and time of request.</li>
        <li>The page you were on when you sent an enquiry, so that we understand which product or page it relates to.</li>
        <li>Analytics information, but only if you accept analytics cookies: pages viewed, time on site, approximate location derived from your IP address, device and browser type, how you reached the site, and cookie identifiers.</li>
      </ul>
      <h3>What we do not collect</h3>
      <p>This website does not take payments, and we do not ask you to enter bank, card, health or government identity details into it. Please do not send such information through the forms or by email. If we need identity or licence documents, we will tell you how to send them.</p>

      <h2>4. How and why we use information</h2>
      <ul>
        <li>To reply to your enquiry, prepare quotations, process and deliver orders, issue invoices and provide support. We do this because you asked us to, or because it is needed to perform a contract with you.</li>
        <li>To confirm who we are dealing with and that materials will be used lawfully, which we do to meet legal obligations and protect our business.</li>
        <li>To keep accounting, tax, GST and other records that the law requires.</li>
        <li>To protect the website from spam, abuse and misuse. We may temporarily use your IP address for this.</li>
        <li>To understand how the website is used and improve it, but only with your consent through the cookie notice.</li>
        <li>To send you price, stock or business updates, but only if you have asked for them or agreed to receive them. You can stop at any time.</li>
      </ul>
      <p>We do not sell your personal information. We do not use it for advertising or for automated decisions about you.</p>

      <h2>5. Cookies and similar technologies</h2>
      <p>Cookies are small files stored on your device. We use the following:</p>
      <table>
        <thead>
          <tr><th>Name</th><th>Set by</th><th>Purpose</th><th>Lasts</th><th>When</th></tr>
        </thead>
        <tbody>
          <tr><td className="mono">vc_consent</td><td>Us (browser storage)</td><td>Remembers your cookie choice</td><td>Up to 12 months</td><td>Always; it is needed to respect your choice</td></tr>
          <tr><td className="mono">_ga</td><td>Google Analytics</td><td>Tells visitors apart to count visits</td><td>Up to 2 years</td><td>Only after you accept</td></tr>
          <tr><td className="mono">_ga_ followed by an ID</td><td>Google Analytics</td><td>Keeps track of a visit</td><td>Up to 2 years</td><td>Only after you accept</td></tr>
        </tbody>
      </table>
      <p>Analytics stays off until you click Accept, and it stays off if you click Decline. Declining does not limit your use of the website or your ability to enquire. We do not use cookies for advertising.</p>
      <p>You can change your choice at any time: <CookieSettingsButton /> shows the notice again. If you withdraw consent, we remove the analytics cookies we can and reload the page. You can also delete or block cookies in your browser settings, or use Google’s <a href="https://tools.google.com/dlpage/gaoptout" target="_blank" rel="noopener noreferrer">opt-out add-on</a>. Google processes analytics data under its own <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">privacy policy</a>. Cookie names and durations are set by Google and may change.</p>

      <h2>6. Who we share information with</h2>
      <p>We share information only as far as needed, with:</p>
      <ul>
        <li>Website hosting provider (Vercel Inc.), which runs the website and keeps technical logs.</li>
        <li>Email delivery provider (Resend), which sends your enquiry to our inbox, and the email services we use to receive and manage it, including Google (Gmail) and Yahoo.</li>
        <li>Google, for analytics (only with your consent) and for search performance reports that do not identify you.</li>
        <li>Accountants, lawyers, transport and delivery providers, and other advisers who help us serve you.</li>
        <li>Government bodies, regulators, courts or police where the law requires, or to protect our legal rights.</li>
        <li>A buyer or successor, if the business is sold or transferred, on the same privacy terms.</li>
      </ul>
      <p>These providers have their own privacy policies and security practices, which we do not control.</p>

      <h2>7. Transfers outside India</h2>
      <p>Some of our providers store or process information on servers outside India. By sending us an enquiry, you accept this. We choose established providers, but we cannot control their systems or the laws of the places where they operate.</p>

      <h2>8. How long we keep information</h2>
      <ul>
        <li>Enquiries that do not lead to a sale: up to 24 months after our last contact, then deleted.</li>
        <li>Customer, order and invoice records: as long as we need them for the business and as the tax, GST, accounting and other laws require, which may be several years.</li>
        <li>Analytics data: for the retention period set in our Google Analytics account, which is no longer than 14 months.</li>
        <li>Cookie choice: up to 12 months.</li>
        <li>Server logs: kept by our host for a short operational period.</li>
      </ul>
      <p>We may keep information longer where needed for a dispute, claim, investigation or legal obligation.</p>

      <h2>9. Security</h2>
      <p>We use reasonable measures to protect information, including an encrypted connection to this website, restricted access to enquiry emails, and spam controls. No website or email system is completely secure, so we cannot guarantee absolute security. Please do not send sensitive information through the forms.</p>

      <h2>10. Your rights and choices</h2>
      <p>Under Indian law, including the Digital Personal Data Protection Act, 2023 as its provisions come into force, you may be able to:</p>
      <ul>
        <li>ask for a summary of the personal information we hold about you and who we have shared it with;</li>
        <li>ask us to correct, complete or update it;</li>
        <li>ask us to delete it, subject to records we must keep by law;</li>
        <li>withdraw consent you have given, which does not affect what we did lawfully before; and</li>
        <li>nominate another person to exercise these rights for you if you die or become unable to act.</li>
      </ul>
      <p>To use any of these, email {site.email} and tell us what you need. We may ask you to confirm who you are. We will respond within a reasonable time and in any case within the period the law requires. If you are not satisfied with our response, you may complain to the Data Protection Board of India once it is operating and the relevant provisions are in force.</p>

      <h2>11. Children</h2>
      <p>This website is for businesses and is not directed at anyone under 18. We do not knowingly collect information from children. If you think a child has sent us information, contact us and we will delete it.</p>

      <h2>12. Links and third-party services</h2>
      <p>The website links to third-party services such as Google Maps and WhatsApp. When you use them, their own privacy policies apply, and we are not responsible for how they handle your information.</p>

      <h2>13. Changes to this policy</h2>
      <p>We may update this policy from time to time. The “last updated” date at the top shows the current version. If a change significantly affects how we use your information, we will make that clear on the website.</p>

      <h2>14. Contact and grievances</h2>
      <p>For questions, requests or complaints about your personal information, contact Vipul Jain, Proprietor, Vipul Chems, {addressLine}. Email: {site.email}. Phone: {site.phoneDisplay}.</p>
    </Section>
  );
}
