import Hero from "../components/Hero";
import TrustStrip from "../components/TrustStrip";
import Solved from "../components/Solved";
import Services from "../components/Services";
import Process from "../components/Process";
import Work from "../components/Work";
import Testimonials from "../components/Testimonials";
import Team from "../components/Team";
import Contact from "../components/Contact";
import JournalTeaser from "../components/JournalTeaser";
import "../css/home.css";

/**
 * Sections render eagerly rather than mounting on scroll. Two reasons: in-page
 * anchors must exist the moment someone clicks a nav link, and the prerenderer
 * has to emit real content for crawlers.
 */
export default function Home() {
  return (
    <div className="home">
      <Hero />
      <TrustStrip />
      <Solved />
      <Services />
      <Process />
      <Work />
      <Testimonials />
      <Team />
      <JournalTeaser />
      <Contact />
    </div>
  );
}
