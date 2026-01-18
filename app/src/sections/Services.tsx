import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowLeft, Palette, Share2, Globe, TrendingUp } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    id: 1,
    title: 'BRANDING',
    description: 'We design quirky logo, brochure, business card and other marketing collaterals to attract your customers.',
    image: '/images/service-branding.jpg',
    icon: Palette,
    color: '#0082f3'
  },
  {
    id: 2,
    title: 'SOCIAL MEDIA',
    description: 'We manage your social media handles to improve your brand\'s authority and get more inbound traffic by creating engaging content & high impact visuals.',
    image: '/images/service-social.jpg',
    icon: Share2,
    color: '#e23939'
  },
  {
    id: 3,
    title: 'WEB DESIGN',
    description: 'Be it static, dynamic or responsive website, we can design or redevelop all types of them from scratch.',
    image: '/images/service-web.jpg',
    icon: Globe,
    color: '#0082f3'
  },
  {
    id: 4,
    title: 'MARKETING',
    description: 'Improve your brand recognition, loyalty, conversion rates and rank better on search engines all that, with reduced costs.',
    image: '/images/service-marketing.jpg',
    icon: TrendingUp,
    color: '#000000'
  }
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const cardsRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const ctx = gsap.context(() => {
      const triggers: ScrollTrigger[] = [];

      // Header animation - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: headerRef.current,
          start: 'top 85%',
          onEnter: () => {
            const chars = titleRef.current?.querySelectorAll('.char');
            if (chars) {
              gsap.fromTo(
                chars,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.05, ease: 'expo.out' }
              );
            }
          },
          once: true
        })
      );

      // Cards entrance - only play once
      const cards = cardsRef.current?.querySelectorAll('.service-card');
      if (cards) {
        triggers.push(
          ScrollTrigger.create({
            trigger: cardsRef.current,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                cards,
                { rotateY: -45, opacity: 0, z: -100 },
                {
                  rotateY: 0,
                  opacity: 1,
                  z: 0,
                  duration: 0.8,
                  stagger: 0.15,
                  ease: 'expo.out'
                }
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

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? services.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === services.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative w-full py-20 lg:py-32 bg-[#f3f3f3] overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-8">
          <div>
            <span className="text-sm font-medium tracking-widest text-[#7a7a7a] mb-4 block">
              WHAT WE DO
            </span>
            <h2 ref={titleRef} className="font-display text-h1 lg:text-display-2 overflow-hidden">
              {'SERVICES'.split('').map((char, i) => (
                <span key={i} className="char inline-block opacity-0">
                  {char}
                </span>
              ))}
            </h2>
          </div>

          {/* Navigation Arrows & View All */}
          <div className="flex items-center gap-6">
            <Link
              to="/services"
              className="hidden lg:flex items-center gap-2 text-sm font-medium hover-underline hover:text-[#0082f3] transition-colors duration-300"
            >
              <span>View all Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <div className="flex items-center gap-4">
              <button
                onClick={handlePrev}
                className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group"
              >
                <ArrowLeft className="w-5 h-5 transition-transform duration-300 group-hover:-translate-x-1" />
              </button>
              <button
                onClick={handleNext}
                className="w-12 h-12 rounded-full border border-black/20 flex items-center justify-center hover:bg-black hover:text-white transition-all duration-300 group"
              >
                <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Mobile View All Link */}
        <div className="flex lg:hidden justify-center mb-8">
          <Link
            to="/services"
            className="flex items-center gap-2 text-sm font-medium hover-underline hover:text-[#0082f3] transition-colors duration-300"
          >
            <span>View all Services</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Progress Indicator */}
        <div className="flex items-center gap-4 mb-8">
          <span className="text-sm text-[#7a7a7a]">
            {String(activeIndex + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
          </span>
          <div className="flex-1 h-px bg-black/10 relative overflow-hidden">
            <div
              ref={progressRef}
              className="absolute left-0 top-0 h-full bg-[#0082f3] transition-all duration-500"
              style={{ width: `${((activeIndex + 1) / services.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Service Cards */}
        {/* Service Cards Slider */}
        {/* Service Cards Slider */}
        <div className="relative overflow-hidden">
          <div
            ref={cardsRef}
            className="flex transition-transform duration-500 ease-out [--slide-chunk:100%] lg:[--slide-chunk:33.333%]"
            style={{
              transform: `translateX(calc(var(--slide-chunk) * -${activeIndex}))`
            }}
          >
            {services.map((service, index) => {
              const Icon = service.icon;

              return (
                <div
                  key={service.id}
                  className="w-full lg:w-1/3 lg:pr-6 flex-shrink-0 relative group cursor-pointer"
                  onClick={() => setActiveIndex(index)}
                >
                  <div className="rounded-2xl overflow-hidden relative w-full h-full">
                    {/* Image */}
                    <div className="relative h-[400px] lg:h-[450px] overflow-hidden">
                      <img
                        src={service.image}
                        alt={service.title}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      {/* Content Overlay */}
                      <div className="absolute inset-0 p-8 flex flex-col justify-end">
                        {/* Icon */}
                        <div className="w-12 h-12 rounded-full bg-white text-black flex items-center justify-center mb-6">
                          <Icon className="w-6 h-6" />
                        </div>

                        {/* Title */}
                        <h3 className="font-display text-h3 text-white mb-4">
                          {service.title}
                        </h3>

                        {/* Description */}
                        <p className="text-white/80 mb-6">
                          {service.description}
                        </p>

                        {/* CTA */}
                        <div className="flex items-center gap-2 text-white font-medium group-hover:gap-4 transition-all duration-300">
                          <span>Learn More</span>
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
