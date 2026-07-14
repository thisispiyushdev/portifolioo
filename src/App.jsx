import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

import { Navbar } from './components/Navbar';
import { Hero } from './sections/Hero';
import { Experience } from './sections/Experience';
import { FullExperience } from './sections/FullExperience';
import { Skills } from './sections/Skills';
import { Achievements } from './sections/Achievements';
import { Contact } from './sections/Contact';

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      gestureDirection: 'vertical',
      smooth: true,
      mouseMultiplier: 1,
      smoothTouch: false,
      touchMultiplier: 2,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <div className="bg-background text-primary selection:bg-accent/30 selection:text-primary min-h-screen">
      <Navbar />
      <main className="border-x border-border max-w-[1400px] mx-auto bg-background">
        <Hero />
        <Experience />
        <FullExperience />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </div>
  );
}

export default App;
