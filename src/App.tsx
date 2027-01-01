import { MotionConfig } from "framer-motion";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Overlay } from "./components/Overlay";
import { showProjects } from "./data/projects";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Experience } from "./sections/Experience";
import { Hero } from "./sections/Hero";
import { Projects } from "./sections/Projects";
import { Services } from "./sections/Services";
import { Skills } from "./sections/Skills";
import { TechMarquee } from "./sections/TechMarquee";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        onClick={(e) => {
          e.preventDefault();
          document.getElementById("about")?.scrollIntoView();
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:bg-panel focus:p-3"
      >
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <TechMarquee />
        <About />
        <Skills />
        <Experience />
        {showProjects && <Projects />}
        <Services />
        <Contact />
      </main>
      <Footer />
      <Overlay />
    </MotionConfig>
  );
}
