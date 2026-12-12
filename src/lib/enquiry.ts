import { z } from "zod";

const text = (max: number) => z.string().trim().max(max).optional().default("");

export const enquirySchema = z
  .object({
    name: z.string().trim().min(2, "Enter your name").max(100),
    company: text(150),
    phone: z.string().trim().regex(/^$|^[0-9+()\-\s]{7,20}$/, "Enter a valid phone number").optional().default(""),
    email: z.string().trim().max(150).refine((v) => v === "" || z.string().email().safeParse(v).success, "Enter a valid email").optional().default(""),
    product: text(150),
    grade: text(100),
    quantity: text(100),
    message: text(2000),
    source: z.enum(["drawer", "home-quote"]),
    pagePath: text(200),
    website: text(200),
  })
  .refine((d) => d.phone !== "" || d.email !== "", {
    message: "Give a phone number or an email",
    path: ["phone"],
  });

export type EnquiryInput = z.input<typeof enquirySchema>;
export type Enquiry = z.output<typeof enquirySchema>;
