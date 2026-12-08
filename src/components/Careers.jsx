import { FiArrowUpRight, FiCodeSimple, FiDesign, FiGrowth } from "../icons.jsx";
import { EMAIL } from "../site";
import "../css/careers.css";
import Scribble from "./Scribble";

const PATHS = [
  {
    icon: FiCodeSimple,
    title: "Engineering",
    text: "Frontend, backend, mobile, cloud, automation, AI, and quality engineering.",
  },
  {
    icon: FiDesign,
    title: "Design & product",
    text: "Product thinking, research, user experience, interface design, and content systems.",
  },
  {
    icon: FiGrowth,
    title: "Growth & operations",
    text: "Client partnerships, sales, marketing, SEO, paid media, and studio operations.",
  },
];

const PROCESS = [
  ["01", "Introduce yourself", "Send your CV, portfolio, GitHub, or examples of work that show how you think."],
  ["02", "Meet the team", "A focused conversation about your experience, interests, and the kind of work you want to do."],
  ["03", "Practical review", "A role-relevant discussion or compact exercise. No unpaid production work and no trick questions."],
  ["04", "Clear decision", "You receive a direct answer, useful feedback where possible, and next steps in writing."],
];

const subject = encodeURIComponent("Careers at Divlynx");
const body = encodeURIComponent("Hi Divlynx team,\n\nI would like to introduce myself for future opportunities.\n\nRole area:\nPortfolio / LinkedIn / GitHub:\nA short note about me:\n");

export default function Careers() {
  return (
    <section id="careers" className="band careers">
      <div className="shell">
        <header className="careers__head">
          <div className="careers__heading">
            <p className="careers__eyebrow">Careers at Divlynx</p>
            <h1 className="display h2">
              Do work you can <Scribble variant="underline">point to</Scribble>.
            </h1>
            <p className="lede">
              We are building a small, senior team that cares about useful software, direct
              communication, and taking responsibility from first idea through launch.
            </p>
          </div>
          <ul className="careers__meta" aria-label="Work location and approach">
            <li>Islamabad</li>
            <li>Flexible hybrid</li>
            <li>Small delivery teams</li>
          </ul>
        </header>

        <section className="careers__areas" aria-labelledby="career-areas-title">
          <div className="careers__section-head">
            <p className="careers__label">Where you could fit</p>
            <h2 id="career-areas-title">Different disciplines. One delivery team.</h2>
          </div>
          <div className="careers__paths">
            {PATHS.map((path, index) => {
              const Icon = path.icon;
              return (
                <article
                  key={path.title}
                  className="career-path reveal"
                  style={{ "--reveal-delay": `${Math.round((index * .08) * 1000)}ms` }}>
                  <span className="career-path__number" aria-hidden="true">0{index + 1}</span>
                  <Icon className="career-path__icon" aria-hidden="true" />
                  <h3>{path.title}</h3>
                  <p>{path.text}</p>
                </article>
              );
            })}
          </div>
        </section>

        <div className="careers__details">
          <div className="careers__values">
            <p className="careers__label">What matters here</p>
            <h2>How we show up for the work.</h2>
            <ul>
              <li><strong>Ownership</strong><span>You understand the problem and stay involved through delivery.</span></li>
              <li><strong>Craft</strong><span>You care about clarity, reliability, and details customers actually notice.</span></li>
              <li><strong>Curiosity</strong><span>You learn quickly, ask useful questions, and share what you discover.</span></li>
              <li><strong>AI judgment</strong><span>You prompt with clear intent, verify every important output, and use AI where it adds value without outsourcing responsibility.</span></li>
              <li><strong>Learn by building</strong><span>You can adopt a new stack or tool while implementing real work, then document the lessons for the rest of the team.</span></li>
              <li><strong>Honesty</strong><span>You communicate early, give context, and do not hide difficult news.</span></li>
            </ul>
          </div>

          <div className="careers__process">
            <p className="careers__label">How hiring works</p>
            <h2>A straightforward process, with no theatre.</h2>
            <ol>
              {PROCESS.map(([number, title, text]) => (
                <li key={number}>
                  <span>{number}</span>
                  <div><strong>{title}</strong><p>{text}</p></div>
                </li>
              ))}
            </ol>

            <aside className="careers__cta">
              <div>
                <p className="careers__cta-kicker">Open applications</p>
                <h3>Do not see a listed role?</h3>
                <p>Show us the work you are proud of and where you could add value.</p>
              </div>
              <a className="btn btn--primary" href={`mailto:${EMAIL}?subject=${subject}&body=${body}`}>
                Introduce yourself <FiArrowUpRight aria-hidden />
              </a>
            </aside>
          </div>
        </div>
      </div>
    </section>
  );
}
