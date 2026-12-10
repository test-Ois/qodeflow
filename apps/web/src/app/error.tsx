"use client";

import { useEffect } from "react";

export default function ErrorPage({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    // Keep production error details out of the UI; Next.js handles server-side reporting.
  }, []);

  return (
    <main className="system-error-page">
      <div className="system-error-orbit" aria-hidden="true" />
      <div className="system-error-content">
        <span className="system-error-code">500 · SOMETHING WENT WRONG</span>
        <h1>A temporary<br /><span>system interruption</span></h1>
        <p>Something didn’t load as expected. Please try again, or return to the homepage</p>
        <div className="system-error-actions">
          <button className="system-error-primary" onClick={() => reset()}>Try again <span aria-hidden="true">↻</span></button>
          <a className="system-error-secondary" href="/">Back to homepage</a>
        </div>
        <span className="system-error-brand">QODEFLOW INNOVATION ENGINE</span>
      </div>
    </main>
  );
}
