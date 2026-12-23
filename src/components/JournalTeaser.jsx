import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import { POSTS_BY_DATE, formatDate } from "../blog/posts";
import "../css/journal-teaser.css";
import Rich from "../i18n/Rich";
import { fill, localPost, useI18n } from "../i18n/index.js";

/** Four most recent posts. Deliberately not the whole archive. */
export default function JournalTeaser() {
  const { locale, t } = useI18n();
  const j = t.home.journal;
  const recent = POSTS_BY_DATE.slice(0, 4).map((p) => localPost(p, t));

  return (
    <section id="journal" className="band jt">
      <div className="shell">
        <header className="sec-head">
          <h2 className="display h2 reveal"><Rich text={j.title} variant="squiggle" /></h2>
          <div className="jt__side reveal" style={{ "--reveal-delay": "80ms" }}>
            <p className="lede">{j.lede}</p>
            <Link to="/blog" className="tlink">
              {j.all} <FiArrowUpRight aria-hidden />
            </Link>
          </div>
        </header>

        <ul className="jt__list">
          {recent.map((post, i) => (
            <li key={post.slug} className="reveal" style={{ "--reveal-delay": `${i * 60}ms` }}>
              <Link to={`/blog/${post.slug}`} className="jt__row">
                <time className="jt__date" dateTime={post.date}>{formatDate(post.date, locale)}</time>
                <span className="jt__main">
                  <span className="jt__title">{post.title}</span>
                  <span className="jt__excerpt">{post.excerpt}</span>
                </span>
                <span className="jt__read">{fill(j.read, { n: post.readingMinutes })}</span>
                <span className="jt__go" aria-hidden="true"><FiArrowUpRight /></span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
