import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import "../css/studio.css";
import Scribble from "./Scribble";

const CAPABILITIES = [
  {
    number: "01",
    title: "Automate the operation",
    body: "We replace repetitive handoffs with AI agents, workflow automation, internal tools, and integrations built around the way your team already works.",
  },
  {
    number: "02",
    title: "Build the product",
    body: "We take web, mobile, marketplace, and platform ideas from product definition through interface design, engineering, and production release.",
  },
  {
    number: "03",
    title: "Make it dependable",
    body: "We connect infrastructure, data, devices, monitoring, backups, and documentation so the product remains practical to operate after launch.",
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
    body: "Domain experts with a clear problem, access to users, and the ambition to launch software that becomes part of the business—not a disposable prototype.",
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

export default function Studio() {
  return (
    <section id="studio" className="band studio">
      <div className="shell">
        <header className="studio__page-head">
          <div>
            <p className="studio__eyebrow">About Divlynx</p>
            <h1 className="display h1">
              Software that makes the business <Scribble variant="underline">work better</Scribble>.
            </h1>
          </div>
          <p className="lede studio__page-lede">
            Divlynx is an Islamabad-based product and automation studio working with teams
            worldwide. We turn operational friction and strong product ideas into software that
            is clear to use, dependable to run, and straightforward to own.
          </p>
        </header>

        <section className="studio__vision" aria-labelledby="founder-vision-title">
          <div className="studio__founder">
            <div className="studio__founder-portrait">
              <img
                src="/assets/team/color/mustafa-irfan.webp"
                width="420"
                height="520"
                alt="Mustafa Irfan, Founder and CEO of Divlynx"
                loading="eager"
                decoding="async"
              />
            </div>
            <div className="studio__founder-caption">
              <strong>Mustafa Irfan</strong>
              <span>Founder &amp; CEO</span>
            </div>
          </div>
          <div className="studio__vision-copy">
            <p className="studio__eyebrow">Founder&apos;s vision</p>
            <h2 id="founder-vision-title">
              Build a studio where business understanding and engineering responsibility stay
              in the same room.
            </h2>
            <blockquote>
              “My vision for Divlynx is to help ambitious teams turn the work slowing them down
              into products and systems that move them forward. Good software should remove
              friction, create leverage, and leave the client with something they truly own.”
            </blockquote>
          </div>
        </section>

        <section className="studio__capabilities" aria-labelledby="capabilities-title">
          <div className="studio__section-head">
            <p className="studio__eyebrow">What we do</p>
            <div>
              <h2 id="capabilities-title">From operational friction to a system your team can rely on.</h2>
              <p>One connected delivery path—from understanding the work to running it in production.</p>
            </div>
          </div>
          <div className="studio__capability-flow">
            <div className="studio__flow-line" aria-hidden="true"><span /></div>
            {CAPABILITIES.map((item, index) => (
              <article key={item.number} className="studio__capability">
                <div className="studio__capability-top">
                  <span>{item.number}</span>
                  <i aria-hidden="true" />
                  <em>{index === 0 ? "Understand" : index === 1 ? "Create" : "Operate"}</em>
                </div>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="studio__icp" aria-labelledby="icp-title">
          <header className="studio__icp-intro">
            <p className="studio__eyebrow">Who we work best with</p>
            <h2 id="icp-title">The problems we solve best already have an owner.</h2>
            <p>
              We work best where the operational pain is real, the people doing the work are
              available, and a decision-maker can keep the product moving.
            </p>
          </header>
          <ol className="studio__problem-grid">
            {IDEAL_CLIENTS.map((client, index) => (
              <li key={client.title}>
                <div className="studio__problem-head">
                  <span aria-hidden="true">0{index + 1}</span>
                  <h3>{client.title}</h3>
                </div>
                <p>{client.body}</p>
                <div className="studio__signal"><span>Good signal</span><p>{client.signal}</p></div>
              </li>
            ))}
          </ol>
        </section>

        <section className="studio__delivery" aria-labelledby="delivery-title">
          <div className="studio__delivery-intro">
            <p className="studio__eyebrow">How we deliver</p>
            <h2 id="delivery-title" className="display h2">Small team. Senior ownership. No disappearing act.</h2>
            <p className="lede">
              The people shaping the scope also make the product decisions and remain
              accountable for what reaches production.
            </p>
            <Link to="/case-studies" className="studio__work-link">
              Explore our client work <FiArrowUpRight aria-hidden />
            </Link>
          </div>

          <ul className="studio__principles">
            {PRINCIPLES.map((principle, index) => (
              <li
                key={principle.title}
                className="principle reveal"
                style={{ "--reveal-delay": `${Math.round((index * 0.09) * 1000)}ms` }}>
                <span aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3 className="h3 principle__title">{principle.title}</h3>
                  <p className="principle__body">{principle.body}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </section>
  );
}
