import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiMail, FiMapPin, FiPhone } from "../icons.jsx";
import { InstagramLogo, LinkedInLogo } from "./BrandIcons";
import Logo from "./Logo";
import Tagline from "./Tagline";
import { CALENDLY, EMAIL, NAV_LINKS, PHONE, PHONE_HREF, SOCIAL, pageForHiddenSection, scrollToId } from "../site";
import { SERVICES, servicePath } from "../data/services";
import "../css/footer.css";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";

export default function Footer() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";

  const goHash = (e, href) => {
    if (!onHome) return;
    e.preventDefault();
    const page = pageForHiddenSection(href);
    if (page) navigate(page);
    else scrollToId(href);
  };

  const hashLink = (href, children, key) =>
    onHome ? (
      <a key={key} href={href} onClick={(e) => goHash(e, href)}>
        {children}
      </a>
    ) : (
      <Link key={key} to={`/${href}`}>
        {children}
      </Link>
    );

  return (
    <footer className="foot">
      <div className="shell">
        {/* The home page closes on the contact section, so the CTA would repeat it there. */}
        {!onHome && (
          <div className="foot__cta">
            <h2 className="display foot__headline">
              <Rich text={t.footer.headline} />
            </h2>
            <div className="foot__cta-side">
              <p className="foot__sub">{t.footer.sub}</p>
              <div className="foot__cta-actions">
                <Link to="/#contact" className="btn btn--primary">
                  {t.nav.startProject} <FiArrowUpRight aria-hidden />
                </Link>
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  {t.nav.bookCall}
                </a>
                {!pathname.startsWith("/free-automation-audit") && (
                  <Link to="/free-automation-audit" className="tlink foot__audit">
                    {t.footer.audit}
                  </Link>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="foot__cols">
          <div className="foot__brand">
            <Logo variant="stacked" className="foot__logo" />
            <Tagline className="foot__tagline" />
            <p className="foot__blurb">
              {t.footer.blurb}
            </p>
            <address className="foot__contact">
              <a href={`mailto:${EMAIL}`}><FiMail aria-hidden /><span>{EMAIL}</span></a>
              <a href={`tel:${PHONE_HREF}`}><FiPhone aria-hidden /><span>{PHONE}</span></a>
              <span><FiMapPin aria-hidden /><span>{t.office}</span></span>
            </address>
            <div className="foot__social">
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label={t.footer.linkedin}>
                <LinkedInLogo aria-hidden />
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label={t.footer.instagram}>
                <InstagramLogo aria-hidden />
              </a>
            </div>
          </div>

          <nav className="foot__col" aria-label={t.footer.servicesTitle}>
            <h3 className="foot__col-title">{t.footer.servicesTitle}</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link to={servicePath(s)}>{t.serviceNames[s.slug] ?? s.name}</Link></li>
              ))}
              <li><Link to="/services">{t.footer.allServices}</Link></li>
              <li><Link to="/free-automation-audit">{t.footer.freeAudit}</Link></li>
            </ul>
          </nav>

          <nav className="foot__col" aria-label={t.footer.companyTitle}>
            <h3 className="foot__col-title">{t.footer.companyTitle}</h3>
            <ul>
              {NAV_LINKS.map((n) => (
                <li key={n.href}>
                  {n.kind === "route" ? <Link to={n.href}>{t.nav[n.key]}</Link> : hashLink(n.href, t.nav[n.key], n.href)}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="foot__wordmark" aria-hidden="true" />

        <div className="foot__bar">
          <p>© {new Date().getFullYear()} Divlynx Pvt. Ltd. {t.footer.bar}</p>
          <Link to="/privacy">{t.footer.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
