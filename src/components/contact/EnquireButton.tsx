"use client";

import type { CSSProperties } from "react";
import { useContact } from "./ContactProvider";

type Props = {
  product?: string;
  label?: string;
  className?: string;
  style?: CSSProperties;
  ariaLabel?: string;
};

export function EnquireButton({ product = "", label = "Enquire", className = "txt", style, ariaLabel }: Props) {
  const { open } = useContact();
  return (
    <button type="button" className={className} style={style} aria-label={ariaLabel} onClick={() => open(product)}>
      {label}
    </button>
  );
}
