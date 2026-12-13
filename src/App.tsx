import { MotionConfig } from "framer-motion";
import { ScrollBackgroundCanvas } from "./components/ScrollBackgroundCanvas";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Education } from "./components/Education";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen text-zinc-100">
        <ScrollBackgroundCanvas />
        <div className="relative z-10">
          <Navbar />
          <main>
            <Hero />
            <About />
            <Skills />
            <Projects />
            <Education />
            <Contact />
          </main>
          <Footer />
        </div>
      </div>
    </MotionConfig>
  );
}

export default App;
