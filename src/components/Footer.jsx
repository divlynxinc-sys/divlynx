import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiInstagram, FiLinkedin, FiMail, FiMapPin, FiPhone } from "../icons.jsx";
import Logo from "./Logo";
import Tagline from "./Tagline";
import { CALENDLY, EMAIL, NAV, OFFICE, PHONE, PHONE_HREF, SOCIAL, pageForHiddenSection, scrollToId } from "../site";
import { SERVICES, servicePath } from "../data/services";
import "../css/footer.css";
import Scribble from "./Scribble";

export default function Footer() {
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
              Got a process that should <Scribble variant="underline">run itself</Scribble>?
            </h2>
            <div className="foot__cta-side">
              <p className="foot__sub">One call. We will tell you honestly whether it is worth building.</p>
              <div className="foot__cta-actions">
                <Link to="/#contact" className="btn btn--primary">
                  Start a project <FiArrowUpRight aria-hidden />
                </Link>
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                  Book a call
                </a>
                {!pathname.startsWith("/free-automation-audit") && (
                  <Link to="/free-automation-audit" className="tlink foot__audit">
                    Not ready for a call? Get a free audit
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
              An AI automation and software development company in Islamabad, building for clients worldwide.
            </p>
            <address className="foot__contact">
              <a href={`mailto:${EMAIL}`}><FiMail aria-hidden /><span>{EMAIL}</span></a>
              <a href={`tel:${PHONE_HREF}`}><FiPhone aria-hidden /><span>{PHONE}</span></a>
              <span><FiMapPin aria-hidden /><span>{OFFICE}</span></span>
            </address>
          </div>

          <nav className="foot__col" aria-label="Services">
            <h3 className="foot__col-title">Services</h3>
            <ul>
              {SERVICES.map((s) => (
                <li key={s.slug}><Link to={servicePath(s)}>{s.name}</Link></li>
              ))}
              <li><Link to="/services">All services</Link></li>
              <li><Link to="/free-automation-audit">Free automation audit</Link></li>
            </ul>
          </nav>

          <nav className="foot__col" aria-label="Company">
            <h3 className="foot__col-title">Company</h3>
            <ul>
              {NAV.map((n) => (
                <li key={n.href}>
                  {n.kind === "route" ? <Link to={n.href}>{n.label}</Link> : hashLink(n.href, n.label, n.href)}
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="foot__bar">
          <p>© {new Date().getFullYear()} Divlynx Pvt. Ltd. Islamabad, working worldwide.</p>
          <div className="foot__bar-end">
            <Link to="/privacy">Privacy & cookies</Link>
            <div className="foot__social">
              <a href={SOCIAL.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Divlynx on LinkedIn">
                <FiLinkedin aria-hidden />
              </a>
              <a href={SOCIAL.instagram} target="_blank" rel="noopener noreferrer" aria-label="Divlynx on Instagram">
                <FiInstagram aria-hidden />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
