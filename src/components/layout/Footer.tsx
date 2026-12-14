import Link from "next/link";
import { CookieSettingsButton } from "@/components/consent/CookieSettingsButton";
import { BackToTop } from "./BackToTop";
import { categories } from "@/data/catalog";
import { addressLine, mapUrl, site } from "@/lib/site";

const company = [
  ["/about", "About"],
  ["/warehouse", "Warehouse"],
  ["/industries", "Industries"],
  ["/quality", "Quality"],
  ["/members", "Members"],
];

export function Footer() {
  return (
    <footer className="dark site-footer">
      <div className="w fgrid">
        <div>
          <p className="fmark">{site.name}</p>
          <p>Raw materials for pharmaceutical, food and laboratory buyers. Trading from Park Town, Chennai for over 30 years.</p>
        </div>

        <nav aria-label="Company">
          <h2 className="fh">Company</h2>
          <ul>
            {company.map(([href, label]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Products">
          <h2 className="fh">Products</h2>
          <ul>
            {categories.map((category) => (
              <li key={category.slug}><Link href={`/products/${category.slug}`}>{category.name}</Link></li>
            ))}
            <li><Link className="more" href="/products">All products</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="fh">Contact</h2>
          <address>{addressLine}</address>
          <p>
            <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
            <br />
            <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
          <p>
            <a className="more" href={mapUrl} target="_blank" rel="noopener noreferrer">View on map</a>
          </p>
        </div>
      </div>

      <div className="w">
        <div className="fbig" aria-hidden="true">VIPULCHEMS</div>
      </div>

      <div className="fbarwrap">
        <div className="w fbar">
          <span>© {new Date().getFullYear()} {site.name}, Chennai. GSTIN to be added.</span>
          <span className="flinks">
            <Link href="/privacy">Privacy</Link>
            <span aria-hidden="true">|</span>
            <Link href="/terms">Terms</Link>
            <span aria-hidden="true">|</span>
            <CookieSettingsButton onDark />
            <span aria-hidden="true">|</span>
            <BackToTop />
          </span>
        </div>
      </div>
    </footer>
  );
}
