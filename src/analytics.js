import { track } from "@vercel/analytics/react";

/**
 * Cookieless analytics (Vercel Web Analytics) and lead tracking.
 *
 * Page views work on every Vercel plan. The custom events sent by trackLead()
 * only appear in the dashboard on Pro and above, where each event can carry at
 * most two properties.
 */

const STORAGE_KEY = "divlynx_privacy_choice";

// Holds the choice for this visit when browser storage is unavailable.
let sessionChoice = null;

export function getPrivacyChoice() {
  try {
    return window.localStorage.getItem(STORAGE_KEY) || sessionChoice;
  } catch {
    return sessionChoice;
  }
}

export function setPrivacyChoice(choice) {
  sessionChoice = choice;
  try {
    window.localStorage.setItem(STORAGE_KEY, choice);
  } catch {
    /* Storage may be disabled. */
  }
}

/** Runs before anything is sent. "Only necessary" switches analytics off. */
export const beforeSend = (event) => (getPrivacyChoice() === "necessary" ? null : event);

export function trackLead(name, detail) {
  track(name, { page: window.location.pathname, detail });
}

const CHANNELS = [
  [/^https:\/\/wa\.me\//, "WhatsApp click"],
  [/^https:\/\/calendly\.com\//, "Book a call click"],
  [/^mailto:/, "Email click"],
  [/^tel:/, "Phone click"],
];

/** Where on the page the link sits, e.g. "navbar" or "contact". */
function placementOf(link) {
  const tagged = link.closest("[data-placement]");
  if (tagged) return tagged.dataset.placement;
  if (link.closest(".nav, .drawer")) return "navbar";
  if (link.closest(".foot")) return "footer";
  return link.closest("section[id]")?.id || "page";
}

/** One listener covers every contact link, including ones added later. */
export function watchLeadClicks() {
  const onClick = (event) => {
    const link = event.target.closest?.("a[href]");
    if (!link) return;
    const name = link.dataset.lead || CHANNELS.find(([pattern]) => pattern.test(link.href))?.[1];
    if (name) trackLead(name, placementOf(link));
  };
  document.addEventListener("click", onClick, true);
  return () => document.removeEventListener("click", onClick, true);
}
