import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import Scribble from "../components/Scribble";
import { LeafSection, LeafTick } from "../components/Leaf";
import { PRICES } from "../data/prices";
import { SERVICE_GROUPS, servicePath } from "../data/services";
import "../css/service-page.css";

const GROUP_COPY = {
  Automate: { title: "AI automation and workflows", note: "Agents and workflows that take repeat work off your team." },
  Build: { title: "Software, web and app development", note: "The products and platforms your business and customers use." },
  Grow: { title: "SEO and digital advertising", note: "Getting the right people to what you built." },
};

export default function ServicesIndex() {
  return (
    <div className="leaf service-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">our services</p>
          <h1 className="display leaf__title">
            AI automation and software development <Scribble variant="underline">services</Scribble>.
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">
              One team for AI automation, web and mobile development, and the marketing that brings
              people to it. Choose a service to see what it includes, when it makes sense and what
              affects the cost.
            </p>
          </div>
        </header>

        {SERVICE_GROUPS.map((group) => (
          <LeafSection
            key={group.name}
            id={group.name.toLowerCase()}
            label={group.name.toLowerCase()}
            title={GROUP_COPY[group.name].title}
            note={GROUP_COPY[group.name].note}>
            <ul className="leaf-ticks">
              {group.items.map((s) => (
                <li key={s.slug}>
                  <LeafTick />
                  <div>
                    <h3>
                      <Link to={servicePath(s)} className="service-page__link">
                        {s.name} <FiArrowUpRight aria-hidden />
                      </Link>
                    </h3>
                    <p className="service-page__from">from {PRICES[s.slug].from}</p>
                    <p>{s.description}</p>
                  </div>
                </li>
              ))}
            </ul>
          </LeafSection>
        ))}
      </div>
    </div>
  );
}
