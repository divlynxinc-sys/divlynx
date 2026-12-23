import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { FiChevronDown } from "../icons.jsx";
import { useI18n } from "../i18n/index.js";
import { LOCALES, findLocale, localePath } from "../i18n/locales";
import "../css/lang-switch.css";

const Flag = ({ code }) => <img className="lang__flag" src={`/assets/flags/${code}.svg`} alt="" width="20" height="14" />;

/**
 * Language picker. Each option is an ordinary link to the same page in that
 * language, so it works without JavaScript and search engines can follow it.
 */
export default function LangSwitch({ className = "" }) {
  const { locale, t } = useI18n();
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = findLocale(locale);

  useEffect(() => {
    if (!open) return undefined;
    const close = (e) => {
      if (e.type === "keydown" ? e.key === "Escape" : !ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  return (
    <div ref={ref} className={`lang${open ? " is-open" : ""} ${className}`.trim()}>
      <button
        type="button"
        className="lang__btn"
        aria-expanded={open}
        aria-haspopup="true"
        aria-label={`${t.lang.label}: ${current.name}`}
        onClick={() => setOpen((v) => !v)}>
        <Flag code={current.flag} />
        <span className="lang__code">{current.code.toUpperCase()}</span>
        <FiChevronDown className="lang__chevron" aria-hidden />
      </button>

      {open && (
        <ul className="lang__menu" aria-label={t.lang.choose}>
          {LOCALES.map((l) => (
            <li key={l.code}>
              <a
                href={`${localePath(l.code, pathname)}${hash}`}
                hrefLang={l.code}
                lang={l.code}
                className={l.code === locale ? "is-current" : undefined}
                aria-current={l.code === locale ? "true" : undefined}>
                <Flag code={l.flag} />
                <span>{l.name}</span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
