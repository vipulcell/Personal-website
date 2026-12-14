"use client";

import { useMenu } from "./MenuProvider";

export function MenuButton({ iconOnly = false }: { iconOnly?: boolean }) {
  const { isOpen, open } = useMenu();
  return (
    <button
      type="button"
      className="menubtn"
      aria-haspopup="dialog"
      aria-expanded={isOpen}
      aria-label={iconOnly ? "Open menu" : undefined}
      onClick={open}
    >
      {iconOnly ? null : "Menu"}
      <span className="bars" aria-hidden="true" />
    </button>
  );
}
