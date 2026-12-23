import { Link, useParams } from "react-router-dom";
import { FiArrowLeft, FiArrowUpRight } from "../icons.jsx";
import InlineCta from "../blog/InlineCta";
import PostBody from "../blog/PostBody";
import { BODIES } from "../blog/bodies";
import { findPost, formatDate, relatedPost } from "../blog/posts";
import { EMAIL } from "../site";
import { serviceForPost, servicePath } from "../data/services";
import { bodyFor, fill, localPost, localService, useI18n } from "../i18n/index.js";
import useRevealOnScroll from "../hooks/useRevealOnScroll";
import NotFound from "./NotFound";
import "../css/blog.css";

export default function BlogPost() {
  const { slug } = useParams();
  const { locale, dir, t } = useI18n();
  const b = t.blog;
  const english = findPost(slug);
  // App watches for new content on navigation, which is before this page has loaded.
  useRevealOnScroll(slug);

  if (!english) return <NotFound />;

  // Until an article is translated, its English text is shown, marked as English.
  const own = bodyFor(locale, slug);
  const post = own ? localPost(english, t) : english;
  const lang = own || locale === "en" ? undefined : "en";

  // One suggestion, not a wall of related posts.
  const nextPost = relatedPost(english, serviceForPost);
  const next = nextPost && localPost(nextPost, t);
  const service = localService(serviceForPost(english.slug), t);

  return (
    <article className="band post">
      <div className="shell post__shell">
        <Link to="/blog" className="post__back">
          <FiArrowLeft aria-hidden className="arrow-back" /> {b.back}
        </Link>

        <header className="post__head" lang={lang} dir={lang && "ltr"}>
          <div className="post__meta">
            <time dateTime={post.date}>{formatDate(post.date, locale)}</time>
            <span>{fill(t.home.journal.read, { n: post.readingMinutes })}</span>
          </div>
          <h1 className="display post__title">{post.title}</h1>
          <p className="lede post__excerpt">{post.excerpt}</p>
          {lang && <p className="post__lang" lang={locale} dir={dir}>{b.englishOnly}</p>}
        </header>

        <div lang={lang} dir={lang && "ltr"}>
          <PostBody blocks={own ?? BODIES[slug]} insert={service && <InlineCta service={service} />} />
        </div>

        <footer className="post__foot">
          <div className="post__cta">
            <span className="blog-pin" aria-hidden="true" />
            <h2 className="display post__cta-title">{b.ctaTitle}</h2>
            <p className="post__cta-sub">{b.ctaSub}</p>
            {service && (
              <p className="post__cta-sub">
                {b.included} <Link to={servicePath(service)} className="tlink">{service.serviceType}</Link>
              </p>
            )}
            <div className="post__cta-actions">
              <Link to={service ? `${servicePath(service)}#brief` : "/#contact"} className="btn btn--primary">
                {b.start} <FiArrowUpRight aria-hidden />
              </Link>
              <p className="post__cta-mail">
                {b.orEmail} <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              </p>
            </div>
          </div>

          {next && (
            <Link to={`/blog/${next.slug}`} className="post__next">
              <span className="post__next-text">
                <span className="post__next-label">{b.readNext}</span>
                <span className="post__next-title">{next.title}</span>
              </span>
              <FiArrowUpRight className="post__next-go" aria-hidden />
            </Link>
          )}
        </footer>
      </div>
    </article>
  );
}
