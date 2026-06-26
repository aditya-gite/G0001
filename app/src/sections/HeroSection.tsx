import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { useThreeScene } from '../hooks/useThreeScene';

export function HeroSection() {
  const canvasRef = useThreeScene();
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate heading lines
      const lines = headingRef.current?.querySelectorAll('.hero-line');
      if (lines) {
        gsap.from(lines, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          stagger: 0.15,
          delay: 0.3,
        });
      }

      // Animate subtitle
      gsap.from(subtitleRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 0.9,
      });

      // Animate CTA buttons
      gsap.from(ctaRef.current, {
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        delay: 1.1,
      });

      // Animate eyebrow
      gsap.from('.hero-eyebrow', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        ease: 'power3.out',
        delay: 0.1,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative w-full min-h-screen flex items-center overflow-hidden"
      style={{ background: '#111111' }}
    >
      {/* 3D Canvas - positioned on right side */}
      <div
        className="absolute top-0 right-0 w-full lg:w-[45%] h-full"
        style={{ zIndex: 1 }}
      >
        <canvas
          ref={canvasRef}
          className="w-full h-full block"
          aria-hidden="true"
          role="presentation"
          style={{ opacity: 0.7 }}
        />
      </div>

      {/* Gradient overlay for smooth transition */}
      <div
        className="absolute top-0 left-0 w-[60%] h-full pointer-events-none hidden lg:block"
        style={{
          background: 'linear-gradient(to right, #111111 40%, transparent 100%)',
          zIndex: 2,
        }}
      />

      {/* Content - left side */}
      <div
        className="relative w-full max-w-[1440px] mx-auto px-6 lg:px-20 py-32 lg:py-0"
        style={{ zIndex: 3 }}
      >
        <div className="max-w-2xl">
          {/* Eyebrow */}
          <p
            className="hero-eyebrow text-xs font-medium uppercase tracking-[0.12em] mb-6"
            style={{
              color: '#00d4ff',
              animation: 'neonPulseText 2s ease-in-out infinite',
            }}
          >
            MHT-CET · JEE · NEET
          </p>

          {/* Heading */}
          <div ref={headingRef} className="mb-8">
            <h1
              className="text-[clamp(48px,10vw,140px)] font-light leading-[0.9] tracking-[-0.02em]"
              style={{
                color: '#f1f1f1',
                textShadow: '0 0 40px rgba(0, 0, 0, 0.8)',
              }}
            >
              <span className="hero-line block">Your</span>
              <span className="hero-line block">Bright</span>
              <span className="hero-line block">Future</span>
            </h1>
          </div>

          {/* Subtitle */}
          <p
            ref={subtitleRef}
            className="text-base lg:text-lg leading-relaxed mb-10 max-w-lg"
            style={{
              color: 'rgba(241, 241, 241, 0.5)',
              textShadow: '0 0 20px rgba(0, 0, 0, 0.6)',
            }}
          >
            Y.N Classes — Where aspirants become achievers. State-of-the-art
            coaching for Maharashtra's competitive examinations.
          </p>

          {/* CTA Buttons */}
          <div ref={ctaRef} className="flex flex-wrap gap-4">
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center px-10 py-4 rounded-lg bg-[#00d4ff] text-[#111111] font-medium text-base neon-pulse-glow transition-transform duration-200 hover:scale-105"
            >
              Enroll Now
            </a>
            <a
              href="#courses"
              onClick={(e) => {
                e.preventDefault();
                document.querySelector('#courses')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center justify-center px-10 py-4 rounded-lg border border-[rgba(241,241,241,0.2)] text-[#f1f1f1] font-medium text-base transition-all duration-200 hover:border-[#00d4ff] hover:text-[#00d4ff]"
            >
              Explore Courses
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
