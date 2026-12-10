"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SiteHeader() {
  const pathname = usePathname();
  const isPricing = pathname === "/pricing";

  return (
    <header className="site-header">
      <nav className="container nav-row" aria-label="Primary navigation">
        <Link href="/" aria-label="Qodeflow Technologies home" className="brand">
          <img src="/qodeflow-logo.svg" alt="Qodeflow Technologies" />
        </Link>
        <div className="nav-links">
          <Link href="/#work">Work</Link>
          <Link href="/#services">Services</Link>
          <Link
            href="/pricing"
            className={isPricing ? "nav-link-active" : undefined}
            aria-current={isPricing ? "page" : undefined}
          >
            Pricing
          </Link>
          <Link href="/#approach">Approach</Link>
          <Link href="/#contact">Contact</Link>
        </div>
        <Link className="button button-ghost" href="/#contact">
          Start a project <span aria-hidden="true">↗</span>
        </Link>
      </nav>
    </header>
  );
}
