import { useLocation } from "react-router-dom";
import { BUDGETS, NOT_SURE, TIMINGS, needsFor } from "../data/enquiry";
import { findService } from "../data/services";
import { useI18n } from "../i18n/index.js";
import EnquirySheet, { Slip } from "./EnquirySheet";

/**
 * The enquiry on each service page. `service` is the page's (translated)
 * service; what gets sent stays in English so the server can check it.
 */
export default function ServiceBrief({ service }) {
  const { state } = useLocation();
  const { locale, t } = useI18n();
  const s = t.sheet;
  const options = needsFor(service.slug);
  // A journal post can link here with an answer already circled.
  const preset = options.includes(state?.need) ? { name: "needs", value: state.need } : undefined;

  // English need -> its translated title, by position in the service's list.
  const english = findService(service.slug)?.includes ?? [];
  const needLabels = Object.fromEntries(english.map((item, i) => [item.title, service.includes[i]?.title ?? item.title]));
  const show = (o) => needLabels[o] ?? t.options[o] ?? o;
  const inSentence = (o) => (locale === "de" ? show(o) : show(o).toLocaleLowerCase(locale));

  const write = ({ needs, timing, budget }) => {
    const specific = needs.filter((n) => n !== NOT_SURE);
    return (
      <>
        <Slip text={s.write} values={{ needs: specific.map(show).join(t.comma) || service.name }} />
        {needs.includes(NOT_SURE) && <Slip text={s.writeChoose} values={{ help: s.helpChoose }} />}
        {timing === "Just exploring" && <Slip text={s.writeExploring} values={{ exploring: s.exploring }} />}
        {timing && timing !== "Just exploring" && <Slip text={s.writeStart} values={{ timing: inSentence(timing) }} />}
        {budget && <Slip text={s.writeBudget} values={{ budget: inSentence(budget) }} />}
      </>
    );
  };

  return (
    <EnquirySheet
      label={s.label}
      title={s.title}
      questions={[
        { name: "needs", title: "What do you need?", label: s.qNeeds, hint: t.audit.circleAny, options, multi: true, exclusive: NOT_SURE },
        { name: "timing", title: "When would you like to start?", label: s.qTiming, options: TIMINGS },
        { name: "budget", title: "Budget in mind?", label: s.qBudget, hint: s.optional, options: BUDGETS },
      ]}
      write={write}
      display={show}
      kind="service"
      extra={{ service: service.slug }}
      subject={findService(service.slug)?.name ?? service.name}
      foot={s.foot}
      preset={preset}
    />
  );
}
