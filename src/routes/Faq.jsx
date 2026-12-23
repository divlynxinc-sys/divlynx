import { FiArrowUpRight } from "../icons.jsx";
import { FAQS } from "../data/faqs";
import { CALENDLY, EMAIL } from "../site";
import FaqList from "../components/FaqList";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/leaf.css";
import "../css/faq-page.css";

export default function Faq() {
  const { t } = useI18n();
  const f = t.faqPage;
  // A language's own questions and answers (faqs), else the English ones.
  const items = t.faqs ?? FAQS;
  return (
    <div className="leaf faq-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">{f.label}</p>
          <h1 className="display leaf__title">
            <Rich text={f.title} />
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">{f.lede}</p>
          </div>
        </header>

        <section className="leaf-section faq" aria-label={f.region}>
          <div className="leaf-section__aside faq__aside">
            <p className="leaf__label">{f.asideLabel}</p>
            <p className="leaf-section__title faq__aside-title">{f.asideTitle}</p>
            <p className="leaf-section__note">{f.asideNote}</p>
            <ul className="faq__contact">
              <li>
                <a className="tlink" href={`mailto:${EMAIL}?subject=${encodeURIComponent("A question for Divlynx")}`}>
                  {f.email} <FiArrowUpRight aria-hidden />
                </a>
              </li>
              <li>
                <a className="tlink" href={CALENDLY} target="_blank" rel="noopener noreferrer">
                  {f.call} <FiArrowUpRight aria-hidden />
                </a>
              </li>
            </ul>
          </div>

          <FaqList items={items} className="leaf-section__content" />
        </section>
      </div>
    </div>
  );
}
