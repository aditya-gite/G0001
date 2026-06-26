import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Left column entrance
      gsap.from(leftRef.current, {
        x: -40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });

      // Right column entrance
      gsap.from(rightRef.current, {
        x: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full py-32 lg:py-40"
      style={{ background: '#1a1a1a' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
          {/* Left Column - Contact Info */}
          <div ref={leftRef} className="lg:w-1/2">
            <p
              className="text-xs font-medium uppercase tracking-[0.12em] mb-4"
              style={{
                color: '#00d4ff',
                animation: 'neonPulseText 2s ease-in-out infinite',
              }}
            >
              Get in Touch
            </p>
            <h2 className="text-[clamp(32px,5vw,56px)] font-light leading-[0.95] tracking-[-0.02em] mb-4">
              Start Your Journey
            </h2>
            <p
              className="text-base leading-relaxed mb-10"
              style={{ color: 'rgba(241, 241, 241, 0.5)' }}
            >
              Ready to take the first step towards your dream college? Contact
              us for a free counseling session and demo class.
            </p>

            {/* Contact Details */}
            <div className="space-y-6 mb-10">
              <div className="flex items-start gap-4">
                <MapPin
                  size={20}
                  style={{ color: '#00d4ff' }}
                  className="flex-shrink-0 mt-0.5"
                />
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: 'rgba(241, 241, 241, 0.7)' }}
                >
                  Y.N Classes, 45 Fergusson College Road, Pune, Maharashtra
                  411004
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Phone
                  size={20}
                  style={{ color: '#00d4ff' }}
                  className="flex-shrink-0"
                />
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.7)' }}
                >
                  +91 98765 43210
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Mail
                  size={20}
                  style={{ color: '#00d4ff' }}
                  className="flex-shrink-0"
                />
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.7)' }}
                >
                  info@ynclasses.in
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Clock
                  size={20}
                  style={{ color: '#00d4ff' }}
                  className="flex-shrink-0"
                />
                <p
                  className="text-sm"
                  style={{ color: 'rgba(241, 241, 241, 0.7)' }}
                >
                  Mon–Sat: 8:00 AM – 8:00 PM
                </p>
              </div>
            </div>

            {/* Map Embed */}
            <div className="rounded-lg overflow-hidden" style={{ height: '300px' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3783.246!2d73.84!3d18.52!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTjCsDMxJzEyLjAiTiA3M8KwNTAnMjQuMCJF!5e0!3m2!1sen!2sin!4v1"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'grayscale(100%) invert(90%)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Y.N Classes Location"
              />
            </div>
          </div>

          {/* Right Column - Contact Form */}
          <div ref={rightRef} className="lg:w-1/2">
            <form
              className="space-y-5"
              onSubmit={(e) => e.preventDefault()}
            >
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-4 rounded-md text-base text-[#f1f1f1] placeholder-[rgba(241,241,241,0.3)] outline-none transition-all duration-200 focus:border-[#00d4ff]"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#00d4ff';
                    e.currentTarget.style.boxShadow =
                      '0 0 5px rgba(0, 212, 255, 0.4), 0 0 15px rgba(0, 212, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-4 rounded-md text-base text-[#f1f1f1] placeholder-[rgba(241,241,241,0.3)] outline-none transition-all duration-200"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#00d4ff';
                    e.currentTarget.style.boxShadow =
                      '0 0 5px rgba(0, 212, 255, 0.4), 0 0 15px rgba(0, 212, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
              <div>
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-4 rounded-md text-base text-[#f1f1f1] placeholder-[rgba(241,241,241,0.3)] outline-none transition-all duration-200"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#00d4ff';
                    e.currentTarget.style.boxShadow =
                      '0 0 5px rgba(0, 212, 255, 0.4), 0 0 15px rgba(0, 212, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
              <div>
                <select
                  className="w-full px-4 py-4 rounded-md text-base text-[#f1f1f1] outline-none transition-all duration-200 appearance-none cursor-pointer"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#00d4ff';
                    e.currentTarget.style.boxShadow =
                      '0 0 5px rgba(0, 212, 255, 0.4), 0 0 15px rgba(0, 212, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                  defaultValue=""
                >
                  <option value="" disabled className="bg-[#1a1a1a]">
                    Select Course
                  </option>
                  <option value="mht-cet" className="bg-[#1a1a1a]">
                    MHT-CET
                  </option>
                  <option value="jee-mains" className="bg-[#1a1a1a]">
                    JEE Mains
                  </option>
                  <option value="jee-advanced" className="bg-[#1a1a1a]">
                    JEE Advanced
                  </option>
                  <option value="neet" className="bg-[#1a1a1a]">
                    NEET
                  </option>
                  <option value="foundation" className="bg-[#1a1a1a]">
                    Foundation
                  </option>
                  <option value="crash" className="bg-[#1a1a1a]">
                    Crash Course
                  </option>
                </select>
              </div>
              <div>
                <textarea
                  placeholder="Your Message"
                  rows={4}
                  className="w-full px-4 py-4 rounded-md text-base text-[#f1f1f1] placeholder-[rgba(241,241,241,0.3)] outline-none transition-all duration-200 resize-none"
                  style={{
                    background: 'rgba(255, 255, 255, 0.04)',
                    border: '1px solid rgba(255, 255, 255, 0.1)',
                  }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = '#00d4ff';
                    e.currentTarget.style.boxShadow =
                      '0 0 5px rgba(0, 212, 255, 0.4), 0 0 15px rgba(0, 212, 255, 0.3)';
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                    e.currentTarget.style.boxShadow = 'none';
                  }}
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded-lg bg-[#00d4ff] text-[#111111] font-medium text-base neon-pulse-glow transition-transform duration-200 hover:scale-[1.02]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
