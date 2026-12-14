"use client";

import { useSyncExternalStore } from "react";
import { GoogleAnalytics } from "@next/third-parties/google";
import { getServerStatus, getStatus, subscribe } from "@/lib/consent";

export function AnalyticsGate() {
  const gaId = process.env.NEXT_PUBLIC_GA_ID;
  const status = useSyncExternalStore(subscribe, getStatus, getServerStatus);
  if (!gaId || status !== "granted") return null;
  return <GoogleAnalytics gaId={gaId} />;
}
