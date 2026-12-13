export type Category = { slug: string; name: string; description: string };
export type Product = {
  slug: string;
  name: string;
  categorySlug: string;
  cas: string;
  description: string;
  grades: string[];
};

export const catalogueNote = "Sample catalogue. Grades and availability are confirmed at quotation.";

export const categories: Category[] = [
  { slug: "solvents", name: "Solvents", description: "Pharmaceutical and laboratory solvents." },
  { slug: "apis", name: "APIs", description: "Active pharmaceutical ingredients." },
  { slug: "excipients", name: "Powders and excipients", description: "Powders and excipients for formulation." },
  { slug: "food", name: "Food ingredients", description: "Food grade acidulants, preservatives and humectants." },
  { slug: "industrial", name: "Industrial chemicals", description: "General and industrial chemicals." },
  { slug: "reagents", name: "Laboratory reagents", description: "Reagents for analysis and laboratory work." },
  { slug: "shellac", name: "Shellac and glazes", description: "Shellac flakes and glazing materials." },
];

/* Sample entries: verify product availability, descriptions, and grades before launch. */
const rows: [string, string, string, string, string][] = [
  ["Shellac flakes", "9000-59-3", "shellac", "Dewaxed, Orange, Bleached", "Natural resin used in coatings and glazes."],
  ["Isopropyl alcohol", "67-63-0", "solvents", "IP, LR, Technical", "Solvent for processing and cleaning."],
  ["Acetone", "67-64-1", "solvents", "LR, Technical", "Fast-evaporating ketone solvent."],
  ["Ethanol", "64-17-5", "solvents", "IP, LR", "Solvent for formulation and laboratory work. Supply is subject to licence rules."],
  ["Methanol", "67-56-1", "solvents", "LR, Technical", "Solvent and process chemical. Toxic; handle with care."],
  ["Glycerin", "56-81-5", "excipients", "IP, Food, Technical", "Humectant, solvent and sweetening agent."],
  ["Propylene glycol", "57-55-6", "excipients", "IP, Food", "Carrier solvent and humectant."],
  ["Microcrystalline cellulose", "9004-34-6", "excipients", "IP, BP", "Binder and filler for tablets."],
  ["Citric acid", "77-92-9", "food", "Food, IP", "Acidulant and buffering agent."],
  ["Sodium benzoate", "532-32-1", "food", "Food, IP", "Preservative for acidic foods and liquids."],
  ["Paracetamol", "103-90-2", "apis", "IP, BP", "Analgesic and antipyretic active ingredient."],
  ["Sodium hydroxide", "1310-73-2", "industrial", "Flakes, Pellets", "Strong alkali for process use."],
  ["Hydrochloric acid", "7647-01-0", "reagents", "AR, LR", "Mineral acid for analysis and pH adjustment."],
];

export const products: Product[] = rows.map(([name, cas, categorySlug, grades, description]) => ({
  name,
  cas,
  categorySlug,
  grades: grades.split(", "),
  description,
  slug: name.toLowerCase().replace(/ /g, "-"),
}));

export const featuredSlugs = [
  "shellac-flakes", "isopropyl-alcohol", "acetone", "glycerin",
  "propylene-glycol", "citric-acid", "sodium-benzoate", "paracetamol",
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const getProduct = (category: string, slug: string) =>
  products.find((p) => p.categorySlug === category && p.slug === slug);

export const productUrl = (p: Product) => `/products/${p.categorySlug}/${p.slug}`;

export function findProducts(query = "", category = "") {
  const q = query.trim().toLowerCase();
  return products.filter(
    (p) => (!category || p.categorySlug === category) && (p.name.toLowerCase().includes(q) || p.cas.includes(q)),
  );
}
