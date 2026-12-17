import Link from "next/link";
import Image from "next/image";
import { EnquireButton } from "@/components/contact/EnquireButton";
import { NavLinks } from "./NavLinks";
import { MenuButton } from "./MenuButton";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="dark">
      <div className="w">
        <Link className="mark" href="/">
          <Image src="/logo.svg" alt={site.name} width={723} height={270} />
        </Link>
        <NavLinks />
        <EnquireButton label="Contact" className="btn" />
        <MenuButton />
      </div>
      <svg className="corner" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
        <path d="M0 0H48V0.5A47.5 47.5 0 0 0 0.5 48H0Z" style={{ fill: "var(--spruce)" }} />
        <path
          d="M48 0.5A47.5 47.5 0 0 0 0.5 48"
          fill="none"
          style={{ stroke: "var(--line-dark)" }}
          strokeWidth="1"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </header>
  );
}
