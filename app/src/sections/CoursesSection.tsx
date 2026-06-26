import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

const courses = [
  {
    title: 'MHT-CET',
    description: '2-Year Program · Physics, Chemistry, Maths, Biology · 500+ Hours',
    accent: '#00d4ff',
    span: 3,
    rowSpan: 2,
    image: '/images/img-2.jpg',
  },
  {
    title: 'JEE Mains',
    description: '2-Year Program · Physics, Chemistry, Mathematics · 600+ Hours',
    accent: '#00b4e6',
    span: 2,
    rowSpan: 1,
    image: '/images/img-6.jpg',
  },
  {
    title: 'NEET',
    description: '2-Year Program · Physics, Chemistry, Biology · 550+ Hours',
    accent: '#00d4ff',
    span: 4,
    rowSpan: 2,
    image: '/images/img-8.jpg',
  },
  {
    title: 'JEE Advanced',
    description: '1-Year Intensive · Physics, Chemistry, Mathematics · 400+ Hours',
    accent: '#0099cc',
    span: 2,
    rowSpan: 1,
    image: '/images/img-7.jpg',
  },
  {
    title: 'Foundation (8-10)',
    description: '3-Year Program · Science & Maths Foundation · 300+ Hours',
    accent: '#00d4ff',
    span: 3,
    rowSpan: 1,
    image: '/images/img-5.jpg',
  },
  {
    title: 'Crash Course',
    description: '6-Month Intensive · All Subjects · 250+ Hours',
    accent: '#00b4e6',
    span: 2,
    rowSpan: 1,
    image: '/images/img-12.jpg',
  },
  {
    title: 'Test Series',
    description: 'Full-Length Mock Exams · All Subjects · 100+ Tests',
    accent: '#0099cc',
    span: 4,
    rowSpan: 1,
    image: '/images/img-10.jpg',
  },
];

export function CoursesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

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

      // Card reveal with elastic
      const items = gridRef.current?.querySelectorAll('.course-item');
      if (items) {
        gsap.set(items, { scaleY: 0, transformOrigin: '50% 100%' });

        ScrollTrigger.batch(items, {
          onEnter: (batch) =>
            gsap.to(batch, {
              scaleY: 1,
              stagger: 0.05,
              ease: 'elastic.out(1, 0.8)',
              duration: 1.5,
              delay: 0.4,
            }),
          start: 'top 85%',
          once: true,
        });
      }
    }, sectionRef);

    // Scroll velocity grid effect
    let currentSkew = 0;
    let targetSkew = 0;
    const maxSkew = 1.0;
    const lerpFactor = 0.1;
    let rafId: number;

    // Get lenis instance from window (it will be set by App)
    const lenis = (window as any).__lenis as Lenis | undefined;

    function updateSkew() {
      if (lenis) {
        targetSkew = Math.min(
          Math.max(lenis.velocity * 0.005, -maxSkew),
          maxSkew
        );
      }
      currentSkew += (targetSkew - currentSkew) * lerpFactor;

      const items = gridRef.current?.querySelectorAll('.item-inner');
      if (items) {
        items.forEach((item) => {
          gsap.set(item, { scaleY: 1 - Math.abs(currentSkew * 0.3) });
        });
      }

      targetSkew *= 0.95;
      rafId = requestAnimationFrame(updateSkew);
    }
    updateSkew();

    return () => {
      ctx.revert();
      cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      id="courses"
      className="relative w-full py-32 lg:py-40"
      style={{ background: '#111111' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        {/* Header */}
        <div ref={headerRef} className="mb-16">
          <p
            className="animate-in text-xs font-medium uppercase tracking-[0.12em] mb-4"
            style={{
              color: '#00d4ff',
              animation: 'neonPulseText 2s ease-in-out infinite',
            }}
          >
            Our Programs
          </p>
          <h2 className="animate-in text-[clamp(32px,5vw,56px)] font-light leading-[0.95] tracking-[-0.02em] mb-4">
            Courses Designed for Success
          </h2>
          <p
            className="animate-in text-base leading-relaxed max-w-2xl"
            style={{ color: 'rgba(241, 241, 241, 0.5)' }}
          >
            Comprehensive coaching programs tailored for each competitive
            examination. Choose your path to excellence.
          </p>
        </div>

        {/* Bento Grid */}
        <div
          ref={gridRef}
          className="grid gap-2"
          style={{
            gridTemplateColumns: 'repeat(10, 1fr)',
            gridAutoRows: '9vw',
          }}
        >
          {courses.map((course, index) => (
            <div
              key={index}
              className={`course-item relative overflow-hidden rounded cursor-pointer transition-all duration-300 hover:-translate-y-1 ${
                course.span === 2 ? 'col-span-5 md:col-span-2' : ''
              } ${course.span === 3 ? 'col-span-5 md:col-span-3' : ''} ${
                course.span === 4 ? 'col-span-5 md:col-span-4' : ''
              } ${course.rowSpan === 2 ? 'row-span-2' : ''}`}
              style={{
                background: '#0a0a0a',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget;
                el.style.boxShadow = `0 0 20px ${course.accent}4d`;
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget;
                el.style.boxShadow = 'none';
              }}
            >
              <div className="item-inner w-full h-full">
                <div
                  className="w-full h-full bg-cover bg-center relative"
                  style={{ backgroundImage: `url(${course.image})` }}
                >
                  {/* Gradient overlay */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(to top, rgba(0,0,0,0.85) 0%, rgba(0,0,0,0.2) 50%, transparent 100%)',
                    }}
                  />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6">
                    <h3 className="text-[#f1f1f1] text-lg lg:text-2xl font-medium mb-1">
                      {course.title}
                    </h3>
                    <p
                      className="text-xs lg:text-sm leading-relaxed opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0"
                      style={{
                        color: 'rgba(241, 241, 241, 0.7)',
                      }}
                    >
                      {course.description}
                    </p>
                  </div>

                  {/* Hover description overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-4 lg:p-6 opacity-0 hover:opacity-100 transition-opacity duration-300">
                    <p
                      className="text-xs lg:text-sm leading-relaxed"
                      style={{ color: 'rgba(241, 241, 241, 0.7)' }}
                    >
                      {course.description}
                    </p>
                  </div>

                  {/* Accent border on hover */}
                  <div
                    className="absolute inset-0 border-2 border-transparent rounded transition-all duration-300 pointer-events-none"
                    style={{
                      borderColor: 'transparent',
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor =
                        course.accent;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLDivElement).style.borderColor =
                        'transparent';
                    }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
