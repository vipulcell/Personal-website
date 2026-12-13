"use client";

import { useEffect, useRef, useState } from "react";
import { submitEnquiry } from "@/lib/submit-enquiry";
import { site } from "@/lib/site";

type Variant = "q" | "c";
type FieldDef = [name: string, label: string, full?: boolean];

const QUOTE_FIELDS: FieldDef[] = [
  ["name", "Name"], ["company", "Company"], ["phone", "Phone"], ["email", "Email"],
  ["product", "Product"], ["grade", "Grade"], ["quantity", "Quantity", true], ["message", "Message", true],
];
const CARD_FIELDS: FieldDef[] = [
  ["name", "Name", true], ["contact", "Phone or email", true], ["product", "Product", true], ["message", "Message", true],
];
const AUTO: Record<string, string> = { name: "name", company: "organization", phone: "tel", email: "email" };

const MAIL = /^\S+@\S+\.\S+$/;
const TEL = /^\+?[\d\s()-]{7,20}$/;

export function EnquiryForm({ variant, defaultProduct = "" }: { variant: Variant; defaultProduct?: string }) {
  const prefix = variant;
  const fields = variant === "q" ? QUOTE_FIELDS : CARD_FIELDS;
  const successRef = useRef<HTMLDivElement>(null);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [serverError, setServerError] = useState("");

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: string) => String(data.get(prefix + name) ?? "").trim();

    if (String(data.get("website") ?? "")) {
      setStatus("sent");
      return;
    }

    const nextErrors: Record<string, string> = {};
    if (value("name").length < 2) nextErrors.name = "Enter your name.";
    if (prefix === "c") {
      if (!MAIL.test(value("contact")) && !TEL.test(value("contact"))) {
        nextErrors.contact = "Enter a valid phone number or email.";
      }
    } else {
      if (!value("phone") && !value("email")) nextErrors.phone = "Enter a phone number or an email.";
      else if (value("phone") && !TEL.test(value("phone"))) nextErrors.phone = "Check the phone number.";
      if (value("email") && !MAIL.test(value("email"))) nextErrors.email = "Check the email address.";
    }

    setErrors(nextErrors);
    setServerError("");
    const firstInvalid = Object.keys(nextErrors)[0];
    if (firstInvalid) {
      const field = form.elements.namedItem(prefix + firstInvalid);
      if (field instanceof HTMLElement) field.focus();
      return;
    }

    const contact = value("contact");
    const isEmail = MAIL.test(contact);
    const payload =
      prefix === "q"
        ? {
            name: value("name"), company: value("company"), phone: value("phone"), email: value("email"),
            product: value("product"), grade: value("grade"), quantity: value("quantity"), message: value("message"),
            source: "home-quote" as const,
          }
        : {
            name: value("name"), phone: isEmail ? "" : contact, email: isEmail ? contact : "",
            product: value("product"), message: value("message"),
            source: "drawer" as const,
          };

    setStatus("sending");
    const result = await submitEnquiry(payload);
    if (result.ok) {
      setStatus("sent");
    } else {
      setStatus("idle");
      setServerError(result.message);
    }
  }

  if (status === "sent") {
    return (
      <div className="full" role="status" tabIndex={-1} ref={successRef}>
        <h3>Enquiry received</h3>
        <p>Thank you. We will reply as soon as we can. To reach us now, call {site.phoneDisplay}.</p>
      </div>
    );
  }

  return (
    <form className="grid2" noValidate onSubmit={onSubmit}>
      {fields.map(([name, label, full]) => {
        const id = prefix + name;
        const error = errors[name] ?? "";
        return (
          <div key={id} className={full ? "full" : ""}>
            <label htmlFor={id}>{label}</label>
            {name === "message" ? (
              <textarea id={id} name={id} rows={3} aria-invalid={!!error} aria-describedby={`${id}-e`} />
            ) : (
              <input
                id={id}
                name={id}
                defaultValue={name === "product" ? defaultProduct : ""}
                autoComplete={AUTO[name]}
                aria-invalid={!!error}
                aria-describedby={`${id}-e`}
              />
            )}
            <span className="err" id={`${id}-e`}>{error}</span>
          </div>
        );
      })}
      <label className="hp" aria-hidden="true">
        Leave empty
        <input name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <div className="full">
        <span className="err" role="alert">{serverError}</span>
        <button className="btn" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : variant === "q" ? "Get a quote" : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
