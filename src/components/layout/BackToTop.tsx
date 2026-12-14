"use client";

export function BackToTop() {
  return (
    <button
      type="button"
      className="txt"
      onClick={() =>
        window.scrollTo({
          top: 0,
          behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
        })
      }
    >
      Back to top
    </button>
  );
}
