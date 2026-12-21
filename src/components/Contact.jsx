import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCalendar, FiCheck, FiLinkedin, FiInstagram, FiMail, FaWhatsapp } from "../icons.jsx";
import { CALENDLY, EMAIL, PHONE, SOCIAL, whatsappUrl } from "../site";
import { trackLead } from "../analytics";
import { EMAIL_RE, TOPICS } from "../data/enquiry";
import { FAILED_NOTE, cleanInput as clean, sendEnquiry } from "../enquiry";
import SendFallback from "./SendFallback";
import Scribble from "./Scribble";
import "../css/contact.css";


// `company` is the honeypot, hidden from people, irresistible to bots.
const EMPTY = { name: "", email: "", topic: TOPICS[0].label, message: "", company: "" };

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  // `fallback` offers other ways to send the message when the form cannot.
  const [status, setStatus] = useState({ sending: false, note: null, tone: null, fallback: false });

  const validate = (field, value) => {
    const v = clean(value);
    if (field === "name") return v.length < 2 ? "Enter your name." : "";
    if (field === "email") return EMAIL_RE.test(v) ? "" : "Enter an email we can reply to.";
    if (field === "message")
      return v.length < 10 ? "Tell us a little more, 10 characters minimum." : "";
    return "";
  };

  const allErrors = (data) => ({
    name: validate("name", data.name),
    email: validate("email", data.email),
    message: validate("message", data.message),
  });

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (touched[name]) setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const onBlur = (e) => {
    const { name, value } = e.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    setErrors((prev) => ({ ...prev, [name]: validate(name, value) }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const next = allErrors(form);
    setErrors(next);
    setTouched({ name: true, email: true, message: true });
    const firstInvalid = Object.keys(next).find((name) => next[name]);
    if (firstInvalid) {
      const formElement = e.currentTarget;
      window.requestAnimationFrame(() => formElement.elements.namedItem(firstInvalid)?.focus());
      return;
    }

    setStatus({ sending: true, note: null, tone: null, fallback: false });

    const result = await sendEnquiry({
      name: clean(form.name),
      email: clean(form.email),
      topic: form.topic,
      message: clean(form.message),
      company: form.company,
    });

    if (result.ok) {
      trackLead("Form sent", form.topic);
      setForm(EMPTY);
      setErrors({});
      setTouched({});
      setStatus({
        sending: false,
        tone: "ok",
        note: "Message sent. Check your inbox for a confirmation. We reply within one working day.",
        fallback: false,
      });
    } else if (result.fix) {
      setStatus({ sending: false, tone: "bad", note: result.fix, fallback: false });
    } else {
      // The typed message stays in the form and is offered through other channels.
      trackLead("Form failed", result.reason);
      setStatus({ sending: false, tone: "bad", note: FAILED_NOTE, fallback: true });
    }
  };

  const fallbackBody = `${clean(form.message)}\n\nName: ${clean(form.name)}\nEmail: ${clean(form.email)}`;

  const field = (name) => (errors[name] && touched[name] ? "field is-invalid" : "field");

  return (
    <section id="contact" className="band band--amber contact">
      <div className="shell contact__grid">
        <div className="contact__pitch">
          <h2 className="display contact__title reveal">Tell us what keeps <Scribble variant="circle">breaking</Scribble>.</h2>
          <p className="lede contact__lede reveal" style={{ "--reveal-delay": "80ms" }}>
            Send the messy version. A rough description of the problem is more useful to us than a
            polished brief, and the first call costs nothing.
          </p>

          <ul className="contact__channels reveal" style={{ "--reveal-delay": "140ms" }}>
            <li>
              <a className="channel" href={`mailto:${EMAIL}`}>
                <FiMail className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">Email</span>
                  <span className="channel__value">{EMAIL}</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </a>
            </li>
            <li>
              <a className="channel" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">WhatsApp</span>
                  <span className="channel__value">{PHONE}</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </a>
            </li>
            <li>
              <a className="channel" href={CALENDLY} target="_blank" rel="noopener noreferrer">
                <FiCalendar className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">Book a call</span>
                  <span className="channel__value">30 minutes, no pitch deck</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </a>
            </li>
            <li>
              <Link className="channel" to="/free-automation-audit">
                <FiCheck className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">Free automation audit</span>
                  <span className="channel__value">A written plan, no call needed</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </Link>
            </li>
          </ul>

          <div className="contact__social">
            <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Divlynx on LinkedIn">
              <FiLinkedin aria-hidden />
            </a>
            <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Divlynx on Instagram">
              <FiInstagram aria-hidden />
            </a>
          </div>
        </div>

        <form className="contact__form reveal" style={{ "--reveal-delay": "120ms" }} onSubmit={handleSubmit} noValidate>
          <p className="form__hint" aria-hidden="true">a few lines is plenty</p>
          <div className="form__row">
            <label className={field("name")}>
              <span className="field__label">Name</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="Alex Carter"
                autoComplete="name"
                maxLength={60}
                aria-invalid={Boolean(errors.name && touched.name)}
                aria-describedby={errors.name && touched.name ? "name-error" : undefined}
              />
              {errors.name && touched.name && <span className="field__error" id="name-error">{errors.name}</span>}
            </label>

            <label className={field("email")}>
              <span className="field__label">Email</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                onBlur={onBlur}
                placeholder="alex@company.com"
                autoComplete="email"
                aria-invalid={Boolean(errors.email && touched.email)}
                aria-describedby={errors.email && touched.email ? "email-error" : undefined}
              />
              {errors.email && touched.email && <span className="field__error" id="email-error">{errors.email}</span>}
            </label>
          </div>

          {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="company">Company (leave blank)</label>
            <input
              id="company"
              name="company"
              type="text"
              value={form.company}
              onChange={onChange}
              tabIndex={-1}
              autoComplete="off"
            />
          </div>

          <fieldset className="field field--topics">
            <legend className="field__label">What do you need?</legend>
            <div className="topics">
              {TOPICS.map(({ label: t }) => (
                <label key={t} className={`topic${form.topic === t ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="topic"
                    value={t}
                    checked={form.topic === t}
                    onChange={onChange}
                  />
                  <span className="topic__box" aria-hidden="true">
                    <svg viewBox="0 0 24 24" focusable="false">
                      <path className="topic__square" d="M4 5 C 9 3.5, 15 4, 20 4.5 C 20.5 10, 20 15, 19.5 20 C 14 20.5, 9 20.2, 4.5 19.5 C 3.8 14, 4 9, 4.4 4.2" />
                      <path className="topic__tick" pathLength="1" d="M6.5 12.5 C 8 14, 9.5 15.5, 10.5 17 C 13 11, 16.5 6.5, 22 2.5" />
                    </svg>
                  </span>
                  <span className="topic__text">{t}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className={field("message")}>
            <span className="field__label">The problem</span>
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={onChange}
              onBlur={onBlur}
              placeholder="What is happening today, who it affects, and what you wish happened instead."
              maxLength={2000}
              aria-invalid={Boolean(errors.message && touched.message)}
              aria-describedby={errors.message && touched.message ? "message-error" : undefined}
            />
            {errors.message && touched.message && (
              <span className="field__error" id="message-error">{errors.message}</span>
            )}
          </label>

          <div className="form__actions">
            <button type="submit" className="btn btn--primary form__submit" disabled={status.sending}>
              {status.sending ? (
                <>
                  <span className="form__spinner" aria-hidden /> Sending…
                </>
              ) : (
                <>
                  Send message <FiArrowUpRight aria-hidden />
                </>
              )}
            </button>
            <p className="form__foot">We reply within one working day.</p>
          </div>

          {status.note && (
            <div className={`form__note is-${status.tone}`} role="status">
              <p>{status.note}</p>
              {status.fallback && <SendFallback subject={form.topic} body={fallbackBody} />}
            </div>
          )}
        </form>
      </div>
    </section>
  );
}
