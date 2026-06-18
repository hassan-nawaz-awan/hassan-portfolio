import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Stats from "./components/Stats";
import About from "./components/About";
import Research from "./components/Research";
import Publications from "./components/Publications";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Conferences from "./components/Conferences";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import MolecularBackground from "./components/MolecularBackground";

export default function Home() {
  return (
    <main className="relative min-h-screen bg-white dark:bg-[#020818] transition-colors duration-300">
      {/* Animated molecular background */}
      <MolecularBackground />

      {/* Navigation */}
      <Navigation />

      {/* Page sections */}
      <Hero />
      <Stats />
      <About />
      <Research />
      <Publications />
      <Education />
      <Experience />
      <Skills />
      <Conferences />
      <Contact />
      <Footer />
    </main>
  );
}
