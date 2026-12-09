import { useState } from "react";
import { FiArrowUpRight, FiPlus } from "../icons.jsx";
import { FAQS } from "../data/faqs";
import { CALENDLY, EMAIL } from "../site";
import Scribble from "../components/Scribble";
import "../css/leaf.css";
import "../css/faq-page.css";

export default function Faq() {
  const [open, setOpen] = useState(0);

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

          <ul className="leaf-section__content faq__list">
            {FAQS.map((item, index) => {
              const isOpen = open === index;
              const qId = `faq-q-${index}`;
              const aId = `faq-a-${index}`;
              return (
                <li key={item.q} className={`faq__item${isOpen ? " is-open" : ""}`}>
                  <h2 className="faq__heading">
                    <button
                      id={qId}
                      type="button"
                      className="faq__q"
                      aria-expanded={isOpen}
                      aria-controls={aId}
                      onClick={() => setOpen(isOpen ? -1 : index)}>
                      <span className="faq__num" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="faq__q-text">{item.q}</span>
                      <FiPlus className="faq__icon" aria-hidden />
                    </button>
                  </h2>
                  {/* Answers stay in the HTML (for search engines and find-in-page);
                      closed ones are collapsed and hidden from assistive tech. */}
                  <div id={aId} className="faq__a" role="region" aria-labelledby={qId} aria-hidden={!isOpen}>
                    <div className="faq__a-inner">
                      <p>{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>
      </div>
    </div>
  );
}
