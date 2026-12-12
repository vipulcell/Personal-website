import { NextResponse } from "next/server";
import { Resend } from "resend";
import { enquirySchema } from "@/lib/enquiry";

export const runtime = "nodejs";

const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function isLimited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > MAX_PER_WINDOW;
}

const oneLine = (s: string) => s.replace(/[\r\n]+/g, " ").trim();
const json = (body: object, status = 200) => NextResponse.json(body, { status });

export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  if (origin) {
    try {
      if (new URL(origin).host !== req.headers.get("host")) {
        return json({ ok: false, message: "Forbidden." }, 403);
      }
    } catch {
      return json({ ok: false, message: "Forbidden." }, 403);
    }
  }

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  if (isLimited(ip)) {
    return json({ ok: false, message: "Too many requests. Please try again later." }, 429);
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return json({ ok: false, message: "Invalid request." }, 400);
  }

  const parsed = enquirySchema.safeParse(body);
  if (!parsed.success) {
    return json(
      {
        ok: false,
        message: "Please check the highlighted fields.",
        fields: parsed.error.issues.map((i) => i.path.join(".")),
      },
      422,
    );
  }
  const d = parsed.data;

  if (d.website) return json({ ok: true });

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("Contact form: missing RESEND_API_KEY, CONTACT_TO_EMAIL or CONTACT_FROM_EMAIL");
    return json({ ok: false, message: "Enquiries are temporarily unavailable. Please call us." }, 503);
  }

  const subject = oneLine(
    `Website enquiry${d.product ? `: ${d.product}` : ""} (${d.name})`,
  ).slice(0, 150);

  const text = [
    `Source: ${d.source}${d.pagePath ? ` (${d.pagePath})` : ""}`,
    `Name: ${d.name}`,
    `Company: ${d.company || "-"}`,
    `Phone: ${d.phone || "-"}`,
    `Email: ${d.email || "-"}`,
    `Product: ${d.product || "-"}`,
    `Grade: ${d.grade || "-"}`,
    `Quantity: ${d.quantity || "-"}`,
    "",
    d.message || "(no message)",
  ].join("\n");

  const resend = new Resend(apiKey);
  const { error } = await resend.emails.send({
    from,
    to,
    subject,
    text,
    ...(d.email ? { replyTo: d.email } : {}),
  });

  if (error) {
    console.error("Contact form: Resend error", error);
    return json(
      {
        ok: false,
        message: "Could not send your enquiry. Please call us.",
        ...(process.env.NODE_ENV !== "production" ? { detail: error.message } : {}),
      },
      502,
    );
  }
  return json({ ok: true });
}
