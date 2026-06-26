import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const toppers = [
  {
    name: 'Rahul Sharma',
    exam: 'MHT-CET 2024',
    rank: 'AIR 47',
    college: 'COEP, Pune',
    image: '/images/img-3.jpg',
  },
  {
    name: 'Priya Deshmukh',
    exam: 'NEET 2024',
    rank: 'AIR 128',
    college: 'BJMC, Pune',
    image: '/images/img-4.jpg',
  },
  {
    name: 'Aryan Kulkarni',
    exam: 'JEE Mains 2024',
    rank: 'AIR 312',
    college: 'IIT Bombay',
    image: '/images/img-3.jpg',
  },
];

export function ResultsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header entrance
      const headerEls = headerRef.current?.querySelectorAll('.animate-in');
      if (headerEls) {
        gsap.from(headerEls, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }

      // Cards flip animation
      const cards = cardsRef.current?.querySelectorAll('.result-card');
      if (cards) {
        gsap.from(cards, {
          rotateY: -90,
          opacity: 0,
          duration: 1,
          ease: 'back.out(1.7)',
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="results"
      className="relative w-full py-32 lg:py-40"
      style={{ background: '#0a0a0a' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16">
          <p
            className="animate-in text-xs font-medium uppercase tracking-[0.12em] mb-4"
            style={{
              color: '#00d4ff',
              animation: 'neonPulseText 2s ease-in-out infinite',
            }}
          >
            Proven Results
          </p>
          <h2 className="animate-in text-[clamp(32px,5vw,56px)] font-light leading-[0.95] tracking-[-0.02em] mb-4">
            Our Toppers Speak for Us
          </h2>
          <p
            className="animate-in text-base leading-relaxed max-w-2xl mx-auto"
            style={{ color: 'rgba(241, 241, 241, 0.5)' }}
          >
            Every year, Y.N Classes students secure top ranks in MHT-CET, JEE,
            and NEET. Here are some of our recent achievers.
          </p>
        </div>

        {/* Result Cards Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-12"
        >
          {toppers.map((topper, index) => (
            <div
              key={index}
              className="result-card glass-card rounded-xl overflow-hidden transition-all duration-300 hover:-translate-y-2"
              style={{
                perspective: '1000px',
              }}
            >
              {/* Image */}
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={topper.image}
                  alt={topper.name}
                  className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(to top, rgba(10,10,10,0.9) 0%, transparent 60%)',
                  }}
                />
                {/* Rank Badge */}
                <div
                  className="absolute top-4 right-4 px-3 py-1.5 rounded-md text-xs font-medium"
                  style={{
                    background: 'rgba(0, 212, 255, 0.2)',
                    color: '#00d4ff',
                    border: '1px solid rgba(0, 212, 255, 0.3)',
                  }}
                >
                  {topper.rank}
                </div>
              </div>

              {/* Info */}
              <div className="p-6">
                <h3 className="text-[#f1f1f1] text-xl font-medium mb-1">
                  {topper.name}
                </h3>
                <p
                  className="text-sm mb-2"
                  style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                >
                  {topper.exam}
                </p>
                <div className="flex items-center gap-2">
                  <div
                    className="w-1.5 h-1.5 rounded-full"
                    style={{ background: '#00d4ff' }}
                  />
                  <p
                    className="text-sm"
                    style={{ color: 'rgba(241, 241, 241, 0.7)' }}
                  >
                    {topper.college}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector('#contact')
                ?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center justify-center px-8 py-3 rounded-lg border border-[rgba(241,241,241,0.2)] text-[#f1f1f1] text-sm font-medium transition-all duration-200 hover:border-[#00d4ff] hover:text-[#00d4ff]"
          >
            View All Results
          </a>
        </div>
      </div>
    </section>
  );
}
