"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { useContact } from "@/components/contact/ContactProvider";
import { categories } from "@/data/catalog";
import { navLinks } from "@/lib/nav";
import { site } from "@/lib/site";
import { useMenu } from "./MenuProvider";

export function MobileMenu() {
  const { isOpen, close } = useMenu();
  const { open: openContact } = useContact();
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    close();
  }, [pathname, close]);

  useEffect(() => {
    const mediaQuery = matchMedia("(min-width: 901px)");
    const onChange = () => {
      if (mediaQuery.matches) close();
    };
    mediaQuery.addEventListener("change", onChange);
    return () => mediaQuery.removeEventListener("change", onChange);
  }, [close]);

  return (
    <dialog
      ref={ref}
      className="mnav"
      aria-label="Menu"
      onClose={close}
      onMouseDown={(event) => {
        const dialog = ref.current;
        if (!dialog || event.target !== dialog) return;
        const rect = dialog.getBoundingClientRect();
        if (
          event.clientX < rect.left ||
          event.clientX > rect.right ||
          event.clientY < rect.top ||
          event.clientY > rect.bottom
        ) close();
      }}
    >
      <button
        type="button"
        className="btn tab mtab"
        onClick={() => {
          close();
          openContact();
        }}
      >
        Contact
      </button>

      <div className="mscroll">
        <div className="mhead">
          <span className="mark">{site.name}</span>
          <button type="button" className="mclose" onClick={close}>Close ✕</button>
        </div>

        <nav aria-label="Main">
          <ul>
            {navLinks.map(([href, label], index) => (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={pathname.startsWith(href) ? "page" : undefined}
                  onClick={close}
                >
                  <b>{String(index + 1).padStart(2, "0")}</b>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mcats">
          <h2>Product categories</h2>
          <div>
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/products/${category.slug}`}
                onClick={close}
              >
                {category.name}
              </Link>
            ))}
          </div>
        </div>

        <div className="mfoot">
          <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
          <br />
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </dialog>
  );
}
