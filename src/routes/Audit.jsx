import { FiArrowUpRight } from "../icons.jsx";
import EnquirySheet, { Slip } from "../components/EnquirySheet";
import FaqList from "../components/FaqList";
import { LeafNum, LeafSection } from "../components/Leaf";
import { AUDIT_HOURS, AUDIT_TASKS, AUDIT_TOOLS } from "../data/enquiry";
import { useI18n } from "../i18n/index.js";
import Rich from "../i18n/Rich";
import { scrollToId } from "../site";
import "../css/service-page.css";

export default function Audit() {
  const { locale, t } = useI18n();
  const a = t.audit;
  // Answers are sent in English (the server checks them) and shown translated.
  const show = (o) => t.options[o] ?? o;
  // German nouns keep their capital letter inside a sentence.
  const inSentence = (o) => (locale === "de" ? show(o) : show(o).toLocaleLowerCase(locale));

  const questions = [
    { name: "tasks", title: "Which jobs eat your week?", label: a.qTasks, hint: a.circleAny, options: AUDIT_TASKS, multi: true },
    { name: "hours", title: "How many hours a week do they take, all together?", label: a.qHours, options: AUDIT_HOURS.map((h) => h.label) },
    { name: "tools", title: "What do you use today?", label: a.qTools, hint: a.circleAny, options: AUDIT_TOOLS, multi: true },
  ];

  const write = ({ tasks, hours, tools }) => {
    const yearly = AUDIT_HOURS.find((h) => h.label === hours)?.yearly;
    return (
      <>
        <Slip text={a.write} values={{ tasks: tasks.map(inSentence).join(t.comma) || a.ourWork }} />
        {yearly && <Slip text={a.writeHours} values={{ hours: inSentence(hours), yearly: a.yearly[yearly] ?? yearly }} />}
        {tools.length > 0 && <Slip text={a.writeTools} values={{ tools: tools.map(show).join(t.comma) }} />}
      </>
    );
  };

  return (
    <div className="leaf service-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">{a.label}</p>
          <h1 className="display leaf__title">
            <Rich text={a.title} />
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">{a.lede}</p>
          </div>
          <div className="leaf__actions">
            <a
              href="#brief"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#brief");
              }}>
              {a.cta} <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </header>

        <EnquirySheet
          label={a.sheetLabel}
          title={a.sheetTitle}
          questions={questions}
          write={write}
          display={show}
          kind="audit"
          subject="Free automation audit"
          foot={a.foot}
        />

        <LeafSection id="plan" label={a.planLabel} title={a.planTitle}>
          <ol className="leaf-list">
            {a.plan.map((item, i) => (
              <li key={i}>
                <LeafNum>{i + 1}</LeafNum>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection id="questions" label={a.faqLabel} title={a.faqTitle}>
          <FaqList items={a.faqs} headingLevel={3} />
        </LeafSection>
      </div>
    </div>
  );
}
