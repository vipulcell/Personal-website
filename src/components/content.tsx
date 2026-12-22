import Link from "next/link";
import { OfficeGallery } from "@/components/home/OfficeGallery";
import CategoryScroll from "@/components/CategoryScroll";

export function Industries() {
  return (
    <>
      <div className="cols">
        <div><h3>Pharmaceutical</h3><p>APIs, excipients and solvents for manufacturers.</p></div>
        <div><h3>Food</h3><p>Acidulants, preservatives, humectants and glazes.</p></div>
        <div><h3>Laboratories</h3><p>Reagents and solvents for testing and research.</p></div>
      </div>
      <CategoryScroll />
    </>
  );
}

export function Quality() {
  const rows = ["GST registration", "Drug licence", "FSSAI licence", "Certificate of Analysis availability"];
  return (
    <table>
      <tbody>
        {rows.map((item) => (
          <tr key={item}><th scope="row">{item}</th><td>To be added</td></tr>
        ))}
      </tbody>
    </table>
  );
}

export function AboutBlock({
  withButton = false,
  showLocateLink = true,
  summary = false,
}: {
  withButton?: boolean;
  showLocateLink?: boolean;
  summary?: boolean;
}) {
  return (
    <div className="split">
      <div>
        <h2>Trading from Park Town for over 30 years</h2>
        {summary ? (
          <>
            <p>We supply raw materials to pharmaceutical manufacturers, food producers and laboratories from Rattan Bazaar, Chennai.</p>
            <p>Tell us the material, grade and quantity. We will tell you plainly what we can supply.</p>
          </>
        ) : (
          <>
            <p>
              Vipul Chems is a Chennai-based supplier of pharmaceutical raw materials,
              bulk drugs, specialty chemicals, solvents, food ingredients and laboratory
              reagents. For over 30 years, we have served pharmaceutical manufacturers,
              food producers, laboratories and other industrial customers from Rattan Bazaar.
            </p>
            <p>
              Our mission is to fulfil every commitment to our customers. Our success
              depends on the satisfaction we provide through reliable sourcing, competitive
              quotations, clear communication and responsive support.
            </p>
            <p>
              We trade with careful attention to quality specifications, documentation and
              regulatory requirements. With dependable supply, practical product knowledge
              and personalised service, we help customers select the right material for
              their application.
            </p>
            <p>
              Our work is guided by a commitment to quality and corporate responsibility.
              We value transparent dealings and lasting relationships, earning the trust
              of our customers through consistent service and professional support.
            </p>
          </>
        )}
        {withButton ? <Link className="btn" href="/about">About us</Link> : null}
      </div>
      <OfficeGallery showLocateLink={showLocateLink} />
    </div>
  );
}
