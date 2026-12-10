import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description:
    "Terms governing use of the QodeFlow Innovation Engine website and general engagement principles",
};

const sections = [
  {
    title: "1. Acceptance of Terms",
    body: [
      "By accessing or using the QodeFlow Innovation Engine website, you agree to comply with these Terms & Conditions and all applicable laws. If you do not agree with these terms, please refrain from using the site",
    ],
  },
  {
    title: "2. Intellectual Property",
    body: [
      "All original visual assets, brand marks, copy, source code and design systems displayed on this website belong to QodeFlow Innovation Engine unless otherwise noted. Illustrative portfolio visuals represent conceptual and client-authorized project overviews and may not be reproduced without permission",
    ],
  },
  {
    title: "3. Project Engagements",
    body: [
      "Information on this website, including service descriptions and case studies, is provided for general informational purposes and does not constitute a binding offer. Specific project scope, timelines, deliverables, payment terms and intellectual property assignments are governed by a separate written agreement signed by both parties",
    ],
  },
  {
    title: "4. Acceptable Use",
    body: [
      "You agree not to misuse this website, attempt unauthorized access to its infrastructure, disrupt service availability or scrape content in ways that impair normal operation",
    ],
  },
  {
    title: "5. Limitation of Liability",
    body: [
      "This website is provided on an “as is” and “as available” basis without warranties of any kind, express or implied. To the fullest extent permitted by law, QodeFlow Innovation Engine is not liable for indirect, incidental or consequential damages arising from your use of this website",
    ],
  },
  {
    title: "6. Changes & Contact",
    body: [
      "We may update these Terms & Conditions periodically to reflect operational or legal updates. Questions regarding these terms can be directed to our team",
    ],
  },
];

export default function TermsPage() {
  return (
    <main className="legal-page">
      <div className="container legal-container">
        <Link href="/" className="legal-back">
          <span aria-hidden="true">←</span> Back to home
        </Link>

        <header className="legal-header">
          <div className="eyebrow">Legal · QodeFlow Innovation Engine</div>
          <h1>Terms &amp; Conditions</h1>
          <p className="legal-updated">Last updated: December 10, 2026</p>
        </header>

        <div className="legal-body">
          <p className="legal-lead">
            These Terms &amp; Conditions govern access to the QodeFlow Innovation Engine website and
            outline how our digital services and materials are presented online
          </p>

          {sections.map((section) => (
            <section key={section.title} className="legal-section">
              <h2>{section.title}</h2>
              {section.body.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </section>
          ))}

          <section className="legal-section legal-contact-box">
            <h2>Contact</h2>
            <p>
              Email:{" "}
              <a href={`mailto:${siteConfig.email}`} className="legal-link">
                {siteConfig.email}
              </a>
            </p>
            {siteConfig.contactPhone && siteConfig.contactPhoneHref ? (
              <p>
                Phone:{" "}
                <a href={siteConfig.contactPhoneHref} className="legal-link">
                  {siteConfig.contactPhone}
                </a>
              </p>
            ) : null}
          </section>
        </div>
      </div>
    </main>
  );
}
