import { Section } from "@/components/ui/Section";
import { buildMetadata } from "@/lib/seo";
import { addressLine, getStaticPage, legalName, legalUpdated, site } from "@/lib/site";

const page = getStaticPage("/terms");
export const metadata = buildMetadata({ title: page.title, description: page.description, path: page.path, noindex: page.noindex });

export default function Page() {
  return (
    <Section inner="legal">
      <h1>{page.h1}</h1>
      <p className="meta">Last updated: {legalUpdated}</p>

      <p>These terms apply to (A) your use of this website and (B) enquiries, quotations, orders and the supply of materials by {legalName} (“Vipul Chems”, “we”, “us”), {addressLine}. Part C applies to both. By using the website or sending us an enquiry or order, you agree to these terms. If you do not agree, please do not use the website or place an order.</p>

      <h2>Part A: Using this website</h2>
      <h3>A1. Purpose of the website</h3>
      <p>This website gives information about our business and materials for business buyers. It is not an online shop. No sale is made through it, and no contract is formed by browsing or by sending an enquiry.</p>
      <h3>A2. Accuracy of information</h3>
      <p>The product list is a sample catalogue. Names, CAS numbers, grades, uses, descriptions, availability and prices are for general information and identification only. Grades, specifications, availability and prices are confirmed only in our written quotation or order confirmation. We try to keep the website accurate, but we do not guarantee it is complete or current, and we may change it at any time without notice. Images may be illustrative and may not show our premises, products or team. Nothing on this website is technical, regulatory, medical, safety or legal advice.</p>
      <h3>A3. Acceptable use</h3>
      <p>You must not:</p>
      <ul>
        <li>use the website for any unlawful purpose, including to obtain materials for an unlawful use;</li>
        <li>send false, misleading or spam enquiries;</li>
        <li>copy, scrape or harvest content or data by automated means;</li>
        <li>attempt to gain unauthorised access to the website, its servers or other users’ information;</li>
        <li>introduce viruses or other harmful code, or interfere with how the website works.</li>
      </ul>
      <h3>A4. Intellectual property</h3>
      <p>The website’s content, design, name and logo belong to us or our licensors. You may view and print pages for your own internal business use. You may not copy, republish or use them commercially without our written permission. Other names and trademarks belong to their owners.</p>
      <h3>A5. What you send us</h3>
      <p>You confirm that the information you send is accurate and that you are allowed to send it. You allow us to use it to reply to you and to deal with your enquiry. Our Privacy and Cookies Policy explains how we handle personal information.</p>
      <h3>A6. Third-party links and services</h3>
      <p>The website may link to third-party websites and services. We do not control them and are not responsible for them.</p>
      <h3>A7. Availability and security</h3>
      <p>We do not guarantee that the website will be available, uninterrupted or error-free. Email and web forms are not secure channels, so do not send confidential, financial or identity information through them.</p>
      <h3>A8. Disclaimer and limit for the website</h3>
      <p>To the fullest extent the law allows, the website and its content are provided “as is” and “as available”, without warranties of any kind. We are not liable for any loss arising from your use of, or reliance on, the website, including indirect or consequential loss.</p>

      <h2>Part B: Enquiries, quotations and supply</h2>
      <h3>B1. Who we sell to</h3>
      <p>We supply materials only to businesses and professionals buying for trade, manufacturing, laboratory or research use. We do not sell for personal, household or consumer use. We may ask for GST details, licences and the intended use, and we may decline or cancel any enquiry or order, at our discretion, including where we cannot verify the buyer or the lawful use of the material.</p>
      <h3>B2. Licences and legal compliance</h3>
      <p>The buyer is solely responsible for holding and keeping valid every licence, permit and registration needed to buy, store, transport, handle, use and resell the materials. This includes those required under laws about drugs and pharmaceuticals, food safety, excise and alcohol, petroleum, explosives, hazardous chemicals, the environment and customs. Our supply depends on the buyer providing valid documents when we ask. The buyer confirms that the materials will be used only for lawful purposes and will not be diverted to unlawful use. If the buyer resells, the buyer is responsible for compliance by later buyers. We may suspend or cancel supply, and report to the authorities where the law requires.</p>
      <h3>B3. Enquiries, quotations and orders</h3>
      <p>An enquiry is a request for information and is not an offer. A quotation is valid for the period stated in it or, if none is stated, for 2 days, and market prices can change. Prices exclude GST and other taxes, freight, insurance and packing unless the quotation says otherwise. We may correct obvious errors in a quotation. A contract exists only when we confirm your order in writing, including by email or message. The buyer’s own terms of purchase do not apply unless we agree to them in writing.</p>
      <h3>B4. Specifications and quality</h3>
      <p>Materials are supplied to the grade and specification in our order confirmation. Any Certificate of Analysis or other document reflects the tested values for the batch it refers to. Samples are indicative, and bulk supply may vary within normal tolerances. The buyer must inspect and test the materials on receipt and before use, and must check they suit the buyer’s purpose and regulatory needs. To the extent the law allows, we give no warranty of fitness for a particular purpose except as we state in writing.</p>
      <h3>B5. Payment, risk and ownership</h3>
      <p>Payment terms are those in our quotation or invoice. The buyer pays all GST and other taxes. If payment is late, we may charge interest at the rate on the invoice or, if none, at 12% per year from the due date until payment, and we may suspend further supply. Ownership of the materials passes to the buyer only when we have received full payment. Unless we agree otherwise in writing, risk passes to the buyer when the materials are loaded at our godown or handed to a carrier or, if we deliver in our own vehicle, on delivery.</p>
      <h3>B6. Delivery</h3>
      <p>Delivery dates are estimates, and time is not of the essence. We may deliver in instalments. The buyer is responsible for unloading and for safe storage on receipt. We are not liable for delay caused by carriers, weather, strikes, shortages, government action or any cause outside our reasonable control.</p>
      <h3>B7. Inspection, claims and returns</h3>
      <p>The buyer must check the goods on delivery and tell us in writing within 48 hours of any shortage, damage or wrong goods. Any complaint about quality must be made in writing within 7 days of delivery and before the material is used, with the batch number, photographs, and unopened packs or a retained sample. We may inspect and test. Goods not reported in time are treated as accepted. If a claim is valid, our only obligation is, at our choice, to replace the affected goods, issue a credit, or refund their price. Because of safety, contamination and regulatory risks, chemicals cannot be returned unless we agree in writing.</p>
      <h3>B8. Safety and handling</h3>
      <p>Many materials we supply are hazardous. A Safety Data Sheet is available on request. The buyer must read it and must train staff and handle, label, store, transport and dispose of the materials safely and as the law requires. We are not responsible for harm caused by improper handling, storage, use or disposal after delivery.</p>
      <h3>B9. Cancellation</h3>
      <p>After we confirm an order, it can be cancelled only with our written consent. We may charge the costs we have incurred. Materials sourced specially for an order cannot be cancelled.</p>
      <h3>B10. Force majeure</h3>
      <p>Neither party is liable for failure or delay caused by events outside its reasonable control, including natural disasters, epidemics, war, strikes, supply disruption, transport restrictions or government orders. Payment obligations for goods already delivered continue.</p>
      <h3>B11. Limit on our liability</h3>
      <p>To the fullest extent the law allows, our total liability arising from any supply is limited to the price paid for the specific goods that gave rise to the claim. We are not liable for indirect, consequential or special loss, or for loss of profit, revenue, production, contracts, goodwill, product recall costs, or penalties and claims brought by third parties or authorities. Nothing in these terms limits liability that cannot lawfully be limited, including for fraud or wilful misconduct, or for death or personal injury caused by our negligence where the law does not allow it to be excluded.</p>
      <h3>B12. Buyer’s responsibility</h3>
      <p>The buyer will compensate us for claims, losses, penalties and costs (including reasonable legal costs) that arise from the buyer’s breach of these terms, non-compliance with the law, or improper handling, use or resale of the materials, except to the extent caused by our proven breach or negligence.</p>

      <h2>Part C: General</h2>
      <h3>C1. Governing law</h3>
      <p>These terms and any dispute arising from them or from any supply are governed by the laws of India.</p>
      <h3>C2. Disputes</h3>
      <p>The parties will first try to settle any dispute in good faith by discussion for 30 days after one party gives written notice of it. If it is not settled, it will be referred to a sole arbitrator under the Arbitration and Conciliation Act, 1996, appointed by mutual agreement or, failing that, as the Act provides. The seat and venue of arbitration is Chennai, and the language is English. The award is final and binding. The courts at Chennai have exclusive jurisdiction for interim relief, enforcement and any matter that cannot go to arbitration.</p>
      <h3>C3. Whole agreement</h3>
      <p>These terms, together with our quotation, order confirmation and invoice, are the whole agreement between us for the supply. If they conflict, the written order confirmation prevails on price, quantity and grade, and these terms apply to everything else.</p>
      <h3>C4. Other terms</h3>
      <p>If any part of these terms is found unenforceable, the rest stays in force. A delay in enforcing a right is not a waiver of it. We may transfer our rights to a successor to the business, and the buyer may not transfer theirs without our written consent. Notices to us should be sent to {site.email} or to our address above.</p>
      <h3>C5. Changes</h3>
      <p>We may update these terms. The version published on the date of our quotation applies to that quotation and any order from it.</p>
      <h3>C6. Contact</h3>
      <p>Vipul Jain, Proprietor, Vipul Chems, {addressLine}. Email: {site.email}. Phone: {site.phoneDisplay}.</p>
    </Section>
  );
}
