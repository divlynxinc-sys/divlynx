import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getPrivacyChoice, setPrivacyChoice } from "../analytics";
import "../css/cookie-notice.css";

export default function CookieNotice() {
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
    <aside className="cookie-notice" aria-label="Privacy preferences" role="dialog" aria-live="polite">
      <span className="cookie-notice__pin" aria-hidden="true" />
      <div>
        <p className="cookie-notice__title">your privacy, plainly stated</p>
        <p className="cookie-notice__full">We count visits and contact clicks without cookies, to see which pages are useful. Choose "Only necessary" to switch that off. We never use advertising cookies. <Link to="/privacy">Privacy & cookie notice</Link></p>
        <p className="cookie-notice__short">We count visits without cookies. <Link to="/privacy">Details</Link></p>
      </div>
      <div className="cookie-notice__actions">
        <button type="button" className="btn btn--ghost" onClick={() => remember("necessary")}>Only necessary</button>
        <button type="button" className="btn btn--primary" onClick={() => remember("accepted")}>Accept</button>
      </div>
    </aside>
  );
}
