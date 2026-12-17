import Link from "next/link";
import { QuoteButton } from "./QuoteButton";

export function Hero() {
  return (
    <section className="dark hero">
      <svg aria-hidden="true" viewBox="0 0 300 300" preserveAspectRatio="xMidYMid slice">
        <defs>
          <pattern id="h" width="84" height="48" patternUnits="userSpaceOnUse">
            <path d="M0 24h14L28 0h28l14 24h14M14 24l14 24h28l14-24" fill="none" style={{ stroke: "var(--white)" }} />
          </pattern>
        </defs>
        <rect width="300" height="300" fill="url(#h)" />
      </svg>
      <div className="w">
        <h1>Raw materials you<br />can plan production around</h1>
        <p>Supplying pharmaceutical, food and laboratory buyers across<br />India for 30+ years.</p>
        <div className="acts">
          <QuoteButton />
          <Link href="/products">Browse products</Link>
        </div>
      </div>
    </section>
  );
}
