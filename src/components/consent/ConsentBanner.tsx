"use client";

import Link from "next/link";
import { useSyncExternalStore } from "react";
import { getServerStatus, getStatus, setConsent, subscribe } from "@/lib/consent";

export function ConsentBanner() {
  const status = useSyncExternalStore(subscribe, getStatus, getServerStatus);
  if (status !== null) return null;

  return (
    <div className="consent" role="region" aria-label="Cookie consent">
      <div className="w">
        <p>
          We use Google Analytics to count visits and see which pages are useful. It stays off unless
          you accept. <Link href="/privacy">Read more</Link>.
        </p>
        <div className="acts2">
          <button type="button" className="btn" onClick={() => setConsent("granted")}>Accept</button>
          <button type="button" className="btn btn-line" onClick={() => setConsent("denied")}>Decline</button>
        </div>
      </div>
    </div>
  );
}
