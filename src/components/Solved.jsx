import Rich from "../i18n/Rich";
import { useI18n } from "../i18n/index.js";
import SketchFlow from "./SketchFlow";
import "../css/solved.css";

/** One business pain, the value we deliver, and the automation in between. */
export default function Solved({ heading: Heading = "h2" }) {
  const { t } = useI18n();
  const s = t.home.solved;
  return (
    <section id="how" className="band solved" aria-labelledby="solved-title">
      <div className="shell">
        <header className="sec-head">
          <Heading id="solved-title" className="display h2 reveal">
            <Rich text={s.title} />
          </Heading>
          <p className="lede reveal" style={{ "--reveal-delay": "80ms" }}>
            {s.lede}
          </p>
        </header>

        <div className="solved__pv">
          <article className="pv pv--pain reveal">
            <span className="pv__pin" aria-hidden="true" />
            <p className="pv__label">{s.painLabel}</p>
            <p className="pv__text">{s.pain}</p>
          </article>

          <div className="solved__arrow" aria-hidden="true">
            <span className="solved__arrow-label">{s.arrow}</span>
            <svg className="draw" viewBox="0 0 160 40" focusable="false">
              <path d="M4 26 C 40 6, 90 34, 148 16" pathLength="1" />
              <path d="M134 6 L 150 15 L 137 28" pathLength="1" style={{ "--draw-delay": "500ms" }} />
            </svg>
          </div>

          <article className="pv pv--value reveal" style={{ "--reveal-delay": "160ms" }}>
            <span className="pv__pin" aria-hidden="true" />
            <p className="pv__label">{s.valueLabel}</p>
            <p className="pv__text">{s.value}</p>
          </article>
        </div>

        <SketchFlow />
      </div>
    </section>
  );
}
