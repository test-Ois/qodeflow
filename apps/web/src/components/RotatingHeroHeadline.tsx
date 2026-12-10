"use client";

import { useEffect, useState } from "react";

const headlines = [
  "Engineering What's Next",
  "Building Digital Experiences",
  "Creating Intelligent Software",
  "Turning Ideas Into Reality",
];

const LETTER_STAGGER_MS = 38;
const HOLD_AFTER_REVEAL_MS = 1900;

export default function RotatingHeroHeadline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const phrase = headlines[activeIndex];

  useEffect(() => {
    const revealDuration = phrase.length * LETTER_STAGGER_MS + 650;
    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % headlines.length);
    }, revealDuration + HOLD_AFTER_REVEAL_MS);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, phrase]);

  return (
    <h1
      className="hero-rotating-heading"
      aria-label={phrase}
      aria-live="polite"
    >
      <span className="hero-rotating-phrase" aria-hidden="true">
        {Array.from(phrase).map((character, index) => (
          <span
            className="hero-rotating-letter"
            key={`${activeIndex}-${index}`}
            style={{ animationDelay: `${index * LETTER_STAGGER_MS}ms` }}
          >
            {character === " " ? "\u00a0" : character}
          </span>
        ))}
      </span>
    </h1>
  );
}
