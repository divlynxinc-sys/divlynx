/**
 * Building blocks for the long-form "sketchbook leaf" pages (About, Careers,
 * FAQ). Every section shares one rhythm: a handwritten label and a modest
 * heading on the left, plain content on the right, separated by dashed rules.
 * Styles live in css/leaf.css.
 */
import "../css/leaf.css";

/** A number inside a hand-drawn circle that draws itself on scroll. */
export function LeafNum({ children }) {
  return (
    <span className="leaf-num draw" aria-hidden="true">
      {children}
      <svg viewBox="0 0 56 56" focusable="false">
        <path pathLength="1" d="M30 6 C 16 4, 5 13, 6 28 C 7 42, 20 52, 33 50 C 46 48, 54 37, 51 23 C 49 12, 40 5, 26 7" />
      </svg>
    </span>
  );
}

/** A hand-drawn tick mark. */
export function LeafTick() {
  return (
    <svg className="leaf-tick draw" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path pathLength="1" d="M4 13.5 C 6 15, 8 17, 9.6 19 C 12.5 13, 16 8, 20.5 4.5" />
    </svg>
  );
}

/** Small curved arrow used in front of margin notes. */
export function LeafArrow() {
  return (
    <svg className="leaf-arrow draw" viewBox="0 0 28 20" aria-hidden="true" focusable="false">
      <path pathLength="1" d="M3 3 C 3 10, 8 14, 22 14 M17 9 C 19.5 11, 21 12.5, 23 14 C 21 15.5, 19.5 17, 17.5 18.5" />
    </svg>
  );
}

/** One chapter of a leaf page: label + heading on the left, content on the right. */
export function LeafSection({ id, label, title, note, children, aside, className = "" }) {
  const titleId = `${id}-title`;
  return (
    <section id={id} className={`leaf-section ${className}`.trim()} aria-labelledby={titleId}>
      <div className="leaf-section__aside">
        <p className="leaf__label">{label}</p>
        <h2 id={titleId} className="leaf-section__title">{title}</h2>
        {note && <p className="leaf-section__note">{note}</p>}
        {aside}
      </div>
      <div className="leaf-section__content">{children}</div>
    </section>
  );
}
