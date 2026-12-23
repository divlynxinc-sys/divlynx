import { useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import Rich from "../i18n/Rich";
import { useI18n } from "../i18n/index.js";
import "../css/process.css";

/** A real sequence, so the week markers carry information rather than decorating.
    The steps are in the message files (home.process.steps). */
const COUNT = 4;

export default function Process() {
  const { t } = useI18n();
  const p = t.home.process;
  const STEPS = p.steps.slice(0, COUNT);
  const railRef = useRef(null);
  const [reached, setReached] = useState(0);

  // The line advances with the reader: scroll stands in for elapsed weeks.
  const { scrollYProgress } = useScroll({ target: railRef, offset: ["start 80%", "end 55%"] });
  const fill = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });

  useMotionValueEvent(scrollYProgress, "change", (v) => {
    setReached(Math.min(COUNT, Math.floor(v * COUNT + 0.35)));
  });

  return (
    <section id="process" className="band band--amber proc">
      <div className="shell">
        <header className="sec-head">
          <h2 className="display h2 reveal"><Rich text={p.title} variant="circle" /></h2>
          <p className="lede reveal" style={{ "--reveal-delay": "80ms" }}>
            {p.lede}
          </p>
        </header>

        <ol ref={railRef} className="proc__rail">
          <span className="proc__line" aria-hidden="true">
            <motion.span className="proc__line-fill" style={{ scaleX: fill }} />
          </span>
          <span className="proc__line proc__line--v" aria-hidden="true">
            <motion.span className="proc__line-fill" style={{ scaleY: fill }} />
          </span>

          {STEPS.map((s, i) => (
            <li key={i} className={`proc__step${i < reached ? " is-reached" : ""}`}>
              <span className="proc__node" aria-hidden="true" />
              <div className="proc__card">
                <p className="proc__when">{s.when}</p>
                <h3 className="proc__title">{s.title}</h3>
                <p className="proc__body">{s.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
