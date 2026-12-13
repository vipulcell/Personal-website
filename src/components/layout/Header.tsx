import Link from "next/link";
import { EnquireButton } from "@/components/contact/EnquireButton";
import { NavLinks } from "./NavLinks";
import { site } from "@/lib/site";

export function Header() {
  return (
    <header className="dark">
      <div className="w">
        <Link className="mark" href="/">{site.name}</Link>
        <NavLinks />
        <EnquireButton label="Contact" className="btn" />
      </div>
    </header>
  );
}
