import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowRight,
  Calendar,
  Tag,
  ArrowUpRight
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    id: 1,
    title: 'LUXE FASHION',
    category: 'Branding, Campaign',
    description: 'Complete brand identity and seasonal campaign for a luxury fashion house. We crafted a sophisticated visual language that reflects elegance and modern style.',
    image: '/images/project-1.jpg',
    year: '2024',
    client: 'Maison Élégance',
    tags: ['Branding', 'Photography', 'Campaign'],
    stats: { reach: '2.5M', engagement: '8.2%', conversion: '+45%' }
  },
  {
    id: 2,
    title: 'GLOW COSMETICS',
    category: 'E-commerce, Marketing',
    description: 'Full e-commerce platform with integrated marketing automation. A seamless shopping experience that drove 300% increase in online sales.',
    image: '/images/project-2.jpg',
    year: '2024',
    client: 'Glow Beauty Co.',
    tags: ['E-commerce', 'Marketing', 'Web Design'],
    stats: { reach: '1.8M', engagement: '12.5%', conversion: '+300%' }
  },
  {
    id: 3,
    title: 'TECH VENTURES',
    category: 'Web Design, Development',
    description: 'Innovative app launch campaign with immersive digital experience. We created a buzz that resulted in 100K+ downloads in the first month.',
    image: '/images/project-3.jpg',
    year: '2023',
    client: 'InnovateTech',
    tags: ['Web Design', 'Development', 'Launch Campaign'],
    stats: { reach: '5M', engagement: '15.8%', conversion: '+180%' }
  },
  {
    id: 4,
    title: 'CULINARY ARTS',
    category: 'Branding, Photography',
    description: 'Restaurant rebrand with complete visual identity and menu design. A fresh look that brought new life to a beloved local institution.',
    image: '/images/project-4.jpg',
    year: '2023',
    client: 'Bistro Moderne',
    tags: ['Branding', 'Photography', 'Print Design'],
    stats: { reach: '800K', engagement: '6.2%', conversion: '+65%' }
  },
  {
    id: 5,
    title: 'FINANCE PRO',
    category: 'Web Design, Development',
    description: 'A modern fintech platform that simplifies investment tracking. Clean, intuitive design that makes complex financial data accessible.',
    image: '/images/service-marketing.jpg',
    year: '2024',
    client: 'FinancePro Inc.',
    tags: ['UI/UX', 'Development', 'Dashboard'],
    stats: { reach: '3.2M', engagement: '9.7%', conversion: '+120%' }
  },
  {
    id: 6,
    title: 'WELLNESS RETREAT',
    category: 'Branding, Social Media',
    description: 'Complete brand transformation for a luxury wellness retreat. Serene visuals and calming content that captures the essence of relaxation.',
    image: '/images/about-image.jpg',
    year: '2023',
    client: 'Serenity Retreats',
    tags: ['Branding', 'Social Media', 'Content'],
    stats: { reach: '1.5M', engagement: '11.3%', conversion: '+95%' }
  }
];

const categories = ['All', 'Branding', 'Web Design', 'Marketing', 'Photography'];

export default function ProjectsPage() {
  const sectionRef = useRef<HTMLElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [hoveredProject, setHoveredProject] = useState<number | null>(null);

  const filteredProjects = activeCategory === 'All'
    ? projects
    : projects.filter(p => p.tags.includes(activeCategory));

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

      // Grid items animation - only play once
      const items = gridRef.current?.querySelectorAll('.project-item');
      if (items) {
        triggers.push(
          ScrollTrigger.create({
            trigger: gridRef.current,
            start: 'top 85%',
            onEnter: () => {
              gsap.fromTo(
                items,
                { y: 60, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.7, stagger: 0.1, ease: 'expo.out' }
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

  // Re-animate when category changes
  useEffect(() => {
    if (gridRef.current) {
      const items = gridRef.current.querySelectorAll('.project-item');
      gsap.fromTo(
        items,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'expo.out' }
      );
    }
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full min-h-screen bg-[#f3f3f3] overflow-hidden"
    >
      {/* Hero Section */}
      <div className="w-full px-6 lg:px-12 py-32 lg:py-48">
        <div ref={heroRef} className="max-w-4xl mx-auto text-center">
          <span className="text-sm font-medium tracking-widest text-[#7a7a7a] mb-6 block">
            OUR WORK
          </span>
          <h1 className="font-display text-h1 lg:text-display-1 mb-8">
            {'FEATURED PROJECTS'.split(' ').map((word, wordIndex) => (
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
            Explore our portfolio of successful projects. Each one represents a unique challenge
            and a creative solution that drove real results for our clients.
          </p>
        </div>
      </div>

      {/* Category Filter */}
      <div className="w-full px-6 lg:px-12 mb-12">
        <div className="flex flex-wrap justify-center gap-4">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ${activeCategory === category
                  ? 'bg-black text-white'
                  : 'bg-white border border-black/10 hover:border-black/30'
                }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {/* Projects Grid */}
      <div className="w-full px-6 lg:px-12 pb-24 lg:pb-32">
        <div ref={gridRef} className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="project-item group relative rounded-2xl overflow-hidden bg-white shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer opacity-0"
              onMouseEnter={() => setHoveredProject(project.id)}
              onMouseLeave={() => setHoveredProject(null)}
            >
              {/* Image */}
              <div className="relative h-72 overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                {/* Hover Overlay */}
                <div
                  className={`absolute inset-0 bg-[#0082f3]/90 flex items-center justify-center transition-opacity duration-300 ${hoveredProject === project.id ? 'opacity-100' : 'opacity-0'
                    }`}
                >
                  <div className="text-center text-white">
                    <div className="font-display text-4xl mb-4">View Project</div>
                    <ArrowUpRight className="w-8 h-8 mx-auto" />
                  </div>
                </div>

                {/* Year Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-2 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                  <Calendar className="w-3 h-3" />
                  <span className="text-xs font-medium">{project.year}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                {/* Category & Client */}
                <div className="flex items-center gap-4 mb-3">
                  <span className="text-xs font-medium text-[#0082f3]">
                    {project.category}
                  </span>
                  <span className="text-xs text-[#7a7a7a]">
                    {project.client}
                  </span>
                </div>

                {/* Title */}
                <h3 className="font-display text-h4 mb-3 group-hover:text-[#0082f3] transition-colors duration-300">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-[#7a7a7a] mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="flex items-center gap-1 px-2 py-1 bg-black/5 rounded text-xs text-[#7a7a7a]"
                    >
                      <Tag className="w-3 h-3" />
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-black/10">
                  <div>
                    <div className="text-lg font-display text-black">{project.stats.reach}</div>
                    <div className="text-xs text-[#7a7a7a]">Reach</div>
                  </div>
                  <div>
                    <div className="text-lg font-display text-black">{project.stats.engagement}</div>
                    <div className="text-xs text-[#7a7a7a]">Engagement</div>
                  </div>
                  <div>
                    <div className="text-lg font-display text-[#0082f3]">{project.stats.conversion}</div>
                    <div className="text-xs text-[#7a7a7a]">Conversion</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-[#0082f3] transition-all duration-300 group"
          >
            <span>Start Your Project</span>
            <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}
