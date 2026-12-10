"use client";

import { useEffect } from "react";

export default function ScrollReveal() {
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-scroll-reveal]"));
    const images = Array.from(document.querySelectorAll<HTMLImageElement>(".project-image img, .service-image img"));
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add("is-revealed"));
      images.forEach((image) => image.classList.add("is-image-revealed"));
      return;
    }

    targets.forEach((target) => target.classList.add("is-reveal-pending"));

    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const image = entry.target as HTMLImageElement;
        const reveal = () => requestAnimationFrame(() => image.classList.add("is-image-revealed"));
        if (image.complete && image.naturalWidth > 0) reveal();
        else {
          image.addEventListener("load", reveal, { once: true });
          image.addEventListener("error", () => image.classList.add("is-image-revealed"), { once: true });
        }
        imageObserver.unobserve(image);
      });
    }, {
      threshold: 0.01,
      rootMargin: "0px 0px -4% 0px",
    });

    images.forEach((image) => imageObserver.observe(image));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-revealed");
        observer.unobserve(entry.target);
      });
    }, {
      threshold: 0.04,
      rootMargin: "0px 0px -10% 0px",
    });

    targets.forEach((target) => observer.observe(target));

    return () => {
      observer.disconnect();
      imageObserver.disconnect();
      targets.forEach((target) => target.classList.remove("is-reveal-pending"));
    };
  }, []);

  return null;
}
