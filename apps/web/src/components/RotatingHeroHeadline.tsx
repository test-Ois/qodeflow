"use client";

import { useEffect, useState } from "react";

const headlines = [
  "Engineering What's Next",
  "Building Digital Experiences",
  "Creating Intelligent Software",
  "Turning Ideas Into Reality",
];

export default function RotatingHeroHeadline() {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const interval = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % headlines.length);
    }, 3200);

    return () => window.clearInterval(interval);
  }, []);

  return (
    <h1 className="hero-rotating-heading" aria-label={headlines[activeIndex]} aria-live="polite">
      <span key={activeIndex} className="hero-rotating-phrase">
        {headlines[activeIndex]}
      </span>
    </h1>
  );
}
