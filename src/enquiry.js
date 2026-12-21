/** Sends an enquiry to api/contact.js. Shared by the home and service forms. */
const ENDPOINT = "/api/contact";
const TIMEOUT_MS = 20_000;

/**
 * Resolves to { ok: true }, { ok: false, fix } when the visitor can correct
 * something, or { ok: false, reason } when the fault is on our side.
 */
export async function sendEnquiry(payload) {
  try {
    const res = await fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      signal: AbortSignal.timeout(TIMEOUT_MS),
      body: JSON.stringify(payload),
    });
    // A page of HTML with status 200 is not our API answering.
    const data = await res.json().catch(() => ({}));
    if (res.ok && data.ok) return { ok: true };
    if (res.status === 400 && data.error) return { ok: false, fix: data.error };
    return { ok: false, reason: `error ${res.status}` };
  } catch {
    return { ok: false, reason: "network" };
  }
}

export const FAILED_NOTE =
  "We could not confirm that your message was sent. It is still here, so you can try again or send it another way:";

/** Strips the characters that make a message dangerous to render elsewhere. */
export const cleanInput = (s) => s.replace(/[<>]/g, "").trim();
