import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FiArrowUpRight, FiCalendar, FiChevronDown, FiMenu, FiX } from "../icons.jsx";
import Logo from "./Logo";
import Tagline from "./Tagline";
import { CALENDLY, EMAIL, NAV, NAV_LINKS, PHONE, PHONE_HREF, pageForHiddenSection, scrollToId } from "../site";
import { SERVICES, servicePath } from "../data/services";
import LangSwitch from "./LangSwitch";
import { useI18n } from "../i18n/index.js";
import "../css/navbar.css";

const SERVICES_SPLIT = Math.ceil(SERVICES.length / 2);

/** The menu under each top-level item, in the reader's language. */
function drawersFor(t) {
  const serviceLinks = (list) => list.map((s) => ({ label: t.serviceNames[s.slug] ?? s.name, href: servicePath(s) }));
  const drawers = {
    services: {
      viewAll: "/services",
      viewAllLabel: t.nav.viewAllServices,
      columns: [
        { title: "services", links: serviceLinks(SERVICES.slice(0, SERVICES_SPLIT)) },
        { title: "more-services", links: serviceLinks(SERVICES.slice(SERVICES_SPLIT)) },
      ],
    },
  };
  // A group has no page of its own: its menu is just its links.
  for (const group of NAV.filter((n) => n.kind === "group")) {
    drawers[group.key] = {
      compact: true,
      columns: [{ title: group.key, links: group.children.map((c) => ({ label: t.nav[c.key], href: c.href })) }],
    };
  }
  return drawers;
}

const navKey = (item) => item.key;

function NavMega({ item, drawer, onHash, onClose }) {
  return (
    <div className={`nav-mega nav-mega--${item.key}${drawer.compact ? " nav-mega--compact" : ""}`}>
      <div className="nav-mega__columns">
        {drawer.columns.map((column) => (
          <div key={column.title} className="nav-mega__column">
            <ul>
              {column.links.map((entry) => {
                const link = typeof entry === "string" ? { label: entry, href: "#services" } : entry;
                return (
                  <li key={link.label}>
                    {link.href.startsWith("#") ? (
                      <a href={link.href} onClick={(event) => onHash(event, link.href)}>
                        <span>{link.label}</span>
                      </a>
                    ) : (
                      <Link to={link.href} onClick={onClose}>
                        <span>{link.label}</span>
                      </Link>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
      {drawer.viewAll && (
        <div className="nav-mega__foot">
          <Link to={drawer.viewAll} onClick={onClose}>{drawer.viewAllLabel} <FiArrowUpRight /></Link>
        </div>
      )}
    </div>
  );
}

export default function Navbar() {
  const { t } = useI18n();
  const drawers = drawersFor(t);
  const [open, setOpen] = useState(false);
  const [lifted, setLifted] = useState(false);
  const [active, setActive] = useState("");

  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 180, damping: 32, mass: 0.3 });
  // The marker line is revealed (not stretched) so its hand-drawn wave keeps its shape;
  // the pencil rides the leading edge.
  const progressClip = useTransform(progress, (v) => `inset(0 ${100 - v * 100}% 0 0)`);
  const pencilX = useTransform(progress, (v) => `calc(${v * 100}vw - ${v * 26}px)`);
  const pencilOpacity = useTransform(progress, [0, 0.015], [0, 1]);

  useEffect(() => {
    const onScroll = () => setLifted(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy only makes sense on the page that owns those sections.
  useEffect(() => {
    if (!onHome) {
      // Longest match first, so /blog/a-post still lights up /blog.
      const section = NAV_LINKS.find((n) => n.page && pathname.startsWith(n.page));
      if (section) {
        setActive(section.href);
        return;
      }
      const route = NAV_LINKS.filter((n) => n.kind === "route")
        .sort((a, b) => b.href.length - a.href.length)
        .find((n) => pathname.startsWith(n.href));
      setActive(route ? route.href : pathname.startsWith("/services") ? "#services" : "");
      return;
    }

    // Coming back from another page: forget its link until a section scrolls into view.
    setActive("");
    const sections = NAV_LINKS.filter((n) => n.kind === "hash")
      .map((n) => document.querySelector(n.href))
      .filter(Boolean);
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-20% 0px -70% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [onHome, pathname]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  /** Hash links scroll when we are already on the home page, navigate otherwise. */
  const goHash = (e, href) => {
    e.preventDefault();
    const wasOpen = open;
    setOpen(false);

    const page = onHome && pageForHiddenSection(href);
    if (page) {
      navigate(page);
      return;
    }
    if (!onHome) {
      navigate(`/${href}`);
      return;
    }
    setTimeout(() => scrollToId(href), wasOpen ? 240 : 0);
  };

  const isActive = (item) => (item.children ? item.children.some((c) => c.href === active) : active === item.href);

  return (
    <>
      <motion.header
        className={`nav${lifted ? " is-lifted" : ""}`}
        initial={{ y: -72, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}>
        <div className="nav__inner">
          <a
            href={onHome ? "#hero" : "/#hero"}
            className="nav__brand"
            aria-label={t.nav.home}
            onClick={(event) => goHash(event, "#hero")}>
            <Logo />
            <Tagline as="span" className="nav__brand-tagline" />
          </a>

          <nav className="nav__links" aria-label={t.nav.primary}>
            {NAV.map((item) => {
              const drawer = drawers[navKey(item)];
              return (
                <div key={navKey(item)} className={`nav__item${drawer ? " has-drawer" : ""}`}>
                  {item.kind === "group" ? (
                <button
                  type="button"
                  className={`nav__link nav__link--group${isActive(item) ? " is-active" : ""}`}
                  aria-haspopup="true">
                  {t.nav[item.key]}
                  <FiChevronDown className="nav__link-chevron" aria-hidden />
                </button>
              ) : item.kind === "route" ? (
                <Link
                  to={item.href}
                  className={`nav__link${isActive(item) ? " is-active" : ""}`}
                  aria-haspopup={drawer ? "true" : undefined}
                  onClick={() => setOpen(false)}>
                  {t.nav[item.key]}
                  {drawer && <FiChevronDown className="nav__link-chevron" aria-hidden />}
                </Link>
              ) : (
                <a
                  href={onHome ? item.href : `/${item.href}`}
                  className={`nav__link${isActive(item) ? " is-active" : ""}`}
                  aria-haspopup={drawer ? "true" : undefined}
                  onClick={(e) => goHash(e, item.href)}>
                  {t.nav[item.key]}
                  {drawer && <FiChevronDown className="nav__link-chevron" aria-hidden />}
                </a>
                  )}
                  {drawer && <NavMega item={item} drawer={drawer} onHash={goHash} onClose={() => setOpen(false)} />}
                </div>
              );
            })}
          </nav>

          <div className="nav__end">
            <LangSwitch />
            <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--primary nav__cta">
              {t.nav.bookCall}
            </a>
            <button
              type="button"
              className="nav__burger"
              aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}>
              {open ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        <div className="nav__progress" aria-hidden="true">
          <motion.span className="nav__progress-line" style={{ clipPath: progressClip }} />
          <motion.span className="nav__progress-pencil" style={{ x: pencilX, opacity: pencilOpacity }}>
            <svg viewBox="0 0 28 14" focusable="false">
              <path d="M1 7 L 7 4.2 L 24 4.2 C 26 4.2, 27 5.4, 27 7 C 27 8.6, 26 9.8, 24 9.8 L 7 9.8 Z" fill="#f78400" />
              <path d="M1 7 L 7 4.2 L 7 9.8 Z" fill="#f6efdf" />
              <path d="M1 7 L 3.2 6 L 3.2 8 Z" fill="#1d150c" />
              <path d="M21 4.2 L 21 9.8" stroke="#1d150c" strokeOpacity=".45" strokeWidth="1" />
            </svg>
          </motion.span>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            className="drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setOpen(false)}>
            <motion.aside
              className="drawer__panel"
              role="dialog"
              aria-modal="true"
              aria-label={t.nav.menu}
              initial={{ y: -18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}>
              {NAV.map((item) => {
                const links = item.children ?? [item];
                return (
                  <div key={navKey(item)} className={item.children ? "drawer__group" : undefined}>
                    {item.children && <p className="drawer__group-label">{t.nav[item.key].toLowerCase()}</p>}
                    {links.map((link) => {
                      const n = NAV_LINKS.indexOf(link);
                      const motionProps = {
                        initial: { opacity: 0, x: -14 },
                        animate: { opacity: 1, x: 0 },
                        transition: { delay: 0.06 + n * 0.05, duration: 0.35 },
                      };
                      const inner = (
                        <>
                          <span className="drawer__index">{n + 1}.</span>
                          <span className="drawer__label">{t.nav[link.key]}</span>
                        </>
                      );
                      return link.kind === "route" ? (
                        <motion.div key={link.href} {...motionProps}>
                          <Link
                            to={link.href}
                            className={`drawer__link${isActive(link) ? " is-active" : ""}`}
                            aria-current={isActive(link) ? "page" : undefined}
                            onClick={() => setOpen(false)}>
                            {inner}
                          </Link>
                        </motion.div>
                      ) : (
                        <motion.a
                          key={link.href}
                          href={onHome ? link.href : `/${link.href}`}
                          className={`drawer__link${isActive(link) ? " is-active" : ""}`}
                          onClick={(e) => goHash(e, link.href)}
                          {...motionProps}>
                          {inner}
                        </motion.a>
                      );
                    })}
                  </div>
                );
              })}

              <motion.div
                className="drawer__foot"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.12 + NAV_LINKS.length * 0.05, duration: 0.4 }}>
                <a
                  href={onHome ? "#contact" : "/#contact"}
                  className="btn btn--primary drawer__cta"
                  onClick={(e) => goHash(e, "#contact")}>
                  {t.nav.startProject} <FiArrowUpRight aria-hidden />
                </a>
                <a href={CALENDLY} target="_blank" rel="noopener noreferrer" className="btn btn--ghost drawer__call">
                  <FiCalendar aria-hidden /> {t.nav.bookCall}
                </a>
                <p className="drawer__reach">{t.nav.reach}</p>
                <a className="drawer__contact" href={`mailto:${EMAIL}`}>{EMAIL}</a>
                <a className="drawer__contact" href={`tel:${PHONE_HREF}`}>{PHONE}</a>
              </motion.div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
