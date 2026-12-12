import { trackEvent } from "@/lib/analytics";
import type { EnquiryInput } from "@/lib/enquiry";

export type SubmitResult = { ok: true } | { ok: false; message: string; fields?: string[] };

export async function submitEnquiry(input: EnquiryInput): Promise<SubmitResult> {
  try {
    const res = await fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...input, pagePath: window.location.pathname }),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) {
      trackEvent("generate_lead", { source: input.source, product: input.product ?? "" });
      return { ok: true };
    }
    return {
      ok: false,
      message: data?.message ?? "Something went wrong. Please try again.",
      fields: data?.fields,
    };
  } catch {
    return { ok: false, message: "Network error. Please try again." };
  }
}
