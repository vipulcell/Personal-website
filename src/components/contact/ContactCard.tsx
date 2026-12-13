"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { useContact } from "./ContactProvider";
import { EnquiryForm } from "./EnquiryForm";
import { addressLine, mapUrl, site } from "@/lib/site";

export function ContactCard() {
  const { isOpen, product, nonce, close } = useContact();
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

  return (
    <dialog
      ref={ref}
      aria-labelledby="ct"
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
      <button type="button" className="txt" style={{ float: "right" }} onClick={close}>
        Close ✕
      </button>
      <h2 id="ct">Contact us</h2>
      <p>
        <a href={`tel:${site.phone}`}>{site.phoneDisplay}</a>
        <br />
        <a href={`mailto:${site.email}`}>{site.email}</a>
        {site.whatsapp ? (
          <>
            <br />
            <a href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer">WhatsApp</a>
          </>
        ) : null}
      </p>
      <p>
        {addressLine}
        <br />
        <a href={mapUrl} target="_blank" rel="noopener noreferrer">View on map</a>
      </p>
      <p>Hours: to be added</p>
      <EnquiryForm key={nonce} variant="c" defaultProduct={product} />
    </dialog>
  );
}
