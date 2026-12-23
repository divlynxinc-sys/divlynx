import { useEffect, useState } from "react";
import { FaWhatsapp, FiArrowUpRight, FiCalendar, FiMail } from "../icons.jsx";
import { trackLead } from "../analytics";
import { EMAIL_RE, whatsappDigits } from "../data/enquiry";
import { cleanInput, sendEnquiry } from "../enquiry";
import { useI18n } from "../i18n/index.js";
import { CALENDLY } from "../site";
import SendFallback from "./SendFallback";
import "../css/enquiry-sheet.css";

const RING = "M158 12 C 118 1, 42 3, 15 24 C -7 43, 22 72, 92 75 C 162 78, 197 58, 193 34 C 189 13, 148 5, 96 9";

/** One answer on the sheet. Choosing it draws a pencil ring around the words. */
function Option({ type, name, value, label, checked, onToggle }) {
  return (
    <label className={`ring${checked ? " is-on" : ""}`}>
      {/* A radio fires no change event when it is already on, so a click clears it. */}
      <input
        type={type}
        name={name}
        value={value}
        checked={checked}
        onChange={() => onToggle(value)}
        onClick={() => type === "radio" && checked && onToggle(value)}
      />
      <span className="ring__text">{label}</span>
      <svg className="ring__mark" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={RING} pathLength="1" />
      </svg>
    </label>
  );
}

/** Text on the slip that the visitor chose, underlined as it is written in. */
export function Written({ children }) {
  return <b key={String(children)}>{children}</b>;
}

/** A sentence from the message files with its {parts} filled in and underlined. */
export function Slip({ text, values }) {
  return text.split(/\{(\w+)\}/).map((part, i) => (i % 2 ? <Written key={i}>{values[part]}</Written> : part));
}

/**
 * An enquiry you answer by circling words, with a paper slip that writes the
 * request as you go. The only thing to type is where we should reply.
 *
 * `questions`: { name, title, hint, options, multi, exclusive }. `exclusive` is
 * the option that contradicts the others in a multi-choice question.
 * `write` turns the answers into the slip's sentence.
 * `preset`: { name, value } circles one answer on arrival.
 * `title` is what we receive, in English; `label` is shown, in the page's
 * language. Options too are sent in English and shown through `display`.
 */
export default function EnquirySheet({ label, title, questions, write, kind, extra, subject, foot, preset, display = (o) => o }) {
  const { t } = useI18n();
  const s = t.sheet;
  const [answers, setAnswers] = useState(() => Object.fromEntries(questions.map((q) => [q.name, q.multi ? [] : ""])));
  const [via, setVia] = useState("email");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [noteOpen, setNoteOpen] = useState(false);
  const [company, setCompany] = useState(""); // honeypot
  const [error, setError] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed

  // Applied after mount so the first render matches the prerendered HTML.
  const presetName = preset?.name;
  const presetValue = preset?.value;
  useEffect(() => {
    if (presetValue) setAnswers((prev) => ({ ...prev, [presetName]: [presetValue] }));
  }, [presetName, presetValue]);

  const toggle = (q, value) =>
    setAnswers((prev) => {
      const now = prev[q.name];
      if (!q.multi) return { ...prev, [q.name]: now === value ? "" : value };
      if (now.includes(value)) return { ...prev, [q.name]: now.filter((v) => v !== value) };
      const next = value === q.exclusive ? [value] : [...now.filter((v) => v !== q.exclusive), value];
      return { ...prev, [q.name]: q.options.filter((o) => next.includes(o)) };
    });

  const problemWith = (value) => {
    if (via === "email") return EMAIL_RE.test(value.trim()) ? "" : s.errEmail;
    return whatsappDigits(value) ? "" : s.errPhone;
  };

  const summary = [
    ...questions.map((q) => answers[q.name].length > 0 && `${q.title} ${[answers[q.name]].flat().join(", ")}`),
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
    const result = await sendEnquiry({ kind, ...extra, ...answers, via, contact: contact.trim(), note: cleanInput(note), company });

    if (result.ok) {
      trackLead("Form sent", subject);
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
        <p className="leaf__label">{label}</p>
        <h2 id="brief-title" className="display brief__title">{title}</h2>
      </header>

      <form className="brief__grid" onSubmit={onSubmit} noValidate>
        <div className="brief__sheet" inert={sent}>
          {questions.map((q, i) => (
            <fieldset key={q.name} className="brief__q">
              <legend>
                <span className="brief__n" aria-hidden="true">{i + 1}.</span> {q.label ?? q.title}
                {q.hint && <span className="brief__hint"> {q.hint}</span>}
              </legend>
              <div className="brief__options">
                {q.options.map((o) => (
                  <Option
                    key={o}
                    type={q.multi ? "checkbox" : "radio"}
                    name={q.name}
                    value={o}
                    label={display(o)}
                    checked={q.multi ? answers[q.name].includes(o) : answers[q.name] === o}
                    onToggle={(value) => toggle(q, value)}
                  />
                ))}
              </div>
            </fieldset>
          ))}
        </div>

        <div className="slip">
          <span className="slip__pin" aria-hidden="true" />

          {sent ? (
            <div className="slip__done" role="status">
              <p className="slip__stamp">{s.sent}</p>
              <p>
                {via === "email" ? s.sentEmail : s.sentWhatsapp}
              </p>
              <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                <FiCalendar aria-hidden /> {s.bookNow}
              </a>
            </div>
          ) : (
            <>
              <p className="slip__text">{write(answers)}</p>

              <fieldset className="slip__via">
                <legend>{s.replyBy}</legend>
                {[
                  ["email", s.email, FiMail],
                  ["whatsapp", s.whatsapp, FaWhatsapp],
                ].map(([value, name, Icon]) => (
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
                    <Icon aria-hidden /> {name}
                  </label>
                ))}
              </fieldset>

              <input
                key={via}
                className="slip__contact"
                name="contact"
                type={via === "email" ? "email" : "tel"}
                autoComplete={via === "email" ? "email" : "tel"}
                aria-label={via === "email" ? s.emailLabel : s.whatsappLabel}
                placeholder={via === "email" ? s.emailPlaceholder : "+44 7700 900123"}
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
                  aria-label={s.noteLabel}
                  placeholder={s.notePlaceholder}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  autoFocus
                />
              ) : (
                <button type="button" className="slip__add" onClick={() => setNoteOpen(true)}>
                  {s.addNote}
                </button>
              )}

              {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
              <div className="brief__trap" aria-hidden="true">
                <input name="company" type="text" value={company} onChange={(e) => setCompany(e.target.value)} tabIndex={-1} autoComplete="off" />
              </div>

              <button type="submit" className="btn btn--primary slip__send" disabled={status === "sending"}>
                {status === "sending" ? s.sending : <>{s.send} <FiArrowUpRight aria-hidden /></>}
              </button>
              <p className="slip__foot">{foot}</p>

              {status === "failed" && (
                <div className="slip__failed" role="alert">
                  <p>{s.failed}</p>
                  <SendFallback subject={subject} body={summary} />
                </div>
              )}
            </>
          )}
        </div>
      </form>
    </section>
  );
}
