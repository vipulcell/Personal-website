"use client";

export function QuoteButton() {
  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        const quote = document.getElementById("quote");
        if (!quote) return;
        quote.focus({ preventScroll: true });
        quote.scrollIntoView({
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        });
      }}
    >
      Get a quote
    </button>
  );
}
