"use client";

import { useEffect, useState } from "react";

const headlines = [
  "Engineering What's Next",
  "Building Digital Experiences",
  "Creating Intelligent Software",
  "Turning Ideas Into Reality",
];

const LETTER_STAGGER_MS = 46;
const LETTER_DURATION_MS = 980;
const HOLD_AFTER_REVEAL_MS = 2600;

export default function RotatingHeroHeadline() {
  const [activeIndex, setActiveIndex] = useState(0);
  const phrase = headlines[activeIndex];

  useEffect(() => {
    const letterCount = phrase.replace(/\s/g, "").length;
    const revealDuration = letterCount * LETTER_STAGGER_MS + LETTER_DURATION_MS;
    const timeout = window.setTimeout(() => {
      setActiveIndex((current) => (current + 1) % headlines.length);
    }, revealDuration + HOLD_AFTER_REVEAL_MS);

    return () => window.clearTimeout(timeout);
  }, [activeIndex, phrase]);

  let letterIndex = 0;

  return (
    <h1 className="hero-rotating-heading" aria-label={phrase} aria-live="polite">
      <span className="hero-rotating-phrase" aria-hidden="true">
        {phrase.split(" ").map((word, wordIndex) => (
          <span className="hero-rotating-word" key={`${activeIndex}-word-${wordIndex}`}>
            {Array.from(word).map((character) => {
              const currentLetter = letterIndex++;
              return (
                <span
                  className="hero-rotating-letter"
                  key={`${activeIndex}-letter-${currentLetter}`}
                  style={{ animationDelay: `${currentLetter * LETTER_STAGGER_MS}ms` }}
                >
                  {character}
                </span>
              );
            })}
          </span>
        ))}
      </span>
    </h1>
  );
}
