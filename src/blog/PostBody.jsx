import { Fragment } from "react";
import { useI18n } from "../i18n/index.js";

/** The heading nearest the middle of a post, so an insert never splits a section. */
function middleHeading(blocks) {
  const headings = blocks.flatMap((b, i) => (b.type === "h2" ? [i] : []));
  if (headings.length < 2) return -1;
  const middle = blocks.length / 2;
  return headings.slice(1).reduce((best, i) => (Math.abs(i - middle) < Math.abs(best - middle) ? i : best));
}

/** Renders the structured blocks defined in posts.js, with `insert` placed mid-article. */
export default function PostBody({ blocks, insert }) {
  const { t } = useI18n();
  const insertAt = insert ? middleHeading(blocks) : -1;

  return (
    <div className="prose">
      {blocks.map((block, i) => {
        switch (block.type) {
          case "h2":
            return (
              <Fragment key={i}>
                {i === insertAt && insert}
                <h2 className="prose__h2">{block.text}</h2>
              </Fragment>
            );
          case "h3":
            return (
              <h3 key={i} className="prose__h3">
                {block.text}
              </h3>
            );
          case "ul":
            return (
              <ul key={i} className="prose__list">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="prose__list prose__list--ordered">
                {block.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            );
          case "quote":
            return (
              <blockquote key={i} className="prose__quote">
                {block.text}
              </blockquote>
            );
          case "note":
            return (
              <aside key={i} className="prose__note">
                <span className="prose__note-label" aria-hidden="true">{t.blog.note}</span>
                {block.text}
              </aside>
            );
          case "sources":
            return (
              <section key={i} className="prose__sources" aria-labelledby={`sources-${i}`}>
                <h2 id={`sources-${i}`}>{t.blog.sources}</h2>
                <ul>
                  {block.items.map((source) => (
                    <li key={source.href}>
                      <a href={source.href} target="_blank" rel="noopener noreferrer">
                        {source.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            );
          default:
            return (
              <p key={i} className="prose__p">
                {block.text}
              </p>
            );
        }
      })}
    </div>
  );
}
