import Link from "next/link";
import { categories, products } from "@/data/catalog";

export function CategoryList() {
  return (
    <ul className="cats">
      {categories.map((category) => (
        <li key={category.slug}>
          <Link href={`/products/${category.slug}`}>{category.name}</Link>
          <br />
          {products.filter((product) => product.categorySlug === category.slug).map((product) => product.name).join(", ")}
        </li>
      ))}
    </ul>
  );
}
