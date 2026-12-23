import { Link } from "react-router-dom";
import { FiArrowUpRight } from "../icons.jsx";
import { LeafSection, LeafTick } from "../components/Leaf";
import { PRICES } from "../data/prices";
import { SERVICE_GROUPS, servicePath } from "../data/services";
import { fill, localService, localized, useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import "../css/service-page.css";

export default function ServicesIndex() {
  const { t } = useI18n();
  const p = t.servicesIndex;
  return (
    <div className="leaf service-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">{p.label}</p>
          <h1 className="display leaf__title">
            <Rich text={p.title} />
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">{p.lede}</p>
          </div>
        </header>

        {SERVICE_GROUPS.map((group) => {
          const copy = p.groups[group.name];
          return (
            <LeafSection key={group.name} id={group.name.toLowerCase()} label={copy.label} title={copy.title} note={copy.note}>
              <ul className="leaf-ticks">
                {group.items.map((base) => {
                  const s = localService(base, t);
                  const price = localized(PRICES[s.slug], t.prices?.[s.slug]);
                  return (
                    <li key={s.slug}>
                      <LeafTick />
                      <div>
                        <h3>
                          <Link to={servicePath(s)} className="service-page__link">
                            {s.name} <FiArrowUpRight aria-hidden />
                          </Link>
                        </h3>
                        <p className="service-page__from">{fill(p.from, { price: price.from })}</p>
                        <p>{s.description}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </LeafSection>
          );
        })}
      </div>
    </div>
  );
}
