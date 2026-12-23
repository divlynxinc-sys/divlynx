import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import "../css/blog.css";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";

export default function NotFound() {
  const { t } = useI18n();
  return (
    <section className="band not-found">
      <div className="shell">
        <h1 className="display h1">
          <Rich text={t.notFound.title} variant="strike" />
        </h1>
        <p className="lede not-found__lede">{t.notFound.lede}</p>
        <div className="not-found__actions">
          <Link to="/" className="btn btn--primary">
            {t.notFound.home} <FiArrowUpRight aria-hidden />
          </Link>
          <Link to="/blog" className="btn btn--ghost">
            {t.notFound.journal}
          </Link>
        </div>
      </div>
    </section>
  );
}
