import type { CSSProperties } from "react";

const letters = ["Q", "o", "d", "e", "F", "l", "o", "w"];

type QodeflowWordmarkProps = {
  className?: string;
};

export default function QodeflowWordmark({ className = "" }: QodeflowWordmarkProps) {
  return (
    <span className={`qodeflow-wordmark ${className}`.trim()} aria-label="Qodeflow Innovation Engine">
      <span className="qodeflow-wordmark-symbol" aria-hidden="true">
        <img src="/qodeflow-logo.svg" alt="" />
      </span>
      <span className="qodeflow-wordmark-type" aria-hidden="true">
        <span className="qodeflow-wordmark-name">
          {letters.map((letter, index) => (
            <span
              className="qodeflow-wave-letter"
              style={{ "--wave-index": index } as CSSProperties}
              key={`${letter}-${index}`}
            >
              {letter}
            </span>
          ))}
        </span>
        <span className="qodeflow-wordmark-caption">INNOVATION ENGINE</span>
      </span>
    </span>
  );
}
