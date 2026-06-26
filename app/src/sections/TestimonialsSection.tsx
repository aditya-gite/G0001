import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Quote } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote:
      "Y.N Classes changed my life. The faculty's dedication and the personalized attention I received helped me crack NEET with a top 200 rank.",
    name: 'Ananya Patil',
    exam: 'NEET 2024',
  },
  {
    quote:
      'The mock test series and detailed analytics helped me identify my weak areas. I improved my score by 40% in just 3 months.',
    name: 'Vikram Joshi',
    exam: 'JEE Mains 2024',
  },
  {
    quote:
      'Smart classrooms with digital boards made complex concepts so much easier. The best coaching experience I\'ve ever had.',
    name: 'Sanya Mehta',
    exam: 'MHT-CET 2024',
  },
  {
    quote:
      'The doubt-solving sessions were a game-changer. No question was too small, and the faculty was always available.',
    name: 'Rohan Desai',
    exam: 'JEE Advanced 2024',
  },
  {
    quote:
      'I joined the crash course and it was incredibly well-structured. Covered the entire syllabus with time to spare for revision.',
    name: 'Neha Reddy',
    exam: 'NEET 2024',
  },
  {
    quote:
      'From foundation batch to final exams, Y.N Classes was with me every step. Their holistic approach made all the difference.',
    name: 'Kunal Shah',
    exam: 'MHT-CET 2024',
  },
];

export function TestimonialsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const carouselRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const dragStartX = useRef(0);
  const scrollStartX = useRef(0);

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

      // Cards entrance
      const cards = carouselRef.current?.querySelectorAll('.testimonial-card');
      if (cards) {
        gsap.from(cards, {
          x: 60,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: carouselRef.current,
            start: 'top 85%',
            once: true,
          },
        });
      }
    }, sectionRef);

    // Auto-scroll
    let autoScrollId: number;
    const carousel = carouselRef.current;

    function autoScroll() {
      if (carousel && !isDragging) {
        carousel.scrollLeft += 0.5;
        // Reset when reaching end
        if (
          carousel.scrollLeft >=
          carousel.scrollWidth - carousel.clientWidth
        ) {
          carousel.scrollLeft = 0;
        }
      }
      autoScrollId = requestAnimationFrame(autoScroll);
    }
    autoScrollId = requestAnimationFrame(autoScroll);

    return () => {
      ctx.revert();
      cancelAnimationFrame(autoScrollId);
    };
  }, [isDragging]);

  // Drag handlers
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    dragStartX.current = e.pageX - (carouselRef.current?.offsetLeft || 0);
    scrollStartX.current = carouselRef.current?.scrollLeft || 0;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !carouselRef.current) return;
    e.preventDefault();
    const x = e.pageX - (carouselRef.current.offsetLeft || 0);
    const walk = (x - dragStartX.current) * 2;
    carouselRef.current.scrollLeft = scrollStartX.current - walk;
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <section
      ref={sectionRef}
      id="testimonials"
      className="relative w-full py-32 lg:py-40 overflow-hidden"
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
            Student Stories
          </p>
          <h2 className="animate-in text-[clamp(32px,5vw,56px)] font-light leading-[0.95] tracking-[-0.02em]">
            What Our Students Say
          </h2>
        </div>
      </div>

      {/* Carousel - extends beyond container */}
      <div
        ref={carouselRef}
        className="flex gap-6 overflow-x-auto cursor-grab active:cursor-grabbing px-6 lg:px-20 pb-4"
        style={{
          scrollbarWidth: 'none',
          msOverflowStyle: 'none',
          WebkitOverflowScrolling: 'touch',
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="testimonial-card flex-shrink-0 w-[340px] lg:w-[400px] glass-card rounded-xl p-8 select-none"
          >
            {/* Quote Icon */}
            <Quote
              size={32}
              style={{ color: '#00d4ff' }}
              className="mb-4"
            />

            {/* Quote Text */}
            <p
              className="text-base leading-relaxed mb-6"
              style={{ color: 'rgba(241, 241, 241, 0.8)' }}
            >
              "{testimonial.quote}"
            </p>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-medium"
                style={{
                  background: 'rgba(0, 212, 255, 0.2)',
                  color: '#00d4ff',
                }}
              >
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p className="text-[#f1f1f1] font-medium text-base">
                  {testimonial.name}
                </p>
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                >
                  {testimonial.exam}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
