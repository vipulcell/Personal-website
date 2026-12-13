import Link from "next/link";
import { EnquireButton } from "@/components/contact/EnquireButton";
import { getCategory, productUrl, type Product } from "@/data/catalog";

export function ProductTable({ products }: { products: Product[] }) {
  if (products.length === 0) {
    return (
      <p>
        No product matches. <EnquireButton label="Ask us about it" />.
      </p>
    );
  }
  return (
    <table>
      <thead>
        <tr>
          <th>Product</th>
          <th>CAS number</th>
          <th>Category</th>
          <th><span className="hp">Action</span></th>
        </tr>
      </thead>
      <tbody>
        {products.map((product) => (
          <tr key={product.slug}>
            <td><Link href={productUrl(product)}>{product.name}</Link></td>
            <td className="mono">{product.cas}</td>
            <td>{getCategory(product.categorySlug)?.name}</td>
            <td><EnquireButton product={product.name} ariaLabel={`Enquire about ${product.name}`} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
