import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const images = [
  { src: '/images/img-2.jpg', alt: 'Smart classroom', span: 'tall' },
  { src: '/images/img-5.jpg', alt: 'Student group study', span: 'wide' },
  { src: '/images/img-8.jpg', alt: 'Lab session', span: 'square' },
  { src: '/images/img-9.jpg', alt: 'Award ceremony', span: 'wide' },
  { src: '/images/img-10.jpg', alt: 'Campus exterior', span: 'tall' },
  { src: '/images/img-11.jpg', alt: 'Certificate ceremony', span: 'square' },
  { src: '/images/img-12.jpg', alt: 'Library', span: 'wide' },
  { src: '/images/img-7.jpg', alt: 'Study pod', span: 'tall' },
];

export function GallerySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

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

      // Gallery images reveal
      const items = gridRef.current?.querySelectorAll('.gallery-item');
      if (items) {
        gsap.from(items, {
          y: 40,
          opacity: 0,
          duration: 0.8,
          ease: 'power2.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: gridRef.current,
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
      id="gallery"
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
            Our Campus
          </p>
          <h2 className="animate-in text-[clamp(32px,5vw,56px)] font-light leading-[0.95] tracking-[-0.02em]">
            Gallery
          </h2>
        </div>

        {/* Masonry Grid */}
        <div ref={gridRef} className="columns-1 md:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((image, index) => (
            <div
              key={index}
              className={`gallery-item break-inside-avoid rounded-lg overflow-hidden cursor-pointer group ${
                image.span === 'tall' ? 'aspect-[3/4]' : ''
              } ${image.span === 'wide' ? 'aspect-[16/9]' : ''} ${
                image.span === 'square' ? 'aspect-square' : ''
              }`}
            >
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                loading="lazy"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
