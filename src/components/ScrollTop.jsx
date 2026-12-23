import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n } from "../i18n/index.js";
import "../css/scrolltop.css";

export default function ScrollTop() {
  const { t } = useI18n();
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.9);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const toTop = () => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.button
          type="button"
          className="to-top"
          aria-label={t.toTop}
          onClick={toTop}
          initial={{ opacity: 0, y: 14, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
          <svg viewBox="0 0 48 48" aria-hidden="true" focusable="false">
            {/* The loop starts at the bottom, unlike the WhatsApp button below, so the pair look drawn separately */}
            <path d="M15 42C27 49 43 42 45.5 26C47.5 12 37 2.5 24 2.5C10 2.5 2 13 2.5 25C3 38 14 46.5 27 46C35 45.5 41 42 45 36" />
            <path className="to-top__arrow" d="M23.6 34C24.4 28 23.5 21 24.2 14.5M16.5 22.3C19.5 20 22 17.4 24.2 14.2C26.2 17.6 28.6 20.2 31.8 22" />
          </svg>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
