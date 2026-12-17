"use client";

import { resetConsent } from "@/lib/consent";

export function CookieSettingsButton({ onDark = false }: { onDark?: boolean }) {
  return (
    <button type="button" className="txt" style={onDark ? { color: "var(--white)" } : undefined} onClick={resetConsent}>
      Cookie settings
    </button>
  );
}
