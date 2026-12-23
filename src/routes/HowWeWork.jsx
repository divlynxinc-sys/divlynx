import Solved from "../components/Solved";
import Process from "../components/Process";

/** The home page's "solved" and "process" sections as a page: phones link here instead of showing them. */
export default function HowWeWork() {
  return (
    <div className="section-page">
      <Solved heading="h1" />
      <Process />
    </div>
  );
}
