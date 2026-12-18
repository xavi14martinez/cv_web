import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Experience from "./components/Experience/Experience";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import Projects from "./components/Projects/Projects";
import Contact from "./components/Contact/Contact";
import Footer from "./components/Footer/Footer";
import TechnicalLeadership from "./components/TechnicalLeadership/TechnicalLeadership";
import AIAssistant from "./components/AIAssistant/AIAssistant";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <TechnicalLeadership />
        <Skills />
        <Education />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <AIAssistant />
    </>
  );
}
