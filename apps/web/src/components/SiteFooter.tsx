import Link from "next/link";
import type { ComponentType, SVGProps } from "react";
import { siteConfig, type SocialPlatform } from "../lib/site";
import BackToTopButton from "./BackToTopButton";
import QodeflowWordmark from "./QodeflowWordmark";
import { GitHubIcon, InstagramIcon, LinkedInIcon, XIcon } from "./BrandIcons";

const SOCIAL_ICON_MAP: Record<SocialPlatform, ComponentType<SVGProps<SVGSVGElement>>> = {
  instagram: InstagramIcon,
  x: XIcon,
  linkedin: LinkedInIcon,
  github: GitHubIcon,
};

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link href="/" aria-label="QodeFlow Innovation Engine home" className="footer-logo">
              <QodeflowWordmark className="qodeflow-wordmark-footer" />
            </Link>
            <p className="footer-tagline">{siteConfig.tagline}</p>
          </div>

          <nav className="footer-column" aria-label="Footer navigation">
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-list">
              {siteConfig.footerNavigation.map((item) => (
                <li key={item.label}>
                  <Link href={item.href}>{item.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav className="footer-column" aria-label="Services">
            <h2 className="footer-heading">Services</h2>
            <ul className="footer-list">
              {siteConfig.footerServices.map((service) => (
                <li key={service.label}>
                  <Link href={service.href}>{service.label}</Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer-column">
            <h2 className="footer-heading">Contact</h2>
            <ul className="footer-list">
              <li>
                <a href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a>
              </li>
              <li>
                <a href={siteConfig.whatsappUrl} target="_blank" rel="noopener noreferrer">
                  {siteConfig.contactPhone}
                </a>
              </li>
            </ul>

            <nav className="footer-socials" aria-label="Social media">
              {siteConfig.socialLinks.map((social) => {
                const Icon = SOCIAL_ICON_MAP[social.platform];
                return (
                  <a
                    key={social.platform}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    title={social.label}
                    className="footer-social-link"
                  >
                    <Icon className="footer-social-icon" />
                  </a>
                );
              })}
            </nav>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="footer-copyright">
            © {currentYear} {siteConfig.name}. All rights reserved
          </p>
          <div className="footer-bottom-actions">
            <nav className="footer-legal" aria-label="Legal">
              <Link href="/privacy-policy">Privacy Policy</Link>
              <Link href="/terms">Terms &amp; Conditions</Link>
            </nav>
            <BackToTopButton />
          </div>
        </div>
      </div>
    </footer>
  );
}
