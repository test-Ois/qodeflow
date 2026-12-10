"use client";

export default function BackToTopButton() {
  const handleScrollTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "auto" : "smooth",
    });
  };

  return (
    <button
      type="button"
      onClick={handleScrollTop}
      className="footer-top-btn"
      aria-label="Back to top"
    >
      Back to top <span aria-hidden="true">↑</span>
    </button>
  );
}
