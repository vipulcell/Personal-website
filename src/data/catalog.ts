export type Category = { slug: string; name: string; description: string };
export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  cas?: string;
  description: string;
  grades?: string[];
  packSizes?: string[];
};

export const categories: Category[] = [
  { slug: "solvents", name: "Solvents", description: "Pharmaceutical and laboratory grade solvents." },
  { slug: "apis", name: "APIs", description: "Active pharmaceutical ingredients." },
  { slug: "powders-excipients", name: "Powders & Excipients", description: "Powders and excipients for formulation." },
  { slug: "food-ingredients", name: "Food Ingredients", description: "Food grade raw materials and additives." },
  { slug: "industrial-chemicals", name: "Industrial Chemicals", description: "General and industrial chemicals." },
  { slug: "laboratory-reagents", name: "Laboratory Reagents", description: "Reagents for laboratories." },
  { slug: "shellac-glazes", name: "Shellac & Glazes", description: "Shellac flakes and glazing materials." },
];

export const products: Product[] = [
  {
    slug: "shellac-flakes",
    name: "Shellac Flakes",
    categorySlug: "shellac-glazes",
    cas: "9000-59-3",
    description: "Shellac flakes supplied from Chennai.",
  },
  {
    slug: "isopropyl-alcohol",
    name: "Isopropyl Alcohol",
    categorySlug: "solvents",
    cas: "67-63-0",
    description: "Isopropyl alcohol supplied from Chennai.",
  },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.categorySlug === category && p.slug === slug);
