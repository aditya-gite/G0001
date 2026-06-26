import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Image entrance
      gsap.from(imageRef.current, {
        x: -60,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Text content stagger
      const textElements = contentRef.current?.querySelectorAll('.animate-in');
      if (textElements) {
        gsap.from(textElements, {
          y: 30,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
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
      id="about"
      className="relative w-full py-32 lg:py-40"
      style={{ background: '#111111' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left - Sticky Image */}
          <div
            ref={imageRef}
            className="lg:w-[40%] lg:sticky lg:top-32 lg:self-start"
          >
            <div className="relative overflow-hidden rounded-lg aspect-[3/4]">
              <img
                src="/images/img-1.jpg"
                alt="Student writing equations"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{
                  background:
                    'linear-gradient(to top, rgba(17,17,17,0.4) 0%, transparent 50%)',
                }}
              />
            </div>
          </div>

          {/* Right - Scrollable Content */}
          <div ref={contentRef} className="lg:w-[60%]">
            {/* Eyebrow */}
            <p
              className="animate-in text-xs font-medium uppercase tracking-[0.12em] mb-4"
              style={{
                color: '#00d4ff',
                animation: 'neonPulseText 2s ease-in-out infinite',
              }}
            >
              About Y.N Classes
            </p>

            {/* H2 */}
            <h2 className="animate-in text-[clamp(32px,5vw,56px)] font-light leading-[0.95] tracking-[-0.02em] mb-8">
              Pioneering Education Since 2010
            </h2>

            {/* Body paragraphs */}
            <p
              className="animate-in text-base leading-relaxed mb-6"
              style={{ color: 'rgba(241, 241, 241, 0.5)' }}
            >
              Y.N Classes was founded with a singular vision — to transform how
              students prepare for competitive exams. We combine traditional
              academic rigor with cutting-edge digital tools, creating an
              ecosystem where every student has the resources to excel. Our
              methodology is data-driven yet deeply personal, ensuring no learner
              is left behind.
            </p>

            <p
              className="animate-in text-base leading-relaxed mb-12"
              style={{ color: 'rgba(241, 241, 241, 0.5)' }}
            >
              With a team of 25+ expert faculty members, many of whom are former
              IITians and doctors, we bring firsthand experience of these
              competitive examinations. Our smart classrooms, adaptive testing
              platform, and personalized mentorship program have helped over
              5,000 students secure admissions in India's premier medical and
              engineering institutions.
            </p>

            {/* Stats Row */}
            <div className="animate-in flex flex-wrap gap-10 lg:gap-16 mb-12">
              <div>
                <p
                  className="text-[clamp(36px,4vw,56px)] font-light leading-none mb-1"
                  style={{ color: '#00d4ff' }}
                >
                  14+
                </p>
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                >
                  Years of Excellence
                </p>
              </div>
              <div>
                <p
                  className="text-[clamp(36px,4vw,56px)] font-light leading-none mb-1"
                  style={{ color: '#00d4ff' }}
                >
                  5,000+
                </p>
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                >
                  Students Trained
                </p>
              </div>
              <div>
                <p
                  className="text-[clamp(36px,4vw,56px)] font-light leading-none mb-1"
                  style={{ color: '#00d4ff' }}
                >
                  98%
                </p>
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                >
                  Success Rate
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#contact')
                  ?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="animate-in inline-flex items-center justify-center px-8 py-3 rounded-lg border border-[rgba(241,241,241,0.2)] text-[#f1f1f1] text-sm font-medium transition-all duration-200 hover:border-[#00d4ff] hover:text-[#00d4ff]"
            >
              Learn More About Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
