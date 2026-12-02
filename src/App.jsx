import { useState } from "react";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import About from "./components/About";
import WorkedWith from "./components/WorkedWith";
import Projects from "./components/Projects";
import ProjectModal from "./components/ProjectModal";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Life from "./components/Life";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [openProject, setOpenProject] = useState(null);

  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero />
        <WorkedWith />
        <About />
        <Projects onOpen={setOpenProject} />
        <Experience />
        <Skills />
        <Life />
        <Contact />
      </main>
      <Footer />
      {openProject && (
        <ProjectModal project={openProject} onClose={() => setOpenProject(null)} />
      )}
    </>
  );
}

export default App;
