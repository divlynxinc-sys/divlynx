import { Resend } from "resend";
import { caseAnchor } from "../src/data/caseAnchor.js";
import { AUDIT_HOURS, AUDIT_TASKS, AUDIT_TOOLS, BUDGETS, EMAIL_RE, TIMINGS, TOPICS, needsFor, whatsappDigits } from "../src/data/enquiry.js";
import { findService } from "../src/data/services.js";

/**
 * Contact form endpoint, Vercel serverless function.
 *
 * Vercel maps this file to /api/contact automatically, so the browser talks to
 * its own origin and no CORS handling is needed.
 *
 * RESEND_API_KEY is a server-side environment variable set in the Vercel
 * dashboard. It is never prefixed with VITE_, so it cannot leak into the
 * client bundle.
 */

/** Must be an address on the domain verified in Resend. */
const FROM = "Divlynx Website <noreply@divlynx.com>";
const TO = "divlynx.inc@gmail.com";

const SITE = "https://divlynx.com";
const CALENDLY = process.env.VITE_CALENDLY_URL || "https://calendly.com/divlynx-inc/book-a-call-30-mins";

/**
 * Best-effort throttle. Serverless instances are recycled and requests spread
 * across them, so this blunts naive floods, it is not a security boundary.
 */
const RATE_WINDOW_MS = 60_000;
const RATE_MAX = 3;
const MAX_BODY_BYTES = 16_384;
const hits = new Map();

const TRUSTED_ORIGINS = new Set([
  "https://divlynx.com",
  "https://www.divlynx.com",
]);

const IS_PRODUCTION = process.env.VERCEL_ENV === "production" || process.env.NODE_ENV === "production";

/** Browsers always send Origin on a cross-origin-capable POST; scripts that omit it are refused in production. */
function originAllowed(origin) {
  if (origin && TRUSTED_ORIGINS.has(origin)) return true;
  if (IS_PRODUCTION) return false;
  return !origin || /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);
}

/**
 * The client IP as set by Vercel's edge. x-forwarded-for's first entry is
 * whatever the caller claimed, so it is only a last resort.
 */
function clientIp(req) {
  const h = req.headers;
  return (
    h["x-vercel-forwarded-for"]?.toString().split(",")[0].trim() ||
    h["x-real-ip"]?.toString().trim() ||
    h["x-forwarded-for"]?.toString().split(",").pop().trim() ||
    req.socket?.remoteAddress ||
    "unknown"
  );
}

function rateLimited(ip) {
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);

  if (hits.size > 500) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < RATE_WINDOW_MS)) hits.delete(key);
    }
  }
  return recent.length > RATE_MAX;
}

/** Replaces control characters (header-injection vectors), trims, caps length. */
// eslint-disable-next-line no-control-regex -- stripping control characters is the point
const CONTROL_CHARS = new RegExp("[\u0000-\u001F\u007F]", "g");
const clean = (v, max) =>
  typeof v === "string" ? v.replace(CONTROL_CHARS, " ").trim().slice(0, max) : "";

/** Same as above but keeps newlines, which a message body legitimately has. */
// eslint-disable-next-line no-control-regex -- stripping control characters is the point
const CONTROL_KEEP_NEWLINES = new RegExp("[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]", "g");
const cleanMultiline = (v, max) =>
  typeof v === "string" ? v.replace(CONTROL_KEEP_NEWLINES, " ").trim().slice(0, max) : "";

const escapeHtml = (s) =>
  s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** Home page form: name, email, topic and a written message. */
function readMessage(body) {
  const name = clean(body.name, 80);
  const email = clean(body.email, 160);
  const message = cleanMultiline(body.message, 4000);
  const topic = TOPICS.find((t) => t.label === body.topic) ?? TOPICS.at(-1);

  const problems = [];
  if (name.length < 2) problems.push("name");
  if (!EMAIL_RE.test(email)) problems.push("email");
  if (message.length < 10) problems.push("message");
  if (problems.length) return { error: `Check these fields: ${problems.join(", ")}.` };

  return {
    email,
    message,
    subject: `New enquiry, ${topic.label}, ${name}`,
    rows: [["Name", name], ["Email", email], ["Needs", topic.label]],
    service: findService(topic.service),
  };
}

/** The reply address both tap-to-answer forms ask for. */
function readContact(body) {
  const contact = clean(body.contact, 160);
  if (body.via === "whatsapp") {
    const digits = whatsappDigits(contact);
    if (!digits) return { error: "Enter your number with its country code, like +44 7700 900123." };
    return { contact, email: "", row: ["WhatsApp", `https://wa.me/${digits}`] };
  }
  if (!EMAIL_RE.test(contact)) return { error: "Enter an email we can reply to." };
  return { contact, email: contact, row: ["Email", contact] };
}

/** Only answers we offered, so nothing else reaches the email. */
const pickMany = (value, offered) =>
  (Array.isArray(value) ? offered.filter((o) => value.includes(o)) : []).join(", ") || "Not specified";
const pickOne = (value, offered) => (offered.includes(value) ? value : "Not specified");

/** Service page form. */
function readBrief(body) {
  const service = findService(body.service);
  if (!service) return { error: "Unknown service." };
  const { error, contact, email, row } = readContact(body);
  if (error) return { error };

  return {
    email,
    message: cleanMultiline(body.note, 1000),
    subject: `New enquiry, ${service.name}, ${contact}`,
    rows: [
      row,
      ["Service", service.name],
      ["Needs", pickMany(body.needs, needsFor(service.slug))],
      ["Start", pickOne(body.timing, TIMINGS)],
      ["Budget", pickOne(body.budget, BUDGETS)],
    ],
    service,
  };
}

/** Free automation audit. */
function readAudit(body) {
  const { error, contact, email, row } = readContact(body);
  if (error) return { error };

  return {
    email,
    message: cleanMultiline(body.note, 1000),
    subject: `Free audit request, ${contact}`,
    rows: [
      row,
      ["Tasks", pickMany(body.tasks, AUDIT_TASKS)],
      ["Hours a week", pickOne(body.hours, AUDIT_HOURS.map((h) => h.label))],
      ["Tools", pickMany(body.tools, AUDIT_TOOLS)],
    ],
    service: findService("ai-automation-services"),
    opening: "Thanks for asking for a free automation audit. Someone on our team will read your answers and reply within one working day.",
  };
}

const READERS = { service: readBrief, audit: readAudit };
const FORM_NAMES = { service: "service page", audit: "free audit" };

/** One confirmation per address every ten minutes, per instance. */
const REPLY_WINDOW_MS = 600_000;
const replied = new Map();

function mayConfirm(email) {
  const now = Date.now();
  for (const [key, time] of replied) if (now - time > REPLY_WINDOW_MS) replied.delete(key);
  const key = email.toLowerCase();
  if (replied.has(key)) return false;
  replied.set(key, now);
  return true;
}

/**
 * Automatic confirmation. The address is unverified, so this must never repeat
 * anything the visitor typed: otherwise the form could mail text to strangers.
 */
function confirmation({ service, opening }) {
  const example = service?.cases[0];
  const work = example
    ? { label: example.label, url: `${SITE}/case-studies#${caseAnchor(example.client)}` }
    : { label: "Our case studies", url: `${SITE}/case-studies` };
  const about = service ? ` about ${service.name}` : "";
  const intro = opening ?? `Thanks for getting in touch${about}. Someone on our team will read it and reply within one working day.`;

  return {
    subject: "We got your enquiry",
    text: [
      "Hi,",
      "",
      intro,
      "",
      `Prefer to talk sooner? Book a free 30-minute call: ${CALENDLY}`,
      "",
      `Related work: ${work.label}`,
      work.url,
      "",
      "Want to add something? Just reply to this email.",
      "",
      "Divlynx",
      SITE,
      "",
      "Did not contact us? Someone may have typed your address by mistake. You can ignore this email.",
    ].join("\n"),
    html: `
      <div style="font-family:ui-sans-serif,system-ui,sans-serif;font-size:15px;line-height:1.6;color:#111;max-width:520px">
        <p>Hi,</p>
        <p>${escapeHtml(intro)}</p>
        <p style="margin:24px 0"><a href="${escapeHtml(CALENDLY)}" style="background:#f78400;color:#0a0a09;padding:12px 20px;border-radius:10px;font-weight:600;text-decoration:none">Book a free 30-minute call</a></p>
        <p>Related work: <a href="${escapeHtml(work.url)}">${escapeHtml(work.label)}</a></p>
        <p>Want to add something? Just reply to this email.</p>
        <p>Divlynx<br /><a href="${SITE}">divlynx.com</a></p>
        <p style="font-size:12px;color:#666">Did not contact us? Someone may have typed your address by mistake. You can ignore this email.</p>
      </div>`,
  };
}

const linked = (value) => {
  const safe = escapeHtml(value);
  if (value.startsWith("https://wa.me/")) return `<a href="${safe}">${safe}</a>`;
  return EMAIL_RE.test(value) ? `<a href="mailto:${safe}">${safe}</a>` : safe;
};

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  if (req.method === "OPTIONS") return res.status(204).end();
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed." });

  if (!originAllowed(req.headers.origin)) {
    return res.status(403).json({ error: "Origin not allowed." });
  }

  // Fetch metadata: a browser on another site cannot post here even if it spoofs nothing else.
  const site = req.headers["sec-fetch-site"];
  if (site && site !== "same-origin" && site !== "none") {
    return res.status(403).json({ error: "Cross-site requests are not allowed." });
  }

  if (!req.headers["content-type"]?.toLowerCase().includes("application/json")) {
    return res.status(415).json({ error: "Content-Type must be application/json." });
  }

  const contentLength = Number(req.headers["content-length"] || 0);
  if (!Number.isFinite(contentLength) || contentLength > MAX_BODY_BYTES) {
    return res.status(413).json({ error: "Request is too large." });
  }

  const ip = clientIp(req);

  if (rateLimited(ip)) {
    return res.status(429).json({ error: "Too many messages. Try again in a minute." });
  }

  // Vercel parses JSON bodies, but be defensive about a raw string.
  let body = req.body;
  if (typeof body === "string") {
    if (body.length > MAX_BODY_BYTES) return res.status(413).json({ error: "Request is too large." });
    try {
      body = JSON.parse(body);
    } catch {
      body = {};
    }
  }
  if (typeof body !== "object" || body === null || Array.isArray(body)) body = {};
  // Content-Length can be absent (chunked uploads), so check what was actually parsed.
  if (JSON.stringify(body).length > MAX_BODY_BYTES) {
    return res.status(413).json({ error: "Request is too large." });
  }

  // Honeypot: real people never fill a hidden field. Answer 200 so bots cannot
  // tell they were caught.
  if (clean(body.company, 100)) return res.status(200).json({ ok: true });

  const enquiry = (Object.hasOwn(READERS, body.kind) ? READERS[body.kind] : readMessage)(body);
  if (enquiry.error) return res.status(400).json({ error: enquiry.error });
  const { email, message, subject, rows } = enquiry;

  if (!process.env.RESEND_API_KEY) {
    console.error("RESEND_API_KEY is not set on this deployment");
    return res.status(500).json({ error: "Email is not configured yet. Please email us directly." });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  try {
    const { data, error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      // Sending *from* the visitor's address would fail SPF/DKIM and land in
      // spam. Their address goes here so Reply just works.
      ...(email && { replyTo: email }),
      subject,
      text: [
        ...rows.map(([label, value]) => `${label}: ${value}`),
        "",
        message || "No note added.",
        "",
        `Sent from the divlynx.com ${Object.hasOwn(FORM_NAMES, body.kind) ? FORM_NAMES[body.kind] : "contact"} form (${ip})`,
      ].join("\n"),
      html: `
        <div style="font-family:ui-sans-serif,system-ui,sans-serif;line-height:1.6;color:#111">
          <h2 style="margin:0 0 16px;font-size:18px">New enquiry from divlynx.com</h2>
          <table style="border-collapse:collapse;font-size:14px">
            ${rows.map(([label, value]) => `<tr><td style="padding:4px 16px 4px 0;color:#666">${label}</td><td>${linked(value)}</td></tr>`).join("")}
          </table>
          <hr style="border:none;border-top:1px solid #e5e5e5;margin:18px 0" />
          <p style="white-space:pre-wrap;font-size:14px;margin:0">${escapeHtml(message || "No note added.")}</p>
        </div>
      `,
    });

    if (error) {
      console.error("resend rejected the message", error);
      return res
        .status(502)
        .json({ error: "The mail service rejected that. Please email us directly." });
    }

    console.log("contact email sent", data?.id);

    // The enquiry has arrived, so a failed confirmation must not look like a failed send.
    if (email && mayConfirm(email)) {
      try {
        const reply = await resend.emails.send({
          from: "Divlynx <noreply@divlynx.com>",
          to: [email],
          replyTo: TO,
          ...confirmation(enquiry),
        });
        if (reply.error) console.error("confirmation rejected", reply.error);
      } catch (err) {
        console.error("confirmation failed", err);
      }
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("contact endpoint failed", err);
    return res.status(500).json({ error: "Something went wrong sending that." });
  }
}
