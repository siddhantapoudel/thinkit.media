import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ArrowRight } from 'lucide-react';

const rotatingWords = [
  'CREATIVE',
  'DIGITAL',
  'BRAND',
  'GROWTH'
];

const marqueeText = 'THINK IT • DESIGN • DEVELOP • GROW • ';

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [currentWord, setCurrentWord] = useState(0);
  const wordRef = useRef<HTMLDivElement>(null);
  const heroTextRef = useRef<HTMLDivElement>(null);
  const image1Ref = useRef<HTMLDivElement>(null);
  const image2Ref = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const topTextRef = useRef<HTMLDivElement>(null);


  // Particle System
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    interface Particle {
      x: number;
      y: number;
      vx: number;
      vy: number;
      size: number;
    }

    const particles: Particle[] = [];
    const particleCount = window.innerWidth < 768 ? 20 : 50;

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        size: Math.random() * 2 + 2
      });
    }

    let animationId: number;
    let frameCount = 0;

    const animate = () => {
      frameCount++;
      if (frameCount % 2 !== 0) {
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      particles.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 130, 243, 0.3)';
        ctx.fill();

        // Draw connections
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[j].x - particle.x;
          const dy = particles[j].y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 100) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 130, 243, ${0.15 * (1 - distance / 100)})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  // Rotating Words Carousel
  useEffect(() => {
    const interval = setInterval(() => {
      if (wordRef.current) {
        gsap.to(wordRef.current, {
          rotateX: -90,
          opacity: 0,
          duration: 0.4,
          ease: 'expo.out',
          onComplete: () => {
            setCurrentWord((prev) => (prev + 1) % rotatingWords.length);
            gsap.fromTo(
              wordRef.current,
              { rotateX: 90, opacity: 0 },
              { rotateX: 0, opacity: 1, duration: 0.4, ease: 'expo.out' }
            );
          }
        });
      }
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  // GSAP Animations
  useEffect(() => {
    const ctx = gsap.context(() => {
      // Top text animation
      gsap.fromTo(
        topTextRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', delay: 0.2 }
      );

      // Hero text character animation
      const chars = heroTextRef.current?.querySelectorAll('.char');
      if (chars) {
        gsap.fromTo(
          chars,
          { y: 120, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.8,
            stagger: 0.05,
            ease: 'expo.out',
            delay: 0.4
          }
        );
      }

      // Images animation
      gsap.fromTo(
        image1Ref.current,
        { scale: 1.2, y: 50, opacity: 0 },
        { scale: 1, y: 0, opacity: 1, duration: 1, ease: 'expo.out', delay: 0.6 }
      );

      gsap.fromTo(
        image2Ref.current,
        { x: 100, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.8, ease: 'expo.out', delay: 0.8 }
      );

      // CTA animation
      gsap.fromTo(
        ctaRef.current,
        { scale: 0, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: 'elastic.out(1, 0.5)', delay: 1 }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleContactClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const element = document.querySelector('#contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative min-h-screen w-full overflow-hidden bg-[#f3f3f3] pt-20"
    >
      {/* Particle Canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 z-0 pointer-events-none"
      />

      {/* Content Container */}
      <div className="relative z-10 w-full px-6 lg:px-12 py-12 lg:py-20">
        {/* Top Text */}
        <div ref={topTextRef} className="mb-8 lg:mb-12 opacity-0">
          <div className="flex items-center gap-4 mb-4">
            <span className="text-sm font-medium tracking-wide">WE ARE</span>
            <span className="w-2 h-2 rounded-full bg-[#0082f3] animate-pulse-glow" />
          </div>

          {/* Rotating Word */}
          <div className="h-10 lg:h-24 overflow-hidden perspective-1000">
            <div
              ref={wordRef}
              className="font-display text-display-2 inline-block"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {rotatingWords[currentWord]}
            </div>
          </div>

          <div className="font-display text-h1">AGENCY</div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left - Main Image */}
          <div className="lg:col-span-7">
            <div
              ref={image1Ref}
              className="relative overflow-hidden rounded-2xl card-3d opacity-0"
              style={{ perspective: '1000px' }}
            >
              <img
                src="/images/hero-main.jpg"
                alt="Creative workspace"
                className="w-full h-[300px] lg:h-[500px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>
          </div>

          {/* Right - Secondary Image and CTA */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div
              ref={image2Ref}
              className="relative overflow-hidden rounded-2xl opacity-0"
            >
              <img
                src="/images/hero-secondary.jpg"
                alt="Team collaboration"
                className="w-full h-[250px] lg:h-[350px] object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />
            </div>

            {/* CTA Button with Orbital Ring */}
            <div className="relative flex justify-center lg:justify-start">
              <a
                ref={ctaRef}
                href="#contact"
                onClick={handleContactClick}
                className="relative group inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full overflow-hidden transition-all duration-300 hover:bg-[#0082f3] opacity-0"
              >
                {/* Orbital Ring */}
                <span className="absolute inset-0 rounded-full border border-[#0082f3] opacity-0 group-hover:opacity-100 animate-orbit group-hover:scale-125 transition-all duration-300" />
                <span className="relative font-medium">LET'S TALK</span>
                <ArrowRight className="relative w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>
          </div>
        </div>

        {/* Hero Text - THINK IT MEDIA */}
        <div ref={heroTextRef} className="mt-12 lg:mt-20 overflow-hidden">
          <div className="font-display text-[12vw] lg:text-[10vw] leading-none tracking-tighter">
            {'THINK IT'.split('').map((char, i) => (
              <span key={i} className="char inline-block opacity-0">
                {char === ' ' ? '\u00A0' : char}
              </span>
            ))}
          </div>
          <div className="font-display text-[12vw] lg:text-[10vw] leading-none tracking-tighter text-[#7a7a7a]">
            {'MEDIA'.split('').map((char, i) => (
              <span key={i} className="char inline-block opacity-0">
                {char}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Marquee */}
      <div className="relative z-10 w-full overflow-hidden border-t border-black/10 mt-12 lg:mt-20">
        <div className="flex animate-marquee whitespace-nowrap py-6">
          {[...Array(4)].map((_, i) => (
            <span key={i} className="font-display text-2xl lg:text-4xl mx-4 tracking-tight">
              {marqueeText}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
