import { Resend } from "resend";

const key = process.env.RESEND_API_KEY ?? "";
console.log("Key starts with:", key.slice(0, 3), "| length:", key.length);
console.log("From:", process.env.CONTACT_FROM_EMAIL);
console.log("To:  ", process.env.CONTACT_TO_EMAIL);

const resend = new Resend(key);
const result = await resend.emails.send({
  from: process.env.CONTACT_FROM_EMAIL,
  to: process.env.CONTACT_TO_EMAIL,
  subject: "Resend test",
  text: "If you can read this, Resend works.",
});
console.log(result);
