"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  ["/about", "About"], ["/products", "Products"], ["/warehouse", "Warehouse"],
  ["/industries", "Industries"], ["/quality", "Quality"], ["/members", "Members"],
];

export function NavLinks() {
  const pathname = usePathname();
  return (
    <nav aria-label="Main">
      {links.map(([href, label]) => (
        <Link key={href} href={href} aria-current={pathname.startsWith(href) ? "page" : undefined}>
          {label}
        </Link>
      ))}
    </nav>
  );
}
