import { FaWhatsapp, FiMail } from "../icons.jsx";
import { composeUrl, whatsappUrl } from "../site";
import "../css/send-fallback.css";

/**
 * Other ways to send a message the form could not deliver. These are links
 * rather than an automatic window.open, which browsers block once the click
 * that started the request has gone stale.
 */
export default function SendFallback({ subject, body }) {
  return (
    <div className="form__fallback" data-placement="form fallback">
      <a
        className="btn btn--ghost"
        href={whatsappUrl(`Hi Divlynx, I need help with: ${subject}\n\n${body}`)}
        target="_blank"
        rel="noopener noreferrer">
        <FaWhatsapp aria-hidden /> Send on WhatsApp
      </a>
      <a
        className="btn btn--ghost"
        href={composeUrl(subject, body)}
        target="_blank"
        rel="noopener noreferrer"
        data-lead="Email click">
        <FiMail aria-hidden /> Send by email
      </a>
    </div>
  );
}
