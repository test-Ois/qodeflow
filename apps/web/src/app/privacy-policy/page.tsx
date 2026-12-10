import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "../../lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How QodeFlow Innovation Engine collects, uses and safeguards information shared through our website and direct inquiries",
};

const sections = [
  {
    title: "1. Information We Collect",
    body: [
      "We collect only the information you voluntarily share with us when contacting QodeFlow Innovation Engine by email, phone or project inquiry, such as your name, company name, email address, phone number and project details",
      "Our public website does not require user registration and does not use invasive third-party advertising trackers",
    ],
  },
  {
    title: "2. How We Use Information",
    body: [
      "Information you provide is used solely to respond to inquiries, prepare project proposals, deliver contracted software development and consulting services and maintain reliable communication with clients",
      "We do not sell, rent or trade your personal or business contact details to third parties",
    ],
  },
  {
    title: "3. Technical & Server Logs",
    body: [
      "Standard hosting and infrastructure providers may temporarily record technical request metadata (such as browser type, timestamp and referring page) to keep the website secure, prevent abuse and diagnose operational issues",
    ],
  },
  {
    title: "4. Data Retention & Security",
    body: [
      "We retain project and correspondence records only for as long as needed to support active engagements, maintain business records or satisfy legal obligations. Reasonable technical and organizational safeguards are applied to protect information in our care",
    ],
  },
  {
    title: "5. Your Rights & Contact",
    body: [
      "You may request access to, correction of or deletion of personal contact information you have shared with us at any time. To make a privacy request or ask questions about this policy, reach out to our team directly",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <main className="legal-page">
      <div className="container legal-container">
        <Link href="/" className="legal-back">
          <span aria-hidden="true">←</span> Back to home
        </Link>

        <header className="legal-header">
          <div className="eyebrow">Legal · QodeFlow Innovation Engine</div>
          <h1>Privacy Policy</h1>
          <p className="legal-updated">Last updated: December 10, 2026</p>
        </header>

        <div className="legal-body">
          <p className="legal-lead">
            QodeFlow Innovation Engine respects your privacy. This Privacy Policy explains how we handle
            information shared with us through our website and direct client communications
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
            <h2>Privacy Inquiries</h2>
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
