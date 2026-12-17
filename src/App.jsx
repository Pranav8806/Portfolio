import AnimatedBackground from "./components/AnimatedBackground.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Achievements from "./components/Achievements.jsx";
import LeetCodeStats from "./components/LeetCodeStats.jsx";
import ProblemSolving from "./components/ProblemSolving.jsx";
import CurrentlyExploring from "./components/CurrentlyExploring.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";

export default function App() {
  return (
    <>
      <a href="#home" className="visually-hidden">
        Skip to content
      </a>
      <AnimatedBackground />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <LeetCodeStats />
        <ProblemSolving />
        <CurrentlyExploring />
        <Education />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
