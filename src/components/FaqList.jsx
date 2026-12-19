import { useState } from "react";
import { FiPlus } from "../icons.jsx";
import "../css/faq-page.css";

/** Pencil-ruled accordion shared by the FAQ page and the service pages. */
export default function FaqList({ items, headingLevel = 2, className = "" }) {
  const [open, setOpen] = useState(0);
  const Heading = `h${headingLevel}`;

  return (
    <ul className={`${className} faq__list`.trim()}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const qId = `faq-q-${index}`;
        const aId = `faq-a-${index}`;
        return (
          <li key={item.q} className={`faq__item${isOpen ? " is-open" : ""}`}>
            <Heading className="faq__heading">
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
            </Heading>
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
  );
}
