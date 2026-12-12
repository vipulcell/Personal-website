const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL;

const isProduction = process.env.VERCEL_ENV
  ? process.env.VERCEL_ENV === "production"
  : process.env.NODE_ENV === "production";

export const site = {
  name: "Vipul Chems",
  url: (
    process.env.NEXT_PUBLIC_SITE_URL ??
    (vercelProd ? `https://${vercelProd}` : "http://localhost:3000")
  ).replace(/\/$/, ""),
  indexable: isProduction,
  defaultTitle: "Vipul Chems | Pharma, Food & Laboratory Raw Materials, Chennai",
  description:
    "Supplier of pharmaceutical, food and laboratory raw materials, including solvents, APIs, powders and chemicals, from Sowcarpet, Chennai, for over 30 years.",
  googleVerification: "f8m2HUrBTT9MWQdNyQ6neJ0GddBxZvpaUuv7O2nJzKo",
  themeColor: "#0E2F2A",
  phone: "+914442052087",
  phoneDisplay: "044-42052087",
  email: "vipulchems@yahoo.com",
  address: {
    street: "New No. 104 (Old No. 12), Nyniappa Naicken Street, Rattan Bazaar",
    locality: "Park Town, Chennai",
    region: "Tamil Nadu",
    postalCode: "600003",
    country: "IN",
  },
  sameAs: [] as string[],
};

export type StaticPage = { path: string; title: string; h1: string; description: string };

export const staticPages: StaticPage[] = [
  { path: "/about", title: "About Us", h1: "About Vipul Chems", description: "Over 30 years supplying raw materials to pharmaceutical, food and laboratory customers from Sowcarpet, Chennai." },
  { path: "/products", title: "Products", h1: "Products", description: "Browse solvents, APIs, powders, food ingredients and chemicals. Search by product name or CAS number." },
  { path: "/industries", title: "Industries We Serve", h1: "Industries", description: "Raw materials for pharmaceutical manufacturers, food producers and laboratories." },
  { path: "/quality", title: "Quality & Compliance", h1: "Quality", description: "Licences, registrations and documentation available with our materials." },
  { path: "/warehouse", title: "Warehouse & Dispatch", h1: "Warehouse", description: "Our godown in Sowcarpet, Chennai: storage, handling and dispatch." },
  { path: "/privacy", title: "Privacy Policy", h1: "Privacy Policy", description: "How Vipul Chems uses the details you send through this website." },
  { path: "/terms", title: "Terms of Use", h1: "Terms of Use", description: "Terms for using the Vipul Chems website." },
];

export const getStaticPage = (path: string) => {
  const page = staticPages.find((p) => p.path === path);
  if (!page) throw new Error(`Unknown static page: ${path}`);
  return page;
};
