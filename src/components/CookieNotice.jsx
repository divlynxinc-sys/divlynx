import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPrivacyChoice, setPrivacyChoice } from "../analytics";
import { useI18n } from "../i18n/index.js";
import "../css/cookie-notice.css";

export default function CookieNotice() {
  const { t } = useI18n();
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(!getPrivacyChoice());
  }, []);

  const remember = (choice) => {
    setPrivacyChoice(choice);
    setVisible(false);
  };

  if (!visible) return null;
  return (
    <aside className="cookie-notice" aria-label={t.cookie.label} role="dialog" aria-live="polite">
      <span className="cookie-notice__pin" aria-hidden="true" />
      <div>
        <p className="cookie-notice__title">{t.cookie.title}</p>
        <p className="cookie-notice__full">{t.cookie.full} <Link to="/privacy">{t.cookie.link}</Link></p>
        <p className="cookie-notice__short">{t.cookie.short} <Link to="/privacy">{t.cookie.details}</Link></p>
      </div>
      <div className="cookie-notice__actions">
        <button type="button" className="btn btn--ghost" onClick={() => remember("necessary")}>{t.cookie.necessary}</button>
        <button type="button" className="btn btn--primary" onClick={() => remember("accepted")}>{t.cookie.accept}</button>
      </div>
    </aside>
  );
}
