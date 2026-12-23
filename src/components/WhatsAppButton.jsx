import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { findPost } from "../blog/posts";
import { findService } from "../data/services";
import { whatsappUrl } from "../site";
import { useI18n } from "../i18n/index.js";
import "../css/whatsapp-button.css";

/** A marker loop that runs past its own start, like the circled words elsewhere. */
const LOOP =
  "M72 13C40 1 8 18 5 48C2 78 26 97 52 96C80 95 98 74 97 47C96 18 70 -6 36 0C22 3 10 11 3 24";

/** Opening message, so a chat tells us which page the visitor came from. */
function messageFor(pathname) {
  const [section, slug] = pathname.split("/").filter(Boolean);

  const service = section === "services" && slug && findService(slug);
  if (service) return `Hi Divlynx, I'm interested in ${service.name}. Can we talk about a project?`;

  const post = section === "blog" && slug && findPost(slug);
  if (post) return `Hi Divlynx, I just read "${post.title}" and would like to discuss a project.`;

  if (section === "case-studies") return "Hi Divlynx, I saw your case studies and would like to discuss a project.";
  if (section === "free-automation-audit") return "Hi Divlynx, I would like a free automation audit.";
  if (section === "careers") return "Hi Divlynx, I have a question about careers.";
  return undefined;
}

export default function WhatsAppButton() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const [atContact, setAtContact] = useState(false);

  // Both enquiry forms offer WhatsApp themselves, and on phones the button
  // would sit on top of them.
  useEffect(() => {
    const contact = document.querySelector("#contact, #brief");
    if (!contact) return;
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    observer.observe(contact);
    return () => {
      observer.disconnect();
      setAtContact(false);
    };
  }, [pathname]);

  return (
    <a
      className={`wa-float${atContact ? " is-hidden" : ""}`}
      href={whatsappUrl(messageFor(pathname))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.whatsapp.aria}
      data-placement="floating button">
      <svg className="wa-float__loop" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" focusable="false">
        <path d={LOOP} />
      </svg>
      <svg className="wa-float__icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false">
        <path d="M4.2 28.2C5 25.8 5.4 24.2 6 22.2C2.6 16.4 4.4 8.8 10.4 5.4C16.6 2 24.4 4.2 27.4 10.2C30.4 16.4 27.8 23.6 21.8 26.4C18 28.2 14 27.8 10.6 26.2C8.4 26.8 6.6 27.4 4.2 28.2Z" />
        <path className="wa-float__phone" d="M11.6 9.6C12.4 9 13.2 9.2 13.6 10L14.6 12.2C14.9 12.9 14.7 13.4 14.2 14L13.5 14.8C14.4 16.6 15.8 17.9 17.7 18.7L18.6 17.7C19.1 17.1 19.6 17 20.3 17.3L22.4 18.4C23.1 18.8 23.3 19.4 23 20.2C22.4 22 20.6 22.8 18.8 22.4C14.4 21.4 11 18 9.9 13.8C9.5 12.2 10.2 10.5 11.6 9.6Z" />
      </svg>
      <span className="wa-float__label">{t.whatsapp.label}</span>
    </a>
  );
}
