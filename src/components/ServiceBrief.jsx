import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaWhatsapp, FiArrowUpRight, FiCalendar, FiMail } from "../icons.jsx";
import { trackLead } from "../analytics";
import { BUDGETS, EMAIL_RE, NOT_SURE, TIMINGS, needsFor, whatsappDigits } from "../data/enquiry";
import { FAILED_NOTE, cleanInput, sendEnquiry } from "../enquiry";
import { CALENDLY } from "../site";
import SendFallback from "./SendFallback";
import "../css/service-brief.css";

const RING = "M158 12 C 118 1, 42 3, 15 24 C -7 43, 22 72, 92 75 C 162 78, 197 58, 193 34 C 189 13, 148 5, 96 9";

/** One answer on the sheet. Choosing it draws a pencil ring around the words. */
function Option({ type, name, value, checked, onChange, onClick }) {
  return (
    <label className={`ring${checked ? " is-on" : ""}`}>
      <input type={type} name={name} value={value} checked={checked} onChange={onChange} onClick={onClick} />
      <span className="ring__text">{value}</span>
      <svg className="ring__mark" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={RING} pathLength="1" />
      </svg>
    </label>
  );
}

function Question({ n, title, hint, children }) {
  return (
    <fieldset className="brief__q">
      <legend>
        <span className="brief__n" aria-hidden="true">{n}.</span> {title}
        {hint && <span className="brief__hint"> {hint}</span>}
      </legend>
      <div className="brief__options">{children}</div>
    </fieldset>
  );
}

/**
 * Service page enquiry: circle a few answers and the paper slip writes the
 * request. The only thing to type is where we should reply.
 */
export default function ServiceBrief({ service }) {
  const { state } = useLocation();
  const [needs, setNeeds] = useState([]);
  const [timing, setTiming] = useState("");
  const [budget, setBudget] = useState("");
  const [via, setVia] = useState("email");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  const options = needsFor(service.slug);

  // A journal post can link here with an answer already circled. Applied after
  // mount so the first render matches the prerendered HTML.
  const preset = state?.need;
  useEffect(() => {
    if (preset && needsFor(service.slug).includes(preset)) setNeeds([preset]);
  }, [preset, service.slug]);

  const toggleNeed = (value) =>
    setNeeds((prev) => {
      if (prev.includes(value)) return prev.filter((n) => n !== value);
      // "Not sure yet" and a specific choice contradict each other.
      return value === NOT_SURE ? [value] : [...prev.filter((n) => n !== NOT_SURE), value];
    });

  const problemWith = (value) => {
    if (via === "email") return EMAIL_RE.test(value.trim()) ? "" : "Enter an email we can reply to.";
    return whatsappDigits(value) ? "" : "Enter your number with its country code, like +44 7700 900123.";
  };

  const chosen = options.filter((o) => needs.includes(o));
  const specific = chosen.filter((o) => o !== NOT_SURE);

  const summary = [
    `Service: ${service.name}`,
    chosen.length && `Need: ${chosen.join(", ")}`,
    timing && `Start: ${timing}`,
    budget && `Budget: ${budget}`,
    cleanInput(note) && `Note: ${cleanInput(note)}`,
    `Reply to: ${cleanInput(contact)}`,
  ]
    .filter(Boolean)
    .join("\n");

  const onSubmit = async (e) => {
    e.preventDefault();
    const problem = problemWith(contact);
    setError(problem);
    if (problem) {
      e.currentTarget.elements.namedItem("contact")?.focus();
      return;
    }

    setStatus("sending");
    const result = await sendEnquiry({
      kind: "service",
      service: service.slug,
      needs: chosen,
      timing,
      budget,
      via,
      contact: contact.trim(),
      note: cleanInput(note),
      company,
    });

    if (result.ok) {
      trackLead("Form sent", service.name);
      setStatus("sent");
    } else if (result.fix) {
      setError(result.fix);
      setStatus("idle");
    } else {
      trackLead("Form failed", result.reason);
      setStatus("failed");
    }
  };

  const sent = status === "sent";

  return (
    <section id="brief" className="brief" aria-labelledby="brief-title">
      <header>
        <p className="leaf__label">no long form</p>
        <h2 id="brief-title" className="display brief__title">Circle what fits. We will write back.</h2>
      </header>

      <form className="brief__grid" onSubmit={onSubmit} noValidate>
        <div className="brief__sheet" inert={sent}>
          <Question n={1} title="What do you need?" hint="circle any">
            {options.map((o) => (
              <Option key={o} type="checkbox" name="needs" value={o} checked={needs.includes(o)} onChange={() => toggleNeed(o)} />
            ))}
          </Question>

          <Question n={2} title="When would you like to start?">
            {TIMINGS.map((t) => (
              <Option key={t} type="radio" name="timing" value={t} checked={timing === t} onChange={() => setTiming(t)} />
            ))}
          </Question>

          <Question n={3} title="Budget in mind?" hint="optional">
            {BUDGETS.map((b) => (
              <Option
                key={b}
                type="radio"
                name="budget"
                value={b}
                checked={budget === b}
                onChange={() => setBudget(b)}
                onClick={() => budget === b && setBudget("")}
              />
            ))}
          </Question>
        </div>

        <div className="slip">
          <span className="slip__pin" aria-hidden="true" />

          {sent ? (
            <div className="slip__done" role="status">
              <p className="slip__stamp">Sent!</p>
              <p>
                {via === "email"
                  ? "Check your inbox for a confirmation. We reply within one working day."
                  : "We will message you on WhatsApp within one working day."}
              </p>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                <FiCalendar aria-hidden /> Book a call now
              </a>
            </div>
          ) : (
            <>
              <p className="slip__text">
                Hi Divlynx, I need help with{" "}
                <b key={specific.join() || "service"}>{specific.length ? specific.join(", ") : service.name}</b>.
                {chosen.includes(NOT_SURE) && <> Please <b>help me choose</b>.</>}
                {timing === "Just exploring" && <> I am <b>just exploring</b> for now.</>}
                {timing && timing !== "Just exploring" && <> I would like to start <b key={timing}>{timing.toLowerCase()}</b>.</>}
                {budget && <> My budget is <b key={budget}>{budget.toLowerCase()}</b>.</>}
              </p>

              <fieldset className="slip__via">
                <legend>Reply to me by</legend>
                {[
                  ["email", "Email", FiMail],
                  ["whatsapp", "WhatsApp", FaWhatsapp],
                ].map(([value, label, Icon]) => (
                  <label key={value} className={via === value ? "is-on" : undefined}>
                    <input
                      type="radio"
                      name="via"
                      value={value}
                      checked={via === value}
                      onChange={() => {
                        setVia(value);
                        setContact("");
                        setError("");
                      }}
                    />
                    <Icon aria-hidden /> {label}
                  </label>
                ))}
              </fieldset>

              <input
                key={via}
                className="slip__contact"
                name="contact"
                type={via === "email" ? "email" : "tel"}
                autoComplete={via === "email" ? "email" : "tel"}
                aria-label={via === "email" ? "Your email address" : "Your WhatsApp number with country code"}
                placeholder={via === "email" ? "you@company.com" : "+44 7700 900123"}
                maxLength={160}
                value={contact}
                onChange={(e) => {
                  setContact(e.target.value);
                  if (error) setError("");
                }}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "brief-error" : undefined}
              />
              {error && <p className="slip__error" id="brief-error" role="alert">{error}</p>}

              {noteOpen ? (
                <textarea
                  className="slip__note"
                  name="note"
                  rows={3}
                  maxLength={1000}
                  aria-label="Your name or a note (optional)"
                  placeholder="Your name, a link, anything useful"
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  autoFocus
                />
              ) : (
                <button type="button" className="slip__add" onClick={() => setNoteOpen(true)}>
                  + add your name or a note
                </button>
              )}

              {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
              <div className="brief__trap" aria-hidden="true">
                <input name="company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} tabIndex={-1} autoComplete="off" />
              </div>

              <button type="submit" className="btn btn--primary slip__send" disabled={status === "sending"}>
                {status === "sending" ? "Sending…" : <>Send request <FiArrowUpRight aria-hidden /></>}
              </button>
              <p className="slip__foot">Free, no obligation. We reply within one working day.</p>

              {status === "failed" && (
                <div className="slip__failed" role="alert">
                  <p>{FAILED_NOTE}</p>
                  <SendFallback subject={service.name} body={summary} />
                </div>
              )}
            </>
          )}
        </div>
      </form>
    </section>
  );
}
