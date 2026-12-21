import { FiArrowUpRight } from "../icons.jsx";
import EnquirySheet, { Written } from "../components/EnquirySheet";
import FaqList from "../components/FaqList";
import Scribble from "../components/Scribble";
import { LeafNum, LeafSection } from "../components/Leaf";
import { AUDIT_HOURS, AUDIT_TASKS, AUDIT_TOOLS } from "../data/enquiry";
import { scrollToId } from "../site";
import "../css/service-page.css";

const QUESTIONS = [
  { name: "tasks", title: "Which jobs eat your week?", hint: "circle any", options: AUDIT_TASKS, multi: true },
  { name: "hours", title: "How many hours a week do they take, all together?", options: AUDIT_HOURS.map((h) => h.label) },
  { name: "tools", title: "What do you use today?", hint: "circle any", options: AUDIT_TOOLS, multi: true },
];

const PLAN = [
  { title: "What to automate first", body: "The jobs worth starting with, in order, and why." },
  { title: "How it could work", body: "The steps for each one, and how it would fit the tools you already use." },
  { title: "A rough cost", body: "A price range for building it, and any running costs to expect." },
  { title: "What to leave alone", body: "Jobs that are better kept with a person, or that a simple setting could fix." },
];

const FAQS = [
  { q: "Is the audit really free?", a: "Yes. There is no charge and no obligation. If you want us to build something afterwards, we agree a written scope and price first." },
  { q: "Do I have to join a call?", a: "No. We can do it all by email or WhatsApp. We may send a question or two if something is unclear." },
  { q: "Do you need access to our systems?", a: "No. Your answers are enough for the audit. Please do not send passwords or customer records." },
];

const write = ({ tasks, hours, tools }) => {
  const yearly = AUDIT_HOURS.find((h) => h.label === hours)?.yearly;
  return (
    <>
      Hi Divlynx, please audit <Written>{tasks.join(", ").toLowerCase() || "our repeat work"}</Written>.
      {yearly && <> It takes us {hours.toLowerCase()} a week. That is <Written>{yearly}</Written> hours a year!</>}
      {tools.length > 0 && <> We use <Written>{tools.join(", ")}</Written>.</>}
    </>
  );
};

export default function Audit() {
  return (
    <div className="leaf service-page">
      <div className="shell">
        <header className="leaf__intro">
          <p className="leaf__label">free, no call needed</p>
          <h1 className="display leaf__title">
            A free automation audit, <Scribble variant="underline">in writing</Scribble>.
          </h1>
          <div className="leaf__intro-foot">
            <p className="lede">
              Not ready for a call? Tell us where the hours go. We will write back with what to
              automate first, what it could cost and what to leave alone.
            </p>
          </div>
          <div className="leaf__actions">
            <a
              href="#brief"
              className="btn btn--primary"
              onClick={(e) => {
                e.preventDefault();
                scrollToId("#brief");
              }}>
              Get my free audit <FiArrowUpRight aria-hidden />
            </a>
          </div>
        </header>

        <EnquirySheet
          label="takes about a minute"
          title="Circle where the hours go."
          questions={QUESTIONS}
          write={write}
          kind="audit"
          subject="Free automation audit"
          foot="Free, no call needed. Yearly hours assume 50 working weeks."
        />

        <LeafSection id="plan" label="what you get" title="A short plan you can use with or without us">
          <ol className="leaf-list">
            {PLAN.map((item, i) => (
              <li key={item.title}>
                <LeafNum>{i + 1}</LeafNum>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </LeafSection>

        <LeafSection id="questions" label="good to know" title="Common questions">
          <FaqList items={FAQS} headingLevel={3} />
        </LeafSection>
      </div>
    </div>
  );
}
