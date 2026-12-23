import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import { findService, servicePath } from "../data/services";
import { fill, useI18n } from "../i18n/index.js";

/** A question for readers of posts tied to each service (translated as services[slug].prompt). */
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
 * that answer already circled. `service` is translated; the answer passed on
 * is the English one, which is what the form sends.
 */
export default function InlineCta({ service }) {
  const { t } = useI18n();
  const b = t.blog;
  const english = findService(service.slug)?.includes ?? [];
  return (
    <aside className="inline-cta" aria-label={fill(b.help, { name: service.name })}>
      <p className="inline-cta__label">{b.quick}</p>
      <p className="inline-cta__title">{service.prompt ?? PROMPTS[service.slug] ?? b.helpDefault}</p>
      <ul>
        {service.includes.slice(0, 4).map(({ title }, i) => (
          <li key={title}>
            <Link to={`${servicePath(service)}#brief`} state={{ need: english[i]?.title ?? title }}>
              {title} <FiArrowUpRight aria-hidden />
            </Link>
          </li>
        ))}
      </ul>
      <p className="inline-cta__foot">
        {b.pick}
        {service.group === "Automate" && (
          <>{b.notSure}<Link to="/free-automation-audit">{b.auditLink}</Link>.</>
        )}
      </p>
    </aside>
  );
}
