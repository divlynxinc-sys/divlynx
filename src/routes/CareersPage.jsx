import { FiArrowUpRight } from "../icons.jsx";
import { EMAIL } from "../site";
import { LeafNum, LeafSection, LeafTick } from "../components/Leaf";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/careers-page.css";

/* The email is written to us, so it stays in English. */
const subject = encodeURIComponent("Careers at Divlynx");
const body = encodeURIComponent("Hi Divlynx team,\n\nI would like to introduce myself for future opportunities.\n\nRole area:\nPortfolio / LinkedIn / GitHub:\nA short note about me:\n");
const APPLY_HREF = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

export default function CareersPage() {
  const { t } = useI18n();
  const c = t.careers;
  return (
    <div className="leaf careers-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">{c.label}</p>
          <h1 className="display leaf__title">
            <Rich text={c.title} />
          </h1>
          <div className="leaf__intro-foot">
            <div>
              <p className="lede">{c.lede}</p>
              <div className="leaf__actions">
                <a className="btn btn--primary" href={APPLY_HREF}>
                  {c.introduce} <FiArrowUpRight aria-hidden />
                </a>
                <a className="tlink" href="#hiring">{c.how}</a>
              </div>
            </div>
          </div>
        </header>

        <LeafSection id="disciplines" label={c.pathsLabel} title={c.pathsTitle} note={c.pathsNote}>
          <ol className="leaf-list">
            {c.paths.map((path, index) => (
              <li key={index}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection id="values" className="leaf-section--stacked" label={c.valuesLabel} title={c.valuesTitle}>
          <ul className="leaf-ticks leaf-ticks--3">
            {c.values.map(([title, text]) => (
              <li key={title}>
                <LeafTick />
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </LeafSection>

        <LeafSection id="hiring" label={c.hiringLabel} title={c.hiringTitle} note={c.hiringNote}>
          <ol className="leaf-list leaf-steps">
            {c.process.map(([title, text], index) => (
              <li key={title}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection
          id="apply"
          className="careers-apply"
          label={c.applyLabel}
          title={c.applyTitle}
          note={c.applyNote}
          aside={
            <div className="leaf__actions">
              <a className="btn btn--primary" href={APPLY_HREF}>
                {c.introduce} <FiArrowUpRight aria-hidden />
              </a>
            </div>
          }>
          <aside className="leaf-note careers-apply__note" aria-label={c.sendLabel}>
            <span className="leaf-note__pin" aria-hidden="true" />
            <p className="leaf-note__title">{c.sendTitle}</p>
            <ul>
              {c.send.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </aside>
        </LeafSection>
      </div>
    </div>
  );
}
