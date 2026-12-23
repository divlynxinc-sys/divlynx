import Rich from "../i18n/Rich";
import { localized, useI18n } from "../i18n/index.js";
import "../css/team.css";

/* Scrolling amber strip of what the team covers, set at a slight angle */
function TeamStrip() {
  const { t } = useI18n();
  const DISCIPLINES = t.home.team.disciplines;
  return (
    <div className="team-strip" aria-hidden="true">
      <div className="team-strip__track">
        {[0, 1].map((copy) => (
          <ul key={copy}>
            {DISCIPLINES.map((d) => (
              <li key={`${copy}-${d}`}>
                {d}
                <svg viewBox="0 0 24 24" focusable="false">
                  <path d="M12 3 C 11.5 8, 12.5 16, 12 21 M4 8 C 9 10, 15 14, 20 16 M20 7 C 15 10, 9 14, 4 17" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

const EXECUTIVES = [
  {
    name: "Mustafa Irfan",
    role: "Founder & CEO",
    image: "/assets/team/color/mustafa-irfan.webp",
    description: "Product direction, strategy and client partnerships.",
  },
  {
    name: "Abdullah Tahir",
    role: "Co-Founder & CTO",
    image: "/assets/team/color/abdullah-tahir.webp",
    description: "Technical architecture and engineering delivery.",
  },
  {
    name: "Ali Shayan",
    role: "Head of Engineering",
    image: "/assets/team/color/ali-shayan.webp",
    description: "Engineering standards, systems and product quality.",
  },
  {
    name: "Abdullah Omer",
    role: "Chief Operating Officer",
    image: "/assets/team/color/abdullah-omer.webp",
    description: "Operations, delivery planning and team coordination.",
  },
];

const ENGINEERING = [
  {
    name: "Farheen",
    role: "Lead Backend Engineer",
    image: "/assets/team/color/farheen.webp",
    description: "Backend systems, APIs and reliable data services.",
  },
  {
    name: "Shahmeer Ali",
    role: "AI/ML Engineer",
    image: "/assets/team/color/shahmeer-ali.webp",
    description: "Machine learning systems, intelligent automation and applied AI solutions.",
  },
  {
    name: "Zile Hasnain",
    role: "Software Engineer",
    image: "/assets/team/color/zile-hasnain.webp",
    description: "Web products, interfaces and application engineering.",
  },
  {
    name: "Shahroze Afaq",
    role: "Cyber Security Engineer",
    image: "/assets/team/color/shahroze-afaq.webp",
    description: "Security reviews, hardening and resilient infrastructure.",
  },
  {
    name: "Salman Asad",
    role: "Full-stack Engineer Intern",
    image: "/assets/team/color/salman-asad.webp",
    description: "Full-stack development, product interfaces and application engineering.",
  },
  {
    name: "Jaisha Muhammad",
    role: "Social Media Intern",
    image: "/assets/team/color/jaisha-muhammad.webp",
    description: "Social content, community communication and digital brand support.",
  },
  {
    name: "Zarnab",
    role: "Software Engineer Intern",
    image: "/assets/team/color/zarnab.webp",
    description: "Application development, interface implementation and engineering support.",
  },
  {
    name: "Faryal",
    role: "React Native & Flutter Intern",
    image: "/assets/team/color/faryal.webp",
    description: "React Native and Flutter development for cross-platform mobile products.",
  },
];

const TEAM = [...EXECUTIVES, ...ENGINEERING];

/* Details reveal on mouse hover. Mobile keeps the portrait unobstructed and
   places the name and role beneath it. */
function Profile({ member: base, index = 0 }) {
  const { t } = useI18n();
  // Roles and descriptions are translated by name (people); names never are.
  const member = localized(base, t.people?.[base.name]);
  return (
    <article className="team-card reveal" style={{ "--reveal-delay": `${index * 80}ms` }}>
      <div className="team-card__portrait">
        <img className="team-card__image" src={member.image} alt={member.name} loading="lazy" decoding="async" />
        <div className="team-card__body">
          <h3>{member.name}</h3>
          <p className="team-card__role">{member.role}</p>
          <p className="team-card__description">{member.description}</p>
        </div>
      </div>
    </article>
  );
}

export default function Team({ heading: Heading = "h2" }) {
  const { t } = useI18n();
  const tm = t.home.team;
  return (
    <section id="team" className="band team">
      <TeamStrip />
      <div className="shell">
        <header className="sec-head team__head">
          <Heading className="display h2">
            <Rich text={tm.title} />
          </Heading>
          <p className="lede team__intro">
            {tm.intro}
          </p>
        </header>

        <div className="team__group team__group--first">
          <p className="team__group-label">{tm.label}</p>
          <div className="team__grid team__grid--engineering">
            {TEAM.map((member, index) => <Profile key={member.name} member={member} index={index} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
