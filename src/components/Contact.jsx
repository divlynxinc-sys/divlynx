import { useState } from "react";
import { Link } from "react-router-dom";
import { FiArrowUpRight, FiCalendar, FiCheck, FiMail, FaWhatsapp } from "../icons.jsx";
import { CALENDLY, EMAIL, PHONE, whatsappUrl } from "../site";
import { trackLead } from "../analytics";
import { EMAIL_RE, TOPICS } from "../data/enquiry";
import { cleanInput as clean, sendEnquiry } from "../enquiry";
import SendFallback from "./SendFallback";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/contact.css";


// `company` is the honeypot, hidden from people, irresistible to bots.
const EMPTY = { name: "", email: "", topic: TOPICS[0].label, message: "", company: "" };

export default function Contact() {
  const { t } = useI18n();
  const c = t.contact;
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  // `fallback` offers other ways to send the message when the form cannot.
  const [status, setStatus] = useState({ sending: false, note: null, tone: null, fallback: false });

  const validate = (field, value) => {
    const v = clean(value);
    if (field === "name") return v.length < 2 ? c.errName : "";
    if (field === "email") return EMAIL_RE.test(v) ? "" : c.errEmail;
    if (field === "message")
      return v.length < 10 ? c.errMessage : "";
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
        note: c.sent,
        fallback: false,
      });
    } else if (result.fix) {
      setStatus({ sending: false, tone: "bad", note: result.fix, fallback: false });
    } else {
      // The typed message stays in the form and is offered through other channels.
      trackLead("Form failed", result.reason);
      setStatus({ sending: false, tone: "bad", note: t.sheet.failed, fallback: true });
    }
  };

  const fallbackBody = `${clean(form.message)}\n\nName: ${clean(form.name)}\nEmail: ${clean(form.email)}`;

  const field = (name) => (errors[name] && touched[name] ? "field is-invalid" : "field");

  return (
    <section id="contact" className="band band--amber contact">
      <div className="shell contact__grid">
        <div className="contact__pitch">
          <h2 className="display contact__title reveal"><Rich text={c.title} variant="circle" /></h2>
          <p className="lede contact__lede reveal" style={{ "--reveal-delay": "80ms" }}>
            {c.lede}
          </p>

          <ul className="contact__channels reveal" style={{ "--reveal-delay": "140ms" }}>
            <li>
              <a className="channel" href={`mailto:${EMAIL}`}>
                <FiMail className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">{c.email}</span>
                  <span className="channel__value">{EMAIL}</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </a>
            </li>
            <li>
              <a className="channel" href={whatsappUrl()} target="_blank" rel="noopener noreferrer">
                <FaWhatsapp className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">{c.whatsapp}</span>
                  <span className="channel__value">{PHONE}</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </a>
            </li>
            <li>
              <a className="channel" href={CALENDLY} target="_blank" rel="noopener noreferrer">
                <FiCalendar className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">{c.call}</span>
                  <span className="channel__value">{c.callNote}</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </a>
            </li>
            <li>
              <Link className="channel" to="/free-automation-audit">
                <FiCheck className="channel__icon" aria-hidden />
                <span className="channel__text">
                  <span className="channel__label">{c.audit}</span>
                  <span className="channel__value">{c.auditNote}</span>
                </span>
                <FiArrowUpRight className="channel__go" aria-hidden />
              </Link>
            </li>
          </ul>

        </div>

        <form className="contact__form reveal" style={{ "--reveal-delay": "120ms" }} onSubmit={handleSubmit} noValidate>
          <p className="form__hint" aria-hidden="true">{c.hint}</p>
          <div className="form__row">
            <label className={field("name")}>
              <span className="field__label">{c.name}</span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={c.namePlaceholder}
                autoComplete="name"
                maxLength={60}
                aria-invalid={Boolean(errors.name && touched.name)}
                aria-describedby={errors.name && touched.name ? "name-error" : undefined}
              />
              {errors.name && touched.name && <span className="field__error" id="name-error">{errors.name}</span>}
            </label>

            <label className={field("email")}>
              <span className="field__label">{c.email}</span>
              <input
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                onBlur={onBlur}
                placeholder={c.emailPlaceholder}
                autoComplete="email"
                aria-invalid={Boolean(errors.email && touched.email)}
                aria-describedby={errors.email && touched.email ? "email-error" : undefined}
              />
              {errors.email && touched.email && <span className="field__error" id="email-error">{errors.email}</span>}
            </label>
          </div>

          {/* Honeypot: off-screen and skipped by keyboard and screen readers. */}
          <div className="honeypot" aria-hidden="true">
            <label htmlFor="company">{c.honeypot}</label>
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
            <legend className="field__label">{c.need}</legend>
            <div className="topics">
              {TOPICS.map(({ label }) => (
                <label key={label} className={`topic${form.topic === label ? " is-on" : ""}`}>
                  <input
                    type="radio"
                    name="topic"
                    value={label}
                    checked={form.topic === label}
                    onChange={onChange}
                  />
                  <span className="topic__text">{t.topics[label] ?? label}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <label className={field("message")}>
            <span className="field__label">{c.problem}</span>
            <textarea
              name="message"
              rows={5}
              value={form.message}
              onChange={onChange}
              onBlur={onBlur}
              placeholder={c.problemPlaceholder}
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
                  <span className="form__spinner" aria-hidden /> {c.sending}
                </>
              ) : (
                <>
                  {c.send} <FiArrowUpRight aria-hidden />
                </>
              )}
            </button>
            <p className="form__foot">{c.reply}</p>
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
