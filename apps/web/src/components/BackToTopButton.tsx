"use client";

import { useLenis } from "lenis/react";

export default function BackToTopButton() {
  const lenis = useLenis();

  const handleScrollTop = () => {
    if (lenis) {
      lenis.scrollTo(0);
      return;
    }

    window.scrollTo({ top: 0, behavior: "auto" });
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
