import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowLeft } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'LUXE FASHION',
    category: 'Branding, Campaign',
    description: 'Complete brand identity and seasonal campaign for luxury fashion house.',
    image: '/images/project-1.jpg',
    year: '2024'
  },
  {
    id: 2,
    title: 'GLOW COSMETICS',
    category: 'E-commerce, Marketing',
    description: 'Full e-commerce platform with integrated marketing automation.',
    image: '/images/project-2.jpg',
    year: '2024'
  },
  {
    id: 3,
    title: 'TECH VENTURES',
    category: 'Web Design, Development',
    description: 'Innovative app launch campaign with immersive digital experience.',
    image: '/images/project-3.jpg',
    year: '2023'
  },
  {
    id: 4,
    title: 'CULINARY ARTS',
    category: 'Branding, Photography',
    description: 'Restaurant rebrand with complete visual identity and menu design.',
    image: '/images/project-4.jpg',
    year: '2023'
  }
];

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);


  useEffect(() => {
    const ctx = gsap.context(() => {
      const triggers: ScrollTrigger[] = [];

      // Title animation - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: titleRef.current,
          start: 'top 85%',
          onEnter: () => {
            const chars = titleRef.current?.querySelectorAll('.char');
            if (chars) {
              gsap.fromTo(
                chars,
                {
                  opacity: 0,
                  y: () => (Math.random() - 0.5) * 100
                },
                {
                  opacity: 1,
                  y: 0,
                  duration: 0.8,
                  stagger: 0.03,
                  ease: 'expo.out'
                }
              );
            }
          },
          once: true
        })
      );

      // Cards entrance - only play once
      const cards = cardsRef.current?.querySelectorAll('.project-card');
      if (cards) {
        triggers.push(
          ScrollTrigger.create({
            trigger: cardsRef.current,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                cards,
                { y: 60, opacity: 0, scale: 0.95 },
                {
                  y: 0,
                  opacity: 1,
                  scale: 1,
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
    setActiveIndex((prev) => (prev === 0 ? projects.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === projects.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative w-full py-20 lg:py-32 bg-[#f3f3f3] overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        {/* Header */}
        <div ref={headerRef} className="flex flex-col lg:flex-row lg:items-end lg:justify-between mb-16 gap-8">
          <div ref={titleRef}>
            <span className="text-sm font-medium tracking-widest text-[#7a7a7a] mb-4 block">
              OUR WORK
            </span>
            <h2 className="font-display text-h1 lg:text-display-2 overflow-hidden">
              {'FEATURED'.split('').map((char, i) => (
                <span key={i} className="char inline-block opacity-0">
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
              <br />
              {'PROJECTS'.split('').map((char, i) => (
                <span key={i} className="char inline-block opacity-0">
                  {char}
                </span>
              ))}
            </h2>
          </div>

          {/* Navigation & View All */}
          <div className="flex items-center gap-6">
            <Link
              to="/projects"
              className="hidden lg:flex items-center gap-2 text-sm font-medium hover-underline hover:text-[#0082f3] transition-colors duration-300"
            >
              <span>View all Projects</span>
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
            to="/projects"
            className="flex items-center gap-2 text-sm font-medium hover-underline hover:text-[#0082f3] transition-colors duration-300"
          >
            <span>View all Projects</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Desktop: Grid Layout showing multiple projects */}
        {/* Desktop Slider */}
        {/* Responsive Slider */}
        <div className="relative overflow-hidden mb-12">
          <div
            className="flex transition-transform duration-500 ease-out [--slide-chunk:100%] lg:[--slide-chunk:50%]"
            style={{ transform: `translateX(calc(var(--slide-chunk) * -${activeIndex}))` }}
          >
            {projects.map((project) => (
              <div
                key={project.id}
                className="w-full lg:w-1/2 lg:pr-8 flex-shrink-0 relative group cursor-pointer"
              >
                <div className="rounded-2xl overflow-hidden relative shadow-xl w-full h-full">
                  {/* Image */}
                  <div className="relative h-[450px] overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

                    {/* Content */}
                    <div className="absolute inset-0 p-10 flex flex-col justify-end items-start text-left">
                      <div className="flex items-center gap-3 mb-4">
                        <span className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-xs text-white uppercase tracking-wider">
                          {project.category}
                        </span>
                        <span className="text-white/60 text-sm font-mono">{project.year}</span>
                      </div>

                      <h3 className="font-display text-4xl text-white mb-4">
                        {project.title}
                      </h3>

                      <p className="text-white/70 mb-8 max-w-md line-clamp-2">
                        {project.description}
                      </p>

                      <div className="flex items-center gap-3 text-white font-medium group/btn">
                        <span className="border-b border-white/30 pb-0.5 group-hover:border-white transition-colors duration-300">View Project</span>
                        <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Indicators for Desktop */}
        <div className="hidden lg:flex justify-center gap-3 mt-8">
          {projects.map((project, index) => (
            <button
              key={project.id}
              onClick={() => setActiveIndex(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${index === activeIndex
                ? 'bg-[#0082f3] scale-125'
                : 'bg-black/20 hover:bg-black/40'
                }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
