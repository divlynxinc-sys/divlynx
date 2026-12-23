import { FiArrowUpRight, FiStar } from "../icons.jsx";
import Rich from "../i18n/Rich";
import { fill, localized, useI18n } from "../i18n/index.js";
import "../css/testimonials.css";

/**
 * `quote` is the client's own wording and must stay word for word; `mark` is
 * the phrase highlighted in it. Clients without a quote get a `fact` note in our own voice about
 * what we shipped, with no quotation marks and no stars. Give a `rating` only
 * if the client gave one.
 */
const ITEMS = [
  { quote: "We are 99 percent relieved now. Our business is automated, and we only look at the daily sales report at night.", mark: "we only look at the daily sales report at night", work: "Restaurant POS system", company: "Melado B17", meta: "Pakistan" },
  { quote: "Execution was swift and outcomes exceeded expectations. Strong recommendation.", mark: "outcomes exceeded expectations", work: "Subscriptions store with 197 products", company: "MetaStore", meta: "Pakistan · Nov 2023", href: "https://metastore.pk/", rating: 5 },
  { quote: "We enjoyed working with Divlynx and will likely have additional jobs for them.", mark: "will likely have additional jobs for them", work: "Store rebuilt for campaign traffic", company: "El Club", meta: "USA · Mar 2024", rating: 5 },
  { quote: "One of the best working experiences, kudos to Divlynx.", mark: "One of the best working experiences", work: "Website for a geospatial studio", company: "After Realism", meta: "Australia · Nov 2024", href: "https://afterrealism.com/", rating: 5 },
  { label: "Our real estate work", fact: "We turn property listings into enquiries: 61 homes across 12 Dutch cities, each one a tap from WhatsApp.", mark: "property listings into enquiries", company: "Sincere Capital", meta: "Netherlands", href: "https://www.sincere-estate.nl/" },
  { quote: "Divlynx gave us a clear, responsive web solution that presents our studio and work with confidence.", mark: "presents our studio and work with confidence", work: "Studio website", company: "Cave Clan Studios", meta: "Pakistan", rating: 5 },
  { label: "Our fitness work", fact: "We build gym sites that answer questions before the first visit: plans, prices and trainers in one place.", mark: "answer questions before the first visit", company: "Range Fit Gym", meta: "Pakistan", href: "https://range-fit-gym.vercel.app/" },
];

/** The text with one phrase marked, as if someone ran a pen over it. */
function Marked({ text, phrase }) {
  if (!phrase || !text.includes(phrase)) return text;
  const [before, after] = text.split(phrase);
  return <>{before}<mark>{phrase}</mark>{after}</>;
}

/* Each note gets its own paper colour, angle and pin position */
const NOTES = [
  { paper: "cream", tilt: 2, pin: 52, dx: -6, dy: 6, w: 98 },
  { paper: "amber", tilt: -4, pin: 50, dx: 0, dy: 10, w: 94 },
  { paper: "cream", tilt: 3, pin: 42, dx: 0, dy: 28, w: 88 },
  { paper: "peach", tilt: -2, pin: 56, dx: -8, dy: 0, w: 100 },
  { paper: "cream", tilt: 5, pin: 48, dx: 0, dy: 6, w: 90 },
  { paper: "amber", tilt: -3, pin: 54, dx: 0, dy: 32, w: 96 },
  { paper: "peach", tilt: 2.5, pin: 46, dx: 0, dy: 10, w: 86 },
];

export default function Testimonials() {
  const { t } = useI18n();
  const q = t.home.quotes;
  /* A client's quote is shown in their own words, in English, on every
     language's page. Our own notes, labels and places are translated
     (quotes.items, keyed by company). */
  const items = ITEMS.map((item) => {
    const own = localized(item, t.testimonials?.[item.company]);
    return item.quote ? { ...own, quote: item.quote, mark: item.mark } : own;
  });
  return (
    <section id="testimonials" className="band quotes" aria-labelledby="testimonials-title">
      <div className="shell">
        <header className="sec-head">
          <h2 id="testimonials-title" className="display h2 reveal">
            <Rich text={q.title} variant="circle" />
          </h2>
          <p className="lede reveal" style={{ "--reveal-delay": "80ms" }}>
            {q.lede}
          </p>
        </header>

        <div className="pinboard">
          <ul className="pinboard__notes">
            {items.map((item, i) => {
              const n = NOTES[i % NOTES.length];
              const Tag = item.href ? "a" : "div";
              return (
                <li
                  key={item.company}
                  className="sticky-wrap reveal"
                  style={{
                    "--reveal-delay": `${i * 90}ms`,
                    "--dx": `${n.dx}px`,
                    "--dy": `${n.dy}px`,
                    "--w": `${n.w}%`,
                  }}>
                  <Tag
                    className={`sticky sticky--${n.paper}`}
                    style={{ "--tilt": `${n.tilt}deg`, "--pin-x": `${n.pin}%` }}
                    {...(item.href ? { href: item.href, target: "_blank", rel: "noopener noreferrer" } : {})}>
                    <span className="pin" aria-hidden="true" />
                    {item.quote ? (
                      <>
                        {item.rating && (
                          <div className="sticky__stars" role="img" aria-label={fill(q.stars, { n: item.rating })}>
                            {Array.from({ length: item.rating }, (_, s) => <FiStar key={s} aria-hidden />)}
                          </div>
                        )}
                        <blockquote className="sticky__quote" lang="en" dir="ltr">“<Marked text={item.quote} phrase={item.mark} />”</blockquote>
                        <p className="sticky__work">{fill(q.built, { work: item.work })}</p>
                      </>
                    ) : (
                      <>
                        <p className="sticky__work">{item.label}</p>
                        <p className="sticky__quote"><Marked text={item.fact} phrase={item.mark} /></p>
                      </>
                    )}
                    <footer className="sticky__foot">
                      <span>
                        <strong>{item.company}</strong>
                        <small>{item.meta}</small>
                      </span>
                      {item.href && <FiArrowUpRight className="sticky__go" aria-hidden />}
                    </footer>
                  </Tag>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
}
