import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import { POSTS_BY_DATE, formatDate } from "../blog/posts";
import { fill, localPost, useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/blog.css";

export default function BlogIndex() {
  const { locale, t } = useI18n();
  const b = t.blog;
  const read = (post) => fill(t.home.journal.read, { n: post.readingMinutes });
  const [latest, ...rest] = POSTS_BY_DATE.map((p) => localPost(p, t));

  return (
    <section className="band blog-index">
      <div className="shell">
        <header className="blog-index__head">
          <h1 className="display h1">
            <Rich text={b.title} />
          </h1>
          <p className="lede blog-index__lede">{b.lede}</p>
        </header>

        {/* Latest post: an open notebook page */}
        {latest && (
          <Link to={`/blog/${latest.slug}`} className="post-feature reveal">
            <span className="post-feature__binding" aria-hidden="true">
              {Array.from({ length: 12 }, (_, i) => <i key={i} />)}
            </span>
            <span className="post-feature__label">{b.latest}</span>
            <span className="post-feature__meta">
              <time dateTime={latest.date}>{formatDate(latest.date, locale)}</time> · {read(latest)}
            </span>
            <h2 className="post-feature__title">{latest.title}</h2>
            <p className="post-feature__excerpt">{latest.excerpt}</p>
            <span className="post-feature__go">
              {b.readIt} <FiArrowUpRight aria-hidden />
            </span>
          </Link>
        )}

        <ul className="post-list">
          {rest.map((post, i) => (
            <li key={post.slug} className="reveal" style={{ "--reveal-delay": `${(i % 3) * 70}ms` }}>
              <Link to={`/blog/${post.slug}`} className="post-row">
                <div className="post-row__meta">
                  <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
                  <span>{read(post)}</span>
                </div>
                <div className="post-row__main">
                  <h2 className="post-row__title"><span>{post.title}</span></h2>
                  <p className="post-row__excerpt">{post.excerpt}</p>
                  <ul className="post-row__tags" aria-label={b.topics}>
                    {post.tags.map((tag) => <li key={tag}>#{tag.toLocaleLowerCase(locale)}</li>)}
                  </ul>
                </div>
                <FiArrowUpRight className="post-row__go" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
