import { Link, useParams } from "react-router-dom";
import { FiArrowUpRight, FiCalendar } from "../icons.jsx";
import FaqList from "../components/FaqList";
import ServiceBrief from "../components/ServiceBrief";
import Scribble from "../components/Scribble";
import { LeafNum, LeafSection, LeafTick } from "../components/Leaf";
import { findPost } from "../blog/posts";
import { PRICES } from "../data/prices";
import { SERVICES, findService, servicePath } from "../data/services";
import { fill, localPost, localService, localized, useI18n } from "../i18n/index.js";
import { CALENDLY, caseAnchor, scrollToId } from "../site";
import NotFound from "./NotFound";
import "../css/service-page.css";

const MAX_POSTS = 4;

export default function ServicePage() {
  const { slug } = useParams();
  const { t } = useI18n();
  const p = t.servicePage;
  const service = localService(findService(slug), t);
  if (!service) return <NotFound />;

  const [before, marked, after] = service.h1;
  const posts = service.posts.slice(0, MAX_POSTS).map(findPost).filter(Boolean).map((post) => localPost(post, t));
  const price = localized(PRICES[slug], t.prices?.[slug]);
  const siblings = SERVICES.filter((s) => s.slug !== slug && s.group === service.group).map((s) => localService(s, t));

  return (
    <div className="leaf service-page">
      <div className="shell">
        <header className="leaf__intro">
          <nav className="service-page__crumbs" aria-label={p.crumbs}>
            <ol>
              <li><Link to="/">{p.home}</Link></li>
              <li><Link to="/services">{p.services}</Link></li>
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
            <strong>{fill(p.from, { price: price.from })}</strong>
            <span>{fill(p.fixedQuote, { covers: price.covers })}</span>
          </p>
          <div className="leaf__actions">
            <a
              href="#brief"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#brief");
              }}>
              {p.start} <FiArrowUpRight aria-hidden />
            </a>
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
              <FiCalendar aria-hidden /> {p.call}
            </a>
            {service.group === "Automate" && (
              <Link to="/free-automation-audit" className="tlink">{p.audit}</Link>
            )}
          </div>
        </header>

        <LeafSection id="included" label={p.includedLabel} title={service.includesTitle}>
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

        <LeafSection id="fit" label={p.fitLabel} title={service.fitTitle} note={service.fitNote}>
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

        <LeafSection id="questions" label={p.faqLabel} title={fill(p.faqTitle, { name: service.name })}>
          <FaqList key={slug} items={service.faqs} headingLevel={3} />
        </LeafSection>

        <LeafSection id="related" label={p.relatedLabel} title={p.relatedTitle}>
          <div className="service-page__related">
            {service.cases.length > 0 && (
              <div>
                <h3>{p.cases}</h3>
                <ul>
                  {service.cases.map((c) => (
                    <li key={c.client}><Link to={`/case-studies#${caseAnchor(c.client)}`}>{c.label}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            {posts.length > 0 && (
              <div>
                <h3>{p.journal}</h3>
                <ul>
                  {posts.map((post) => (
                    <li key={post.slug}><Link to={`/blog/${post.slug}`}>{post.title}</Link></li>
                  ))}
                </ul>
              </div>
            )}
            <div>
              <h3>{p.others}</h3>
              <ul>
                {siblings.map((s) => (
                  <li key={s.slug}><Link to={servicePath(s)}>{s.name}</Link></li>
                ))}
                <li><Link to="/services">{p.all}</Link></li>
              </ul>
            </div>
          </div>
        </LeafSection>
      </div>
    </div>
  );
}
