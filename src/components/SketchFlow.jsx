import { useEffect, useRef, useState } from "react";
import { FiBrain, FiCalendar, FiChat, FiDatabase, FiPhoneIncoming } from "../icons.jsx";
import "../css/sketch-flow.css";
import { useI18n } from "../i18n/index.js";

/**
 * The hero's focal moment: a flow we build, sketched by hand and "run" live.
 * The pen draws each arrow as the call reaches the next step, then the page
 * wipes and the sketch starts again. Illustrative, labelled as an example.
 */
/* Titles and details are in the message files (home.flow.steps), in this order. */
const STEPS = [
  { icon: FiPhoneIncoming, t: "0:01" },
  { icon: FiBrain, t: "0:38" },
  { icon: FiDatabase, t: "0:41" },
  { icon: FiCalendar, t: "0:43" },
  { icon: FiChat, t: "0:44" },
];

const STEP_MS = 1300;
const HOLD_MS = 2800;

/* A box drawn with a marker: corners never quite meet, the line overshoots. */
const BOX = "M10 7 C 62 3, 140 5, 193 6 C 197 42, 195 84, 194 113 C 128 117, 66 116, 7 114 C 3 80, 5 42, 6 10 C 7 6, 12 5, 22 6";
const ARROW_H = { shaft: "M3 22 C 18 12, 34 30, 50 18", head: "M41 10 L 52 17 L 42 27" };
const ARROW_V = { shaft: "M20 3 C 8 14, 30 24, 18 40", head: "M9 31 L 18 42 L 27 31" };

function Arrow({ drawn, vertical }) {
  const a = vertical ? ARROW_V : ARROW_H;
  return (
    <svg
      className={`flow__arrow${drawn ? " is-drawn" : ""}`}
      viewBox={vertical ? "0 0 40 46" : "0 0 56 40"}
      aria-hidden="true"
      focusable="false">
      <path d={a.shaft} pathLength="1" />
      <path d={a.head} pathLength="1" className="flow__arrow-head" />
    </svg>
  );
}

export default function SketchFlow() {
  const { t } = useI18n();
  const f = t.home.flow;
  const ref = useRef(null);
  // -1: blank page. 0..n-1: step being worked. n: finished, held before the wipe.
  const [step, setStep] = useState(STEPS.length);
  const [visible, setVisible] = useState(false);
  // Under reduced motion it still runs: arrows drawing and boxes lighting up are
  // not travel; the small lift on the live node is dropped in CSS instead.
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
    setStep(-1);
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.3 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return undefined;
    const done = step >= STEPS.length;
    const delay = step === -1 ? 600 : done ? HOLD_MS : STEP_MS;
    const t = window.setTimeout(() => setStep(done ? -1 : step + 1), delay);
    return () => window.clearTimeout(t);
  }, [step, visible]);

  const wiping = step === -1;

  return (
    <figure
      ref={ref}
      className={`flow${wiping ? " is-wiping" : ""}${reduced ? " is-calm" : ""}`}
      aria-label={f.label}>
      <figcaption className="flow__cap">
        <span className="flow__cap-main">{f.cap}</span>
        <span className="flow__cap-side">{f.side}</span>
      </figcaption>

      <ol className="flow__steps" aria-hidden="true">
        {STEPS.map((s, i) => {
          const Icon = s.icon;
          const text = f.steps[i];
          const state = step > i ? "done" : step === i ? "live" : "wait";
          return (
            <li key={s.t} className="flow__cell">
              <div className={`flow__node is-${state}`}>
                <svg className="flow__box" viewBox="0 0 200 120" preserveAspectRatio="none" focusable="false">
                  <path d={BOX} pathLength="1" />
                </svg>
                <Icon className="flow__icon" />
                <span className="flow__title">{text.title}</span>
                <span className="flow__detail">{text.detail}</span>
                <span className="flow__time">{s.t}</span>
              </div>
              {i < STEPS.length - 1 && (
                <span className="flow__link">
                  <Arrow drawn={step > i} />
                  <Arrow drawn={step > i} vertical />
                </span>
              )}
            </li>
          );
        })}
      </ol>
    </figure>
  );
}
