import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Instagram,
  Facebook,
  Twitter,
  Youtube,
  Linkedin,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const quickLinks = [
  { label: 'Home', href: '#' },
  { label: 'About', href: '#about' },
  { label: 'Courses', href: '#courses' },
  { label: 'Results', href: '#results' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

const courseLinks = [
  { label: 'MHT-CET', href: '#courses' },
  { label: 'JEE', href: '#courses' },
  { label: 'NEET', href: '#courses' },
  { label: 'Foundation', href: '#courses' },
  { label: 'Crash Course', href: '#courses' },
  { label: 'Test Series', href: '#courses' },
];

const legalLinks = [
  { label: 'Privacy Policy', href: '#' },
  { label: 'Terms of Service', href: '#' },
  { label: 'Refund Policy', href: '#' },
];

const socialIcons = [
  { Icon: Instagram, href: '#', label: 'Instagram' },
  { Icon: Facebook, href: '#', label: 'Facebook' },
  { Icon: Twitter, href: '#', label: 'Twitter' },
  { Icon: Youtube, href: '#', label: 'Youtube' },
  { Icon: Linkedin, href: '#', label: 'LinkedIn' },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const columns = footerRef.current?.querySelectorAll('.footer-col');
      if (columns) {
        gsap.from(columns, {
          y: 20,
          opacity: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 90%',
            once: true,
          },
        });
      }
    }, footerRef);

    return () => ctx.revert();
  }, []);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    if (href === '#') return;
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={footerRef}
      className="relative w-full pt-20 lg:pt-24 pb-10"
      style={{ background: '#0a0a0a' }}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-20">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10 lg:gap-16 mb-16">
          {/* Brand Column */}
          <div className="footer-col col-span-2 md:col-span-1">
            <p
              className="text-[#f1f1f1] text-xl font-medium mb-3"
              style={{
                fontFamily: "'Anek Latin Variable', sans-serif",
              }}
            >
              Y.N CLASSES
            </p>
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'rgba(241, 241, 241, 0.5)' }}
            >
              Lighting the path to excellence.
            </p>
          </div>

          {/* Quick Links */}
          <div className="footer-col">
            <p className="text-[#f1f1f1] text-sm font-medium uppercase tracking-wider mb-4">
              Quick Links
            </p>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm transition-colors duration-200 hover:text-[#00d4ff]"
                    style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Courses */}
          <div className="footer-col">
            <p className="text-[#f1f1f1] text-sm font-medium uppercase tracking-wider mb-4">
              Courses
            </p>
            <ul className="space-y-3">
              {courseLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm transition-colors duration-200 hover:text-[#00d4ff]"
                    style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div className="footer-col">
            <p className="text-[#f1f1f1] text-sm font-medium uppercase tracking-wider mb-4">
              Legal
            </p>
            <ul className="space-y-3">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link.href)}
                    className="text-sm transition-colors duration-200 hover:text-[#00d4ff]"
                    style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="flex flex-col md:flex-row items-center justify-between gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255, 255, 255, 0.06)' }}
        >
          <p
            className="text-xs"
            style={{ color: 'rgba(241, 241, 241, 0.4)' }}
          >
            © 2025 Y.N Classes. All rights reserved.
          </p>

          {/* Social Icons */}
          <div className="flex items-center gap-4">
            {socialIcons.map(({ Icon, href, label }) => (
              <a
                key={label}
                href={href}
                onClick={(e) => handleLinkClick(e, href)}
                className="transition-colors duration-200 hover:text-[#00d4ff]"
                style={{ color: 'rgba(241, 241, 241, 0.5)' }}
                aria-label={label}
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
