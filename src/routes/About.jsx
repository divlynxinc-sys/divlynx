import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import { LeafArrow, LeafNum, LeafSection, LeafTick } from "../components/Leaf";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/about.css";

/* The text is in the message files (about). "What we do" follows the
   tagline: think, build, automate. */
export default function About() {
  const { t } = useI18n();
  const a = t.about;
  return (
    <div className="leaf about">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">{a.label}</p>
          <h1 className="display leaf__title">
            <Rich text={a.title} />
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">{a.lede}</p>
          </div>
        </header>

        {/* Founder's note: a taped photo beside the vision */}
        <section className="leaf-section about-founder" aria-labelledby="founder-title">
          <figure className="about-founder__photo">
            <img
              src="/assets/team/color/mustafa-irfan.webp"
              width="420"
              height="520"
              alt={a.founderAlt}
              loading="eager"
              decoding="async"
            />
          </figure>

          <div className="about-founder__copy">
            <p className="leaf__label">{a.founderLabel}</p>
            <h2 id="founder-title" className="leaf-section__title about-founder__title">
              {a.founderTitle}
            </h2>
            <blockquote>
              <p>“{a.founderQuote}”</p>
              <footer>
                <cite>Mustafa Irfan</cite>
                <span>{a.founderRole}</span>
              </footer>
            </blockquote>
          </div>
        </section>

        <LeafSection id="what-we-do" label={a.whatLabel} title={a.whatTitle} note={a.whatNote}>
          <ol className="leaf-list">
            {a.capabilities.map((item, index) => (
              <li key={index}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <p className="about-stage">{item.word}<span>.</span></p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection id="who-we-work-with" label={a.whoLabel} title={a.whoTitle} note={a.whoNote}>
          <ol className="leaf-list">
            {a.clients.map((client, index) => (
              <li key={index}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <h3>{client.title}</h3>
                  <p>{client.body}</p>
                  <p className="leaf-list__note">
                    <LeafArrow />
                    <span>
                      <span className="sr-only">{a.signal}</span>
                      {client.signal}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection id="how-we-deliver" label={a.howLabel} title={a.howTitle} note={a.howNote}>
          <ul className="leaf-ticks">
            {a.principles.map((principle, index) => (
              <li key={index}>
                <LeafTick />
                <div>
                  <h3>{principle.title}</h3>
                  <p>{principle.body}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="leaf-link">
            <Link to="/case-studies" className="tlink">
              {a.cases} <FiArrowUpRight aria-hidden />
            </Link>
          </p>
        </LeafSection>
      </div>
    </div>
  );
}
