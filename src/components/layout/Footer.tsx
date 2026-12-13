import Link from "next/link";
import { EnquireButton } from "@/components/contact/EnquireButton";
import { addressLine, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="dark">
      <div className="w grid2">
        <div>
          <p>
            <strong>{site.name}</strong>
            <br />
            {addressLine}
          </p>
          <p>
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
            <br />
            GSTIN to be added
          </p>
        </div>
        <div>
          <p>
            <Link href="/products">Products</Link><br />
            <Link href="/about">About</Link><br />
            <Link href="/quality">Quality</Link><br />
            <Link href="/privacy">Privacy</Link><br />
            <Link href="/terms">Terms</Link><br />
            <EnquireButton label="Contact" className="txt" style={{ color: "#fff" }} />
          </p>
        </div>
      </div>
    </footer>
  );
}
