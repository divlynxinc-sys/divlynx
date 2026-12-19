import { FiArrowUpRight } from "../icons.jsx";
import { FAQS } from "../data/faqs";
import { CALENDLY, EMAIL } from "../site";
import FaqList from "../components/FaqList";
import Scribble from "../components/Scribble";
import "../css/leaf.css";
import "../css/faq-page.css";

export default function Faq() {
  return (
    <div className="leaf faq-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">frequently asked</p>
          <h1 className="display leaf__title">
            Clear answers before <Scribble variant="underline">we start</Scribble>.
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">
              Practical details about fit, pricing, ownership, security and delivery. If your
              question is not covered, send it directly and we will answer without a sales script.
            </p>
          </div>
        </header>

        <section className="leaf-section faq" aria-label="Questions and answers">
          <div className="leaf-section__aside faq__aside">
            <p className="leaf__label">still unsure?</p>
            <p className="leaf-section__title faq__aside-title">Ask us directly.</p>
            <p className="leaf-section__note">
              Send it over and a member of the delivery team will reply.
            </p>
            <ul className="faq__contact">
              <li>
                <a className="tlink" href={`mailto:${EMAIL}?subject=${encodeURIComponent("A question for Divlynx")}`}>
                  Email your question <FiArrowUpRight aria-hidden />
                </a>
              </li>
              <li>
                <a className="tlink" href={CALENDLY} target="_blank" rel="noopener noreferrer">
                  Book a 30-minute call <FiArrowUpRight aria-hidden />
                </a>
              </li>
            </ul>
          </div>

          <FaqList items={FAQS} className="leaf-section__content" />
        </section>
      </div>
    </div>
  );
}
