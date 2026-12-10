export interface NavItem {
  label: string;
  href: string;
}

export type SocialPlatform = "instagram" | "x" | "linkedin" | "github";

export interface SocialItem {
  platform: SocialPlatform;
  label: string;
  href: string;
}

const trimEnv = (value: string | undefined): string | null => {
  const trimmed = value?.trim();
  return trimmed ? trimmed : null;
};

const normalizePhoneHref = (phone: string): string => {
  const cleaned = phone.replace(/[^\d+]/g, "");
  return `tel:${cleaned}`;
};

const WHATSAPP_PREFILL_MESSAGE =
  "Hi QodeFlow Innovation Engine, I'm interested in discussing a project";

const WHATSAPP_BASE_URL = "https://wa.me/919798413263";
const DEFAULT_CONTACT_PHONE = "+91 9798413263";

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message).replace(/'/g, "%27");
  return `${WHATSAPP_BASE_URL}?text=${encoded}`;
}

// Profile links: prefer project env vars when configured, fallback to clearly marked profile placeholders.
const PLACEHOLDER_SOCIAL_URLS: Record<SocialPlatform, string> = {
  instagram: "https://www.instagram.com/ig._.qayoom",
  x: "https://x.com/offscript_mind",
  linkedin: "https://www.linkedin.com/in/qayoom-akhtar",
  github: "https://github.com/test-Ois",
};

const contactPhone = trimEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE) ?? DEFAULT_CONTACT_PHONE;

export const siteConfig = {
  name: "QodeFlow Innovation Engine",
  tagline: "Engineering What’s Next",
  description:
    "Engineering digital experiences and intelligent software that move businesses forward",
  email: "qayoom.jm@gmail.com",
  contactPhone,
  contactPhoneHref: normalizePhoneHref(contactPhone),
  whatsappUrl: WHATSAPP_BASE_URL,
  whatsappConversationUrl: buildWhatsAppUrl(WHATSAPP_PREFILL_MESSAGE),
  socialLinks: [
    {
      platform: "instagram",
      label: "Instagram",
      href: trimEnv(process.env.NEXT_PUBLIC_INSTAGRAM_URL) ?? PLACEHOLDER_SOCIAL_URLS.instagram,
    },
    {
      platform: "x",
      label: "X (Twitter)",
      href: trimEnv(process.env.NEXT_PUBLIC_X_URL) ?? PLACEHOLDER_SOCIAL_URLS.x,
    },
    {
      platform: "linkedin",
      label: "LinkedIn",
      href: trimEnv(process.env.NEXT_PUBLIC_LINKEDIN_URL) ?? PLACEHOLDER_SOCIAL_URLS.linkedin,
    },
    {
      platform: "github",
      label: "GitHub",
      href: trimEnv(process.env.NEXT_PUBLIC_GITHUB_URL) ?? PLACEHOLDER_SOCIAL_URLS.github,
    },
  ] satisfies SocialItem[],
  footerNavigation: [
    { label: "Home", href: "/" },
    { label: "Work", href: "/#work" },
    { label: "Services", href: "/#services" },
    { label: "Pricing", href: "/pricing" },
    { label: "Approach", href: "/#approach" },
    { label: "Contact", href: "/#contact" },
  ] satisfies NavItem[],
  footerServices: [
    { label: "Website Development", href: "/#services" },
    { label: "Custom Software", href: "/#services" },
    { label: "SaaS Development", href: "/#services" },
    { label: "AI & Automation", href: "/#services" },
  ] satisfies NavItem[],
};
