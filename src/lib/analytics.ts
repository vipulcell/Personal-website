import { sendGAEvent } from "@next/third-parties/google";
import { hasAnalyticsConsent } from "@/lib/consent";

// Never put names, phones or emails in event params.
export function trackEvent(name: string, params: Record<string, string> = {}) {
  if (!process.env.NEXT_PUBLIC_GA_ID || !hasAnalyticsConsent()) return;
  sendGAEvent("event", name, params);
}
