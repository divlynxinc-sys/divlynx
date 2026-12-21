import { Link, useParams } from "react-router-dom";
import { FiArrowUpRight, FiCalendar } from "../icons.jsx";
import FaqList from "../components/FaqList";
import ServiceBrief from "../components/ServiceBrief";
import Scribble from "../components/Scribble";
import { LeafNum, LeafSection, LeafTick } from "../components/Leaf";
import { findPost } from "../blog/posts";
import { PRICES } from "../data/prices";
import { SERVICES, findService, servicePath } from "../data/services";
import { CALENDLY, caseAnchor, scrollToId } from "../site";
import NotFound from "./NotFound";
import "../css/service-page.css";

const MAX_POSTS = 4;

export default function ServicePage() {
  const { slug } = useParams();
  const service = findService(slug);
  if (!service) return <NotFound />;

  const [before, marked, after] = service.h1;
  const posts = service.posts.slice(0, MAX_POSTS).map(findPost).filter(Boolean);
  const price = PRICES[slug];
  const siblings = SERVICES.filter((s) => s.slug !== slug && s.group === service.group);

  return (
    <div className="leaf service-page">
      <div className="shell">
        <header className="leaf__intro">
          <nav className="service-page__crumbs" aria-label="Breadcrumb">
            <ol>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li aria-current="page">{service.name}</li>
            </ol>
          </nav>
          <h1 className="display leaf__title">
            {before} <Scribble variant="underline">{marked}</Scribble>
            {after ? ` ${after}` : ""}.
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">{service.intro}</p>
          </div>
          <p className="service-page__price">
            <strong>From {price.from}</strong>
            <span>{price.covers}. You get a fixed quote before any work starts.</span>
          </p>
          <div className="leaf__actions">
            <a
              href="#brief"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#brief");
              }}>
              Start a project <FiArrowUpRight aria-hidden />
            </a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <FiCalendar aria-hidden /> Book a 30-min call
            </a>
            {service.group === "Automate" && (
              <Link to="/free-automation-audit" className="tlink">Or get a free written audit</Link>
            )}
          </div>
        </header>

        <LeafSection id="included" label="what you get" title={service.includesTitle}>
          <ol className="leaf-list">
            {service.includes.map((item, i) => (
              <li key={item.title}>
                <LeafNum>{i + 1}</LeafNum>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection id="fit" label="is it a fit?" title={service.fitTitle} note={service.fitNote}>
          <ul className="leaf-ticks service-page__fit">
            {service.fit.map((item) => (
              <li key={item}>
                <LeafTick />
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </LeafSection>

        <ServiceBrief key={slug} service={service} />

        <LeafSection id="questions" label="good to know" title={`${service.name}: common questions`}>
          <FaqList key={slug} items={service.faqs} headingLevel={3} />
        </LeafSection>

        <LeafSection id="related" label="keep reading" title="Related work and services">
          <div className="service-page__related">
            {service.cases.length > 0 && (
              <div>
                <h3>Case studies</h3>
                <ul>
                  {service.cases.map((c) => (
                    <li key={c.client}><Link to={`/case-studies#${caseAnchor(c.client)}`}>{c.label}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            {posts.length > 0 && (
              <div>
                <h3>From the journal</h3>
                <ul>
                  {posts.map((p) => (
                    <li key={p.slug}><Link to={`/blog/${p.slug}`}>{p.title}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3>Other services</h3>
              <ul>
                {siblings.map((s) => (
                  <li key={s.slug}><Link to={servicePath(s)}>{s.name}</Link></li>
                ))}
                <li><Link to="/services">All services</Link></li>
              </ul>
            </div>
          </div>
        </LeafSection>
      </div>
    </div>
  );
}
