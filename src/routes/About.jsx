import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import Scribble from "../components/Scribble";
import { LeafArrow, LeafNum, LeafSection, LeafTick } from "../components/Leaf";
import "../css/about.css";

/* "What we do" follows the tagline: think, build, automate. */
const CAPABILITIES = [
  {
    word: "Think",
    title: "Understand the work first",
    body: "We start with the people doing the job: mapping every step, tool, and exception, and finding where software will genuinely remove friction before anything is built.",
  },
  {
    word: "Build",
    title: "Build the product",
    body: "We take web, mobile, marketplace, and platform ideas from product definition through interface design, engineering, and production release, with the infrastructure, monitoring, and documentation to keep them dependable after launch.",
  },
  {
    word: "Automate",
    title: "Automate the operation",
    body: "We replace repetitive handoffs with AI agents, workflow automation, internal tools, and integrations built around the way your team already works.",
  },
];

const IDEAL_CLIENTS = [
  {
    title: "Operations-heavy businesses",
    body: "Teams in hospitality, real estate, fitness, commerce, and professional services that have outgrown spreadsheets, inboxes, and manual coordination.",
    signal: "The process works, but people are holding it together.",
  },
  {
    title: "Founders building a real product",
    body: "Domain experts with a clear problem, access to users, and the ambition to launch software that becomes part of the business, not a disposable prototype.",
    signal: "The opportunity is clear; the product path needs shaping.",
  },
  {
    title: "Product teams needing senior delivery",
    body: "Companies that need a focused team to own a defined product, automation, integration, or modernization initiative from scope through handover.",
    signal: "The roadmap matters, but internal capacity is constrained.",
  },
];

const PRINCIPLES = [
  {
    title: "One team, end to end",
    body: "The people who understand the problem stay involved through design, engineering, launch, and handover.",
  },
  {
    title: "You own all of it",
    body: "Source code, infrastructure, workflows, prompts, and documentation are handed over without proprietary lock-in.",
  },
  {
    title: "Progress you can click",
    body: "Working demos replace long status decks, so decisions are made against the real product rather than promises.",
  },
  {
    title: "Built beyond launch",
    body: "Reliable architecture, tests, monitoring, and runbooks keep the system maintainable as usage and requirements grow.",
  },
];

export default function About() {
  return (
    <div className="leaf about">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">about divlynx</p>
          <h1 className="display leaf__title">
            Software that makes the business <Scribble variant="underline">work better</Scribble>.
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">
              Divlynx is an Islamabad-based product and automation studio working with teams
              worldwide. We turn operational friction and strong product ideas into software that
              is clear to use, dependable to run, and straightforward to own.
            </p>
          </div>
        </header>

        {/* Founder's note: a taped photo beside the vision */}
        <section className="leaf-section about-founder" aria-labelledby="founder-title">
          <figure className="about-founder__photo">
            <img
              src="/assets/team/color/mustafa-irfan.webp"
              width="420"
              height="520"
              alt="Mustafa Irfan, Founder and CEO of Divlynx"
              loading="eager"
              decoding="async"
            />
          </figure>

          <div className="about-founder__copy">
            <p className="leaf__label">a note from the founder</p>
            <h2 id="founder-title" className="leaf-section__title about-founder__title">
              Business understanding and engineering responsibility, in the same room.
            </h2>
            <blockquote>
              <p>
                “My vision for Divlynx is to help ambitious teams turn the work slowing them down
                into products and systems that move them forward. Good software should remove
                friction, create leverage, and leave the client with something they truly own.”
              </p>
              <footer>
                <cite>Mustafa Irfan</cite>
                <span>Founder &amp; CEO</span>
              </footer>
            </blockquote>
          </div>
        </section>

        <LeafSection
          id="what-we-do"
          label="what we do"
          title="Think. Build. Automate."
          note="One connected delivery path, from understanding the work to running it in production. The same team carries it through every stage.">
          <ol className="leaf-list">
            {CAPABILITIES.map((item, index) => (
              <li key={item.word}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <p className="about-stage">{item.word.toLowerCase()}<span>.</span></p>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection
          id="who-we-work-with"
          label="who we work best with"
          title="The problems we solve best already have an owner."
          note="We work best where the operational pain is real, the people doing the work are available, and a decision-maker can keep the product moving.">
          <ol className="leaf-list">
            {IDEAL_CLIENTS.map((client, index) => (
              <li key={client.title}>
                <LeafNum>{index + 1}</LeafNum>
                <div>
                  <h3>{client.title}</h3>
                  <p>{client.body}</p>
                  <p className="leaf-list__note">
                    <LeafArrow />
                    <span>
                      <span className="sr-only">A good signal: </span>
                      {client.signal}
                    </span>
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection
          id="how-we-deliver"
          label="how we deliver"
          title="Small team. Senior ownership. No disappearing act."
          note="The people shaping the scope also make the product decisions and remain accountable for what reaches production.">
          <ul className="leaf-ticks">
            {PRINCIPLES.map((principle) => (
              <li key={principle.title}>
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
              See how it played out in our case studies <FiArrowUpRight aria-hidden />
            </Link>
          </p>
        </LeafSection>
      </div>
    </div>
  );
}
