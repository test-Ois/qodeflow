import Link from "next/link";

export default function NotFound() {
  return (
    <main className="system-error-page">
      <div className="system-error-orbit" aria-hidden="true" />
      <div className="system-error-content">
        <span className="system-error-code">404 · PAGE NOT FOUND</span>
        <h1>This page drifted<br /><span>out of orbit</span></h1>
        <p>The page you’re looking for may have moved, been renamed or no longer exists</p>
        <div className="system-error-actions">
          <Link className="system-error-primary" href="/">Back to homepage <span aria-hidden="true">↗</span></Link>
          <Link className="system-error-secondary" href="/#contact">Contact our team</Link>
        </div>
        <span className="system-error-brand">QODEFLOW INNOVATION ENGINE</span>
      </div>
    </main>
  );
}
