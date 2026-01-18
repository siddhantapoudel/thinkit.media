import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight } from 'lucide-react';
import gsap from 'gsap';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About', href: '/about' },
  { name: 'Services', href: '/services' },
  { name: 'Projects', href: '/projects' },
  { name: 'Contact', href: '/contact' },
];

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const logoRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [location]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        logoRef.current,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.6, ease: 'expo.out' }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (isOpen && menuRef.current) {
      gsap.fromTo(
        menuRef.current,
        { clipPath: 'circle(0% at calc(100% - 40px) 40px)' },
        {
          clipPath: 'circle(150% at calc(100% - 40px) 40px)',
          duration: 0.7,
          ease: 'expo.out'
        }
      );

      gsap.fromTo(
        '.menu-item',
        { rotateX: -90, opacity: 0 },
        {
          rotateX: 0,
          opacity: 1,
          duration: 0.5,
          stagger: 0.1,
          ease: 'expo.out',
          delay: 0.2
        }
      );
    }
  }, [isOpen]);

  const handleLinkClick = () => {
    setIsOpen(false);
  };

  const isActive = (href: string) => {
    if (href === '/') return location.pathname === '/';
    if (href.startsWith('/#')) return false;
    return location.pathname === href;
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled
          ? 'glass border-b border-black/10'
          : 'bg-transparent'
          }`}
      >
        <div className="w-full px-6 lg:px-12 py-4 flex items-center justify-between">
          <div
            ref={logoRef}
            className="font-display text-2xl tracking-tight cursor-pointer group"
          >
            <Link to="/" className="inline-block transition-all duration-300 group-hover:tracking-wider">
              THINK IT
            </Link>
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => handleLinkClick()}
                className={`text-sm font-medium hover-underline transition-colors duration-300 ${isActive(link.href) ? 'text-[#0082f3]' : 'hover:text-[#0082f3]'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="hidden lg:flex items-center gap-2 px-6 py-3 bg-black text-white text-sm font-medium rounded-full hover:bg-[#0082f3] transition-all duration-300 group"
            >
              <span>Let's Talk</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="flex lg:hidden items-center gap-2 px-4 py-2 bg-black text-white text-sm font-medium rounded-full hover:bg-[#0082f3] transition-all duration-300"
            >
              <span>Contact</span>
            </Link>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 hover:bg-black/5 rounded-full transition-colors duration-300 lg:hidden"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div
          ref={menuRef}
          className="fixed inset-0 z-40 bg-[#f3f3f3] flex flex-col justify-center items-center"
          style={{ clipPath: 'circle(0% at calc(100% - 40px) 40px)' }}
        >
          <div className="flex flex-col items-center gap-8">
            {navLinks.map((link, index) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => handleLinkClick()}
                className={`menu-item font-display text-5xl md:text-7xl hover:text-[#0082f3] transition-colors duration-300 ${isActive(link.href) ? 'text-[#0082f3]' : ''
                  }`}
                style={{
                  animationDelay: `${index * 0.1}s`,
                  transformStyle: 'preserve-3d'
                }}
              >
                {link.name}
              </Link>
            ))}
          </div>

          <div className="mt-12">
            <Link
              to="/contact"
              onClick={() => setIsOpen(false)}
              className="inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full hover:bg-[#0082f3] transition-all duration-300 group"
            >
              <span className="font-medium">LET'S TALK</span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>

          <div className="absolute bottom-12 flex gap-6">
            {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm text-[#7a7a7a] hover:text-black transition-colors duration-300"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      )}
    </>
  );
}
