import { useLocation } from "react-router-dom";
import { BUDGETS, NOT_SURE, TIMINGS, needsFor } from "../data/enquiry";
import EnquirySheet, { Written } from "./EnquirySheet";

/** The enquiry on each service page. */
export default function ServiceBrief({ service }) {
  const { state } = useLocation();
  const options = needsFor(service.slug);
  // A journal post can link here with an answer already circled.
  const preset = options.includes(state?.need) ? { name: "needs", value: state.need } : undefined;

  const write = ({ needs, timing, budget }) => {
    const specific = needs.filter((n) => n !== NOT_SURE);
    return (
      <>
        Hi Divlynx, I need help with <Written>{specific.join(", ") || service.name}</Written>.
        {needs.includes(NOT_SURE) && <> Please <Written>help me choose</Written>.</>}
        {timing === "Just exploring" && <> I am <Written>just exploring</Written> for now.</>}
        {timing && timing !== "Just exploring" && <> I would like to start <Written>{timing.toLowerCase()}</Written>.</>}
        {budget && <> My budget is <Written>{budget.toLowerCase()}</Written>.</>}
      </>
    );
  };

  return (
    <EnquirySheet
      label="no long form"
      title="Circle what fits. We will write back."
      questions={[
        { name: "needs", title: "What do you need?", hint: "circle any", options, multi: true, exclusive: NOT_SURE },
        { name: "timing", title: "When would you like to start?", options: TIMINGS },
        { name: "budget", title: "Budget in mind?", hint: "optional", options: BUDGETS },
      ]}
      write={write}
      kind="service"
      extra={{ service: service.slug }}
      subject={service.name}
      foot="Free, no obligation. We reply within one working day."
      preset={preset}
    />
  );
}
