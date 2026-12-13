import Link from "next/link";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section>
      <div className="w">
        <h1>Page not found</h1>
        <p>Check the address, or <Link href="/products">browse products</Link>.</p>
      </div>
    </section>
  );
}
