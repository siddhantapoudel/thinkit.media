
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Check
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

import { services } from '../lib/data';

const stats = [
  { value: '200+', label: 'Projects Completed' },
  { value: '50+', label: 'Happy Clients' },
  { value: '15', label: 'Team Members' },
  { value: '98%', label: 'Client Satisfaction' }
];

export default function ServicesPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const triggers: ScrollTrigger[] = [];

      // Hero animation - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: heroRef.current,
          start: 'top 85%',
          onEnter: () => {
            const chars = heroRef.current?.querySelectorAll('.char');
            if (chars) {
              gsap.fromTo(
                chars,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.03, ease: 'expo.out' }
              );
            }
          },
          once: true
        })
      );

      // Service cards animation - only play once
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        triggers.push(
          ScrollTrigger.create({
            trigger: cardsRef.current,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                cards,
                { y: 80, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.8, stagger: 0.15, ease: 'expo.out' }
              );
            },
            once: true
          })
        );
      }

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
                { y: 40, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out' }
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

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#f3f3f3] overflow-hidden"
    >
      {/* Hero Section */}
      <div className="w-full px-6 lg:px-12 py-32 lg:py-48">
        <div ref={heroRef} className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-medium tracking-widest text-[#7a7a7a] mb-6 block">
            WHAT WE DO
          </span>
          <h1 className="font-display text-h1 lg:text-display-1 mb-8">
            {'OUR SERVICES'.split(' ').map((word, wordIndex) => (
              <span key={wordIndex} className="inline-block whitespace-nowrap mr-[0.2em] last:mr-0">
                {word.split('').map((char, charIndex) => (
                  <span key={`${wordIndex}-${charIndex}`} className="char inline-block opacity-0">
                    {char}
                  </span>
                ))}
              </span>
            ))}
          </h1>
          <p className="text-large text-[#7a7a7a] max-w-2xl mx-auto">
            We offer comprehensive digital solutions that help brands thrive in the modern marketplace.
            From strategy to execution, we've got you covered.
          </p>
        </div>
      </div>

      {/* Stats Bar */}
      <div ref={statsRef} className="w-full bg-black text-white py-16">
        <div className="px-6 lg:px-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="stat-item text-center opacity-0">
                <div className="font-display text-h2 lg:text-h1 text-white mb-2">{stat.value}</div>
                <div className="text-sm text-white/60">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="w-full px-6 lg:px-12 py-24 lg:py-32">
        <div ref={cardsRef} className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {services.map((service) => {
            const Icon = service.icon;
            return (
              <div
                key={service.id}
                className="service-card group relative bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 opacity-0"
              >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                  {/* Icon Badge */}
                  <div
                    className="absolute top-6 left-6 w-14 h-14 rounded-xl flex items-center justify-center text-white shadow-lg"
                    style={{ backgroundColor: service.color }}
                  >
                    <Icon className="w-7 h-7" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  <span className="text-sm text-[#7a7a7a] mb-2 block">
                    {service.subtitle}
                  </span>
                  <h3 className="font-display text-h3 mb-4 group-hover:text-[#0082f3] transition-colors duration-300">
                    {service.title}
                  </h3>
                  <p className="text-[#7a7a7a] mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="grid grid-cols-2 gap-3 mb-8">
                    {service.features.map((feature) => (
                      <div key={feature} className="flex items-center gap-2">
                        <Check className="w-4 h-4 text-[#0082f3]" />
                        <span className="text-sm text-[#7a7a7a]">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* CTA */}
                  <Link
                    to={`/services/${service.slug}`}
                    className="flex items-center gap-2 font-medium group/btn"
                    style={{ color: service.color }}
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover/btn:translate-x-2" />
                  </Link>
                </div>

                {/* Hover Border Effect */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-1 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"
                  style={{ backgroundColor: service.color }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* CTA Section */}
      <div className="w-full px-6 lg:px-12 py-24 bg-black text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-display text-h2 lg:text-h1 mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="text-white/70 text-large mb-8 max-w-2xl mx-auto">
            Let's work together to bring your vision to life. Get in touch and let's create something amazing.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 px-8 py-4 bg-white text-black rounded-full font-medium hover:bg-[#0082f3] hover:text-white transition-all duration-300 group"
          >
            <span>Get Started</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
