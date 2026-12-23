import { Fragment } from "react";
import { EMAIL } from "../site";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/privacy.css";

/** A section's text, with {email} turned into a mail link. */
function Body({ text }) {
  return text.split("{email}").map((part, i) => (
    <Fragment key={i}>
      {i > 0 && <a href={`mailto:${EMAIL}`}>{EMAIL}</a>}
      {part}
    </Fragment>
  ));
}

export default function Privacy() {
  const { t } = useI18n();
  const p = t.privacy;
  return (
    <article className="privacy shell">
      <header className="privacy__header">
        <h1 className="display">
          <Rich text={p.title} variant="circle" />
        </h1>
        <p className="privacy__date">{p.date}</p>

        {/* The short version, as a note stuck beside the title. Every line restates the sections below. */}
        <aside className="privacy__note" aria-label={p.summary}>
          <span className="privacy__pin" aria-hidden="true" />
          <p className="privacy__note-title">{p.shortTitle}</p>
          <ul>
            {p.short.map((line) => <li key={line}>{line}</li>)}
          </ul>
        </aside>
      </header>

      <div className="privacy__layout">
        <nav className="privacy__index" aria-label={p.index}>
          <p className="privacy__index-title">{p.indexTitle}</p>
          <ol>
            {p.sections.map((s, i) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span>{i + 1}.</span> {s.title}
                </a>
              </li>
            ))}
          </ol>
        </nav>

        <div className="privacy__body">
          {p.sections.map((s, i) => (
            <section key={s.id} id={s.id} className="privacy__entry reveal">
              <span className="privacy__num" aria-hidden="true">
                {i + 1}
                <svg viewBox="0 0 56 56" focusable="false">
                  <path d="M30 6 C 16 4, 5 13, 6 28 C 7 42, 20 52, 33 50 C 46 48, 54 37, 51 23 C 49 12, 40 5, 26 7" />
                </svg>
              </span>
              <div>
                <h2>{s.title}</h2>
                <p><Body text={s.body} /></p>
              </div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
