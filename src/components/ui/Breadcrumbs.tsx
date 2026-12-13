import { Fragment } from "react";
import Link from "next/link";

export function Breadcrumbs({ trail }: { trail: { name: string; href?: string }[] }) {
  return (
    <nav className="crumbs" aria-label="Breadcrumb">
      <Link href="/">Home</Link>
      {trail.map((item) => (
        <Fragment key={item.name}>
          {" / "}
          {item.href ? <Link href={item.href}>{item.name}</Link> : item.name}
        </Fragment>
      ))}
    </nav>
  );
}
