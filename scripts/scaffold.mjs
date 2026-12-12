import { access } from "node:fs/promises";
import { resolve } from "node:path";

const requiredFiles = [
  ".env.example",
  ".env.local",
  "next.config.ts",
  "src/lib/site.ts",
  "src/lib/seo.ts",
  "src/lib/enquiry.ts",
  "src/lib/analytics.ts",
  "src/lib/submit-enquiry.ts",
  "src/data/catalog.ts",
  "src/components/seo/JsonLd.tsx",
  "src/components/contact/ContactProvider.tsx",
  "src/app/layout.tsx",
  "src/app/page.tsx",
  "src/app/globals.css",
  "src/app/robots.ts",
  "src/app/sitemap.ts",
  "src/app/manifest.ts",
  "src/app/opengraph-image.tsx",
  "src/app/api/contact/route.ts",
  "src/app/products/[category]/page.tsx",
  "src/app/products/[category]/[product]/page.tsx",
];

const root = resolve(import.meta.dirname, "..");
const missing = [];

for (const file of requiredFiles) {
  try {
    await access(resolve(root, file));
  } catch {
    missing.push(file);
  }
}

if (missing.length > 0) {
  console.error(`Missing scaffold files:\n${missing.map((file) => `- ${file}`).join("\n")}`);
  process.exitCode = 1;
} else {
  console.log("Website scaffold is complete.");
}
