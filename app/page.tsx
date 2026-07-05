// lokasi : app/page.tsx

import HeroSection from "./components/page/HeroSection";
import AboutMe from "./components/page/aboutpage";
import Experience from "./components/page/Experience";
import Projects from "./components/page/Projects";
import Certificates from "./components/page/Certificate";
import Contact from "./components/GetInTouch";


export default function Home() {
  return (
    <main>
      <section id="home" data-section="home">
        <HeroSection/>
      </section>
      <section id="about" data-section="about">
        <AboutMe/>
      </section>
      <section id="experience" data-section="experience">
        <Experience />
      </section>
      <section id="projects" data-section="projects">
        <Projects/>
      </section>
      <section id="certificates" data-section="certificates">
        <Certificates />
      </section>
      <section id="contact" data-section="contact">
        <Contact/>
      </section>

    </main>
  );
}
