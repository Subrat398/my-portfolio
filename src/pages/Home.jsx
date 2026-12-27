import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Projects from '../components/sections/Projects';
import Training from '../components/sections/Training';
import Education from '../components/sections/Education';
import Certifications from '../components/sections/Certifications';
import Contact from '../components/sections/Contact';

export default function Home({ onOpenResume }) {
  const location = useLocation();

  useEffect(() => {
    const scrollTarget =
      location.state?.scrollTo ||
      (location.hash ? location.hash.replace('#', '') : '');

    if (!scrollTarget) return;

    const timer = window.setTimeout(() => {
      const el = document.getElementById(scrollTarget);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);

    return () => window.clearTimeout(timer);
  }, [location]);

  return (
    <>
      <Hero onOpenResume={onOpenResume} />
      <About />
      <Skills />
      <Projects />
      <Training />
      <Education />
      <Certifications />
      <Contact />
    </>
  );
}
