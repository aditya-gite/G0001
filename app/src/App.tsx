import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { HeroSection } from './sections/HeroSection';
import { AboutSection } from './sections/AboutSection';
import { CoursesSection } from './sections/CoursesSection';
import { ResultsSection } from './sections/ResultsSection';
import { GallerySection } from './sections/GallerySection';
import { TestimonialsSection } from './sections/TestimonialsSection';
import { ContactSection } from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Initialize Lenis smooth scroll
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (!prefersReducedMotion) {
      const lenis = new Lenis({
        lerp: 0.1,
        smoothWheel: true,
      });

      // Store lenis instance on window for other components to access
      (window as any).__lenis = lenis;

      // Connect to GSAP
      lenis.on('scroll', ScrollTrigger.update);

      gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
      });

      gsap.ticker.lagSmoothing(0);

      return () => {
        lenis.destroy();
        delete (window as any).__lenis;
      };
    }
  }, []);

  return (
    <div className="relative min-h-screen" style={{ background: '#111111' }}>
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <CoursesSection />
        <ResultsSection />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
