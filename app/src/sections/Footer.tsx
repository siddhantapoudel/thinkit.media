import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Facebook, Instagram, Twitter, Linkedin, ArrowUpRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Projects', href: '#projects' },
  { name: 'Contact', href: '#contact' },
];

const socialLinks = [
  { name: 'Facebook', icon: Facebook, href: '#' },
  { name: 'Instagram', icon: Instagram, href: '#' },
  { name: 'Twitter', icon: Twitter, href: '#' },
  { name: 'LinkedIn', icon: Linkedin, href: '#' },
];

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const brandRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const linksRef = useRef<HTMLDivElement>(null);
  const socialRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const ctx = gsap.context(() => {
      const triggers: ScrollTrigger[] = [];

      // Brand character reveal - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: brandRef.current,
          start: 'top 90%',
          onEnter: () => {
            const chars = brandRef.current?.querySelectorAll('.char');
            if (chars) {
              gsap.fromTo(
                chars,
                { y: 100, rotateX: -90, opacity: 0 },
                {
                  y: 0,
                  rotateX: 0,
                  opacity: 1,
                  duration: 0.8,
                  stagger: 0.05,
                  ease: 'expo.out'
                }
              );
            }
          },
          once: true
        })
      );

      // Line draw - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: lineRef.current,
          start: 'top 90%',
          onEnter: () => {
            gsap.fromTo(
              lineRef.current,
              { scaleX: 0 },
              { scaleX: 1, duration: 0.8, ease: 'expo.out', delay: 0.4 }
            );
          },
          once: true
        })
      );

      // Links stagger - only play once
      const links = linksRef.current?.querySelectorAll('.nav-link');
      if (links) {
        triggers.push(
          ScrollTrigger.create({
            trigger: linksRef.current,
            start: 'top 90%',
            onEnter: () => {
              gsap.fromTo(
                links,
                { y: 20, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'expo.out', delay: 0.5 }
              );
            },
            once: true
          })
        );
      }

      // Social icons pop - only play once
      const icons = socialRef.current?.querySelectorAll('.social-icon');
      if (icons) {
        triggers.push(
          ScrollTrigger.create({
            trigger: socialRef.current,
            start: 'top 90%',
            onEnter: () => {
              gsap.fromTo(
                icons,
                { scale: 0 },
                { scale: 1, duration: 0.3, stagger: 0.05, ease: 'elastic.out(1, 0.5)', delay: 0.6 }
              );
            },
            once: true
          })
        );
      }

      return () => {
        triggers.forEach(trigger => trigger.kill());
      };
    }, sectionRef);


    return () => ctx.revert();
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer
      ref={sectionRef}
      className="relative w-full py-20 lg:py-32 bg-[#f3f3f3] overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Large Brand Text */}
        <div ref={brandRef} className="mb-12 overflow-hidden">
          <div className="font-display text-[15vw] lg:text-[12vw] leading-none tracking-tighter">
            {'THINK IT'.split('').map((char, i) => (
              <span
                key={i}
                className="char inline-block cursor-pointer hover:text-[#0082f3] transition-colors duration-300 opacity-0"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
        </div>

        {/* Divider Line */}
        <div
          ref={lineRef}
          className="h-px bg-black mb-12 origin-left scale-x-0"
        />

        {/* MEDIA Text */}
        <div className="font-display text-display-2 text-[#7a7a7a] mb-16">
          MEDIA
        </div>

        {/* Navigation Links */}
        <div
          ref={linksRef}
          className="flex flex-wrap gap-8 lg:gap-12 mb-16"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className="nav-link font-display text-h4 hover-underline hover:text-[#0082f3] transition-colors duration-300 opacity-0"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Social Links */}
        <div
          ref={socialRef}
          className="flex gap-4 mb-16"
        >
          {socialLinks.map((social) => {
            const Icon = social.icon;
            return (
              <a
                key={social.name}
                href={social.href}
                className="social-icon relative w-12 h-12 rounded-full border border-black/20 flex items-center justify-center hover:bg-[#0082f3] hover:border-[#0082f3] hover:text-white transition-all duration-300 group scale-0"
              >
                {/* Orbital Ring */}
                <span className="absolute inset-[-8px] rounded-full border border-[#0082f3] opacity-0 group-hover:opacity-100 group-hover:animate-orbit transition-all duration-300" />
                <Icon className="w-5 h-5 relative z-10" />
              </a>
            );
          })}
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 pt-8 border-t border-black/10">
          <p className="text-sm text-[#7a7a7a]">
            © 2024 Think It Media. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a href="#" className="text-sm text-[#7a7a7a] hover:text-black transition-colors duration-300 hover-underline">
              Privacy Policy
            </a>
            <a href="#" className="text-sm text-[#7a7a7a] hover:text-black transition-colors duration-300 hover-underline">
              Terms of Service
            </a>
          </div>
        </div>

        {/* Back to Top */}
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-8 right-8 w-12 h-12 bg-black text-white rounded-full flex items-center justify-center shadow-lg hover:bg-[#0082f3] transition-colors duration-300 group z-50"
        >
          <ArrowUpRight className="w-5 h-5 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1" />
        </button>
      </div>
    </footer>
  );
}
