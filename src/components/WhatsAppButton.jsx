import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "../icons.jsx";
import { findPost } from "../blog/posts";
import { findService } from "../data/services";
import { whatsappUrl } from "../site";
import "../css/whatsapp-button.css";

/** Opening message, so a chat tells us which page the visitor came from. */
function messageFor(pathname) {
  const [section, slug] = pathname.split("/").filter(Boolean);

  const service = section === "services" && slug && findService(slug);
  if (service) return `Hi Divlynx, I'm interested in ${service.name}. Can we talk about a project?`;

  const post = section === "blog" && slug && findPost(slug);
  if (post) return `Hi Divlynx, I just read "${post.title}" and would like to discuss a project.`;

  if (section === "case-studies") return "Hi Divlynx, I saw your case studies and would like to discuss a project.";
  if (section === "careers") return "Hi Divlynx, I have a question about careers.";
  return undefined;
}

export default function WhatsAppButton() {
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
      aria-label="Chat with us on WhatsApp"
      data-placement="floating button">
      <FaWhatsapp aria-hidden />
      <span className="wa-float__label">Chat with us</span>
    </a>
  );
}
