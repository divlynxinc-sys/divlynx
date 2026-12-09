import { FiArrowUpRight } from "../icons.jsx";
import { EMAIL } from "../site";
import Scribble from "../components/Scribble";
import { LeafNum, LeafSection, LeafTick } from "../components/Leaf";
import "../css/careers-page.css";

const PATHS = [
  {
    title: "Engineering",
    text: "Frontend, backend, mobile, cloud, automation, AI, and quality engineering.",
  },
  {
    title: "Design & product",
    text: "Product thinking, research, user experience, interface design, and content systems.",
  },
  {
    title: "Growth & operations",
    text: "Client partnerships, sales, marketing, SEO, paid media, and studio operations.",
  },
];

const VALUES = [
  ["Ownership", "You understand the problem and stay involved through delivery."],
  ["Craft", "You care about clarity, reliability, and details customers actually notice."],
  ["Curiosity", "You learn quickly, ask useful questions, and share what you discover."],
  ["AI judgment", "You prompt with clear intent, verify every important output, and use AI where it adds value without outsourcing responsibility."],
  ["Learn by building", "You can adopt a new stack or tool while implementing real work, then document the lessons for the rest of the team."],
  ["Honesty", "You communicate early, give context, and do not hide difficult news."],
];

const PROCESS = [
  ["Introduce yourself", "Send your CV, portfolio, GitHub, or examples of work that show how you think."],
  ["Meet the team", "A focused conversation about your experience, interests, and the kind of work you want to do."],
  ["Practical review", "A role-relevant discussion or compact exercise. No unpaid production work and no trick questions."],
  ["Clear decision", "You receive a direct answer, useful feedback where possible, and next steps in writing."],
];

const subject = encodeURIComponent("Careers at Divlynx");
const body = encodeURIComponent("Hi Divlynx team,\n\nI would like to introduce myself for future opportunities.\n\nRole area:\nPortfolio / LinkedIn / GitHub:\nA short note about me:\n");
const APPLY_HREF = `mailto:${EMAIL}?subject=${subject}&body=${body}`;

export default function CareersPage() {
  return (
    <div className="leaf careers-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">careers at divlynx</p>
          <h1 className="display leaf__title">
            Do work you can <Scribble variant="underline">point to</Scribble>.
          </h1>
          <div className="leaf__intro-foot">
            <div>
              <p className="lede">
                We are building a small, senior team that cares about useful software, direct
                communication, and taking responsibility from first idea through launch.
              </p>
              <div className="leaf__actions">
                <a className="btn btn--primary" href={APPLY_HREF}>
                  Introduce yourself <FiArrowUpRight aria-hidden />
                </a>
                <a className="tlink" href="#hiring">How hiring works</a>
              </div>
            </div>
          </div>
        </header>

        <LeafSection
          id="disciplines"
          label="where you could fit"
          title="Different disciplines. One delivery team."
          note="Everyone works close to the client and the product, whatever their speciality.">
          <ol className="leaf-list">
            {PATHS.map((path, index) => (
              <li key={path.title}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <h3>{path.title}</h3>
                  <p>{path.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection
          id="values"
          className="leaf-section--stacked"
          label="what matters here"
          title="How we show up for the work.">
          <ul className="leaf-ticks leaf-ticks--3">
            {VALUES.map(([title, text]) => (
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

        <LeafSection
          id="hiring"
          label="how hiring works"
          title="A straightforward process, with no theatre."
          note="Four steps, each one with a clear outcome. You will always know where you stand.">
          <ol className="leaf-list leaf-steps">
            {PROCESS.map(([title, text], index) => (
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
          label="open applications"
          title="Do not see a listed role?"
          note="Show us the work you are proud of and where you could add value. We read every introduction."
          aside={
            <div className="leaf__actions">
              <a className="btn btn--primary" href={APPLY_HREF}>
                Introduce yourself <FiArrowUpRight aria-hidden />
              </a>
            </div>
          }>
          <aside className="leaf-note careers-apply__note" aria-label="What to include">
            <span className="leaf-note__pin" aria-hidden="true" />
            <p className="leaf-note__title">what to send</p>
            <ul>
              <li>The kind of role you are looking for</li>
              <li>Your CV or LinkedIn profile</li>
              <li>Portfolio, GitHub, or work you are proud of</li>
              <li>A short note about how you like to work</li>
            </ul>
          </aside>
        </LeafSection>
      </div>
    </div>
  );
}
