"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useLenis } from "lenis/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import QodeflowWordmark from "./QodeflowWordmark";

const navigation = [
  { label: "Work", href: "/#work" },
  { label: "Services", href: "/#services" },
  { label: "Pricing", href: "/pricing" },
  { label: "Approach", href: "/#approach" },
  { label: "Contact", href: "/#contact" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  const isPricing = pathname === "/pricing";
  const [openPathname, setOpenPathname] = useState<string | null>(null);
  const menuOpen = openPathname === pathname;
  const closeMenu = () => setOpenPathname(null);
  const lenis = useLenis();
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!menuOpen) return;

    lenis?.stop();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenPathname(null);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      lenis?.start();
    };
  }, [menuOpen, lenis]);

  const animationDuration = reduceMotion ? 0 : 0.28;

  return (
    <>
      <header className={`site-header${menuOpen ? " site-header-menu-open" : ""}`}>
      <nav className="container nav-row" aria-label="Primary navigation">
        <Link
          href="/"
          aria-label="QodeFlow Innovation Engine home"
          className="brand"
          onClick={closeMenu}
        >
          <QodeflowWordmark className="qodeflow-wordmark-nav" />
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

        <Link className="button button-ghost nav-project-cta" href="/#contact">
          Start a project <span aria-hidden="true">↗</span>
        </Link>

        <button
          type="button"
          className={`mobile-menu-toggle${menuOpen ? " is-open" : ""}`}
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setOpenPathname((cur) => (cur === pathname ? null : pathname))}
        >
          <span />
          <span />
        </button>
      </nav>

    </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-menu-backdrop"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: animationDuration }}
            onClick={closeMenu}
          >
            <motion.nav
              id="mobile-navigation"
              className="mobile-menu-panel"
              aria-label="Mobile navigation"
              data-lenis-prevent
              initial={reduceMotion ? false : { opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: animationDuration, ease: [0.22, 1, 0.36, 1] }}
              onClick={(event) => event.stopPropagation()}
            >
              <div className="mobile-menu-eyebrow">Explore Qodeflow</div>

              <div className="mobile-menu-links">
                {navigation.map((item, index) => {
                  const active = item.href === "/pricing" && isPricing;
                  return (
                    <motion.div
                      key={item.label}
                      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: animationDuration,
                        delay: reduceMotion ? 0 : 0.04 + index * 0.045,
                      }}
                    >
                      <Link
                        href={item.href}
                        className={active ? "mobile-menu-link is-active" : "mobile-menu-link"}
                        aria-current={active ? "page" : undefined}
                        onClick={closeMenu}
                      >
                        <span>{item.label}</span>
                        <span className="mobile-menu-arrow" aria-hidden="true">↗</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <div className="mobile-menu-bottom">
                <div>
                  <span className="mobile-menu-bottom-label">Have a project in mind?</span>
                  <span className="mobile-menu-bottom-copy">Let’s build something meaningful</span>
                </div>
                <Link
                  className="button mobile-menu-cta"
                  href="/#contact"
                  onClick={closeMenu}
                >
                  Start a project <span aria-hidden="true">↗</span>
                </Link>
              </div>

              <div className="mobile-menu-caption">QODEFLOW INNOVATION ENGINE · DIGITAL SOLUTIONS</div>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
