import { ReactLenis } from 'lenis/react';
import { motion, useScroll, useTransform } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Skills from './components/Skills';
import Education from './components/Education';
import Contact from './components/Contact';
import CustomCursor from './components/CustomCursor';
import Footer from './components/Footer';
import BackgroundEffects from './components/BackgroundEffects';
import Preloader from './components/Preloader';

function App() {
  const { scrollYProgress } = useScroll();
  
  // Interpolating deep, high-end professional colors based on scroll progress
  // Deep Navy -> Dark Indigo -> Deep Midnight Blue -> Dark Teal -> Deep Slate
  const backgroundColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ["#0f172a", "#1e1b4b", "#020617", "#064e3b", "#0f172a"]
  );

  return (
    <>
      <Preloader />
      <ReactLenis root>
      <CustomCursor />
      <BackgroundEffects />
      <motion.div 
        style={{ backgroundColor }} 
        className="min-h-screen text-slate-300 font-sans selection:bg-purple-500 selection:text-white cursor-none md:cursor-none transition-colors duration-700"
      >
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <Projects />
          <Skills />
          <Education />
          <Contact />
        </main>
        <Footer />
      </motion.div>
    </ReactLenis>
    </>
  );
}

export default App;
