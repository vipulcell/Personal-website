import Link from "next/link";
import { OfficeGallery } from "@/components/home/OfficeGallery";

export function Industries() {
  return (
    <div className="cols">
      <div><h3>Pharmaceutical</h3><p>APIs, excipients and solvents for manufacturers.</p></div>
      <div><h3>Food</h3><p>Acidulants, preservatives, humectants and glazes.</p></div>
      <div><h3>Laboratories</h3><p>Reagents and solvents for testing and research.</p></div>
    </div>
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

export function AboutBlock({ withButton = false }: { withButton?: boolean }) {
  return (
    <div className="split">
      <div>
        <h2>Trading from Park Town for over 30 years</h2>
        <p>We supply raw materials to pharmaceutical manufacturers, food producers and laboratories from Rattan Bazaar, Chennai.</p>
        <p>Tell us the material, grade and quantity. We will tell you plainly what we can supply.</p>
        {withButton ? <Link className="btn" href="/about">About us</Link> : null}
      </div>
      <OfficeGallery />
    </div>
  );
}
