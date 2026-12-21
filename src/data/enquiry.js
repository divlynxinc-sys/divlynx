/**
 * Options shared by the enquiry forms and by api/contact.js, so the server
 * accepts exactly what the browser offers. Extensions are spelled out because
 * Node loads this file directly.
 */
import { findService } from "./services.js";

/** Topics on the home page form, each tied to the service page it matches. */
export const TOPICS = [
  { label: "AI automation", service: "ai-automation-services" },
  { label: "AI voice agents", service: "ai-voice-agents" },
  { label: "n8n / integrations", service: "n8n-workflow-automation" },
  { label: "Web design & development", service: "web-development-services" },
  { label: "Mobile app", service: "mobile-app-development" },
  { label: "Full-stack product", service: "custom-software-development" },
  { label: "POS system", service: "pos-system-development" },
  { label: "Cloud & DevOps", service: "cloud-devops-services" },
  { label: "Game development", service: "game-development" },
  { label: "SEO", service: "seo-services" },
  { label: "Google or Meta ads", service: "digital-advertising" },
  { label: "Something else", service: null },
];

export const NOT_SURE = "Not sure yet, help me choose";

/** What a visitor can circle on a service page form. */
export const needsFor = (slug) => [...(findService(slug)?.includes.map((i) => i.title) ?? []), NOT_SURE];

export const TIMINGS = ["As soon as possible", "Within a month", "In 2 to 3 months", "Just exploring"];

/** Optional. Only used to size the first reply; these are not price tiers. */
export const BUDGETS = ["Under $500", "$500 to $750", "$750 to $1,000", "$1,000 to $5,000", "$5,000 to $15,000", "Over $15,000"];

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i;

/** Digits for a wa.me link, or "" when the number has no country code. */
export function whatsappDigits(value) {
  const compact = String(value).replace(/[\s().-]/g, "").replace(/^00/, "+");
  return /^\+[1-9]\d{7,14}$/.test(compact) ? compact.slice(1) : "";
}
