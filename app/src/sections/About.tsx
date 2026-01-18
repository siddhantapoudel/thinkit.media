import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  { name: 'BRANDING', description: 'Logo, brochure, business card design' },
  { name: 'SOCIAL MEDIA', description: 'Content creation & management' },
  { name: 'WEB DESIGN', description: 'Responsive website development' },
];

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLParagraphElement>(null);
  const servicesRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const badgeRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const triggers: ScrollTrigger[] = [];

      // Label clip-path reveal - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: labelRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              labelRef.current,
              { clipPath: 'inset(0 100% 0 0)', opacity: 0 },
              { clipPath: 'inset(0 0% 0 0)', opacity: 1, duration: 0.6, ease: 'expo.out' }
            );
          },
          once: true
        })
      );

      // Text fade in - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: textRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              textRef.current,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', delay: 0.2 }
            );
          },
          once: true
        })
      );

      // Services stagger - only play once
      const serviceItems = servicesRef.current?.querySelectorAll('.service-item');
      if (serviceItems) {
        triggers.push(
          ScrollTrigger.create({
            trigger: servicesRef.current,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                serviceItems,
                { x: -30, opacity: 0 },
                { x: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out', delay: 0.3 }
              );
            },
            once: true
          })
        );
      }

      // Image mask reveal - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: imageRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              imageRef.current,
              { clipPath: 'circle(0% at 50% 50%)', scale: 1.1, opacity: 0 },
              { clipPath: 'circle(100% at 50% 50%)', scale: 1, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.3 }
            );
          },
          once: true
        })
      );

      // Badge pop in - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: badgeRef.current,
          start: 'top 90%',
          onEnter: () => {
            gsap.fromTo(
              badgeRef.current,
              { scale: 0, opacity: 0 },
              { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)', delay: 0.8 }
            );
          },
          once: true
        })
      );

      // Stats animation - only play once
      const statItems = statsRef.current?.querySelectorAll('.stat-item');
      if (statItems) {
        triggers.push(
          ScrollTrigger.create({
            trigger: statsRef.current,
            start: 'top 90%',
            onEnter: () => {
              gsap.fromTo(
                statItems,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out' }
              );
            },
            once: true
          })
        );
      }

      // Parallax on scroll - continuous but smooth
      triggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1,
          onUpdate: (self) => {
            if (imageRef.current) {
              gsap.set(imageRef.current, {
                y: 30 - 60 * self.progress
              });
            }
          }
        })
      );

      return () => {
        triggers.forEach(trigger => trigger.kill());
      };
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      className="relative w-full py-20 lg:py-32 bg-[#f3f3f3] overflow-hidden"
    >
      {/* Decorative SVG Lines */}
      <svg className="absolute top-20 left-0 w-full h-32 opacity-10 pointer-events-none" viewBox="0 0 1200 100">
        <path
          d="M0,50 Q300,0 600,50 T1200,50"
          fill="none"
          stroke="#0082f3"
          strokeWidth="1"
        />
      </svg>

      <div className="w-full px-6 lg:px-12">
        {/* Section Label */}
        <div ref={labelRef} className="mb-8 lg:mb-12 opacity-0">
          <span className="text-sm font-medium tracking-widest text-[#7a7a7a]">
            WE ARE THINK IT
          </span>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-start">
          {/* Left Column - Text */}
          <div className="lg:col-span-5 lg:col-start-1">
            <p
              ref={textRef}
              className="text-large lg:text-h3 font-display leading-normal mb-12 opacity-0"
            >
              We are a creative agency that helps brands{' '}
              <span className="text-[#0082f3]">dominate</span> their online presence
              through stunning, conversion-focused web design combined with proven SEO,
              link building, and content marketing strategies.
            </p>

            {/* Service Links */}
            <div ref={servicesRef} className="space-y-6">
              {services.map((service, index) => (
                <a
                  key={service.name}
                  href="#services"
                  onClick={(e) => {
                    e.preventDefault();
                    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="service-item group flex items-center gap-4 py-4 border-b border-black/10 transition-all duration-300 hover:border-[#0082f3] opacity-0"
                >
                  <span className="text-sm text-[#7a7a7a]">0{index + 1}</span>
                  <span className="font-display text-h4 group-hover:text-[#0082f3] transition-colors duration-300">
                    {service.name}
                  </span>
                  <ArrowRight className="w-5 h-5 ml-auto opacity-0 -translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>

          {/* Right Column - Image */}
          <div className="lg:col-span-6 lg:col-start-7 relative">
            <div
              ref={imageRef}
              className="relative overflow-hidden rounded-2xl opacity-0"
            >
              <img
                src="/images/about-image.jpg"
                alt="Team collaboration"
                className="w-full h-[400px] lg:h-[600px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>

            {/* Floating Badge */}
            <div
              ref={badgeRef}
              className="absolute -bottom-6 -left-6 lg:-left-12 bg-black text-white px-6 py-4 rounded-xl shadow-2xl animate-float opacity-0"
            >
              <div className="text-3xl font-display">10+</div>
              <div className="text-sm text-white/70">Years Experience</div>
            </div>

            {/* Stats Badge */}
            <div className="absolute -top-6 -right-6 lg:-right-12 bg-white border border-black/10 px-6 py-4 rounded-xl shadow-xl animate-float opacity-0" style={{ animationDelay: '1s' }}>
              <div className="text-3xl font-display text-[#0082f3]">200+</div>
              <div className="text-sm text-[#7a7a7a]">Projects Completed</div>
            </div>
          </div>
        </div>

        {/* Bottom Stats */}
        <div ref={statsRef} className="grid grid-cols-2 lg:grid-cols-4 gap-8 mt-20 pt-12 border-t border-black/10">
          {[
            { value: '98%', label: 'Client Satisfaction' },
            { value: '150+', label: 'Team Members' },
            { value: '50+', label: 'Awards Won' },
            { value: '15', label: 'Countries Served' },
          ].map((stat) => (
            <div key={stat.label} className="stat-item text-center lg:text-left opacity-0">
              <div className="font-display text-h3 text-black mb-2">{stat.value}</div>
              <div className="text-sm text-[#7a7a7a]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
