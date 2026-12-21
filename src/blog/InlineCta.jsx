import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import { servicePath } from "../data/services";

/** A question for readers of posts tied to each service. */
const PROMPTS = {
  "ai-automation-services": "Which of these would help your team most?",
  "ai-voice-agents": "What should happen when your phone rings?",
  "n8n-workflow-automation": "What do you need help with in your workflows?",
  "custom-software-development": "What are you trying to build?",
  "pos-system-development": "What should your POS do better?",
  "web-development-services": "What does your website need next?",
  "cloud-devops-services": "What would you like off your plate?",
  "mobile-app-development": "What does your app need?",
  "seo-services": "What would help you get found?",
  "digital-advertising": "Where do you want to start with ads?",
};

/**
 * Mid-article call to action. Each answer opens the service page form with
 * that answer already circled.
 */
export default function InlineCta({ service }) {
  return (
    <aside className="inline-cta" aria-label={`Get help with ${service.name}`}>
      <p className="inline-cta__label">quick question</p>
      <p className="inline-cta__title">{PROMPTS[service.slug] ?? "What do you need help with?"}</p>
      <ul>
        {service.includes.slice(0, 4).map(({ title }) => (
          <li key={title}>
            <Link to={`${servicePath(service)}#brief`} state={{ need: title }}>
              {title} <FiArrowUpRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <p className="inline-cta__foot">
        Pick one. It takes a few taps, and we reply within one working day.
        {service.group === "Automate" && (
          <> Not sure? <Link to="/free-automation-audit">Get a free written audit</Link>.</>
        )}
      </p>
    </aside>
  );
}
