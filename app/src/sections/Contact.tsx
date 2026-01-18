import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Check, Phone, Mail, MapPin, Loader2 } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const rotatingHeadlines = [
  "LET'S WORK TOGETHER",
  "START A PROJECT",
  "GET IN TOUCH",
  "LET'S CREATE"
];

const serviceOptions = [
  'Branding',
  'Social Media',
  'Web Design',
  'Marketing'
];

export default function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [currentHeadline, setCurrentHeadline] = useState(0);
  const [formState, setFormState] = useState<'idle' | 'loading' | 'success'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    service: '',
    message: ''
  });

  const headlineRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const infoRef = useRef<HTMLDivElement>(null);


  // Rotating Headlines
  useEffect(() => {
    const interval = setInterval(() => {
      if (headlineRef.current) {
        gsap.to(headlineRef.current, {
          y: -20,
          opacity: 0,
          duration: 0.3,
          ease: 'expo.out',
          onComplete: () => {
            setCurrentHeadline((prev) => (prev + 1) % rotatingHeadlines.length);
            gsap.fromTo(
              headlineRef.current,
              { y: 20, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.3, ease: 'expo.out' }
            );
          }
        });
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // GSAP Animations - only play once
  useEffect(() => {
    const ctx = gsap.context(() => {
      const triggers: ScrollTrigger[] = [];

      // Headline words animation - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: sectionRef.current,
          start: 'top 85%',
          onEnter: () => {
            const words = headlineRef.current?.querySelectorAll('.word');
            if (words) {
              gsap.fromTo(
                words,
                { y: 100, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'expo.out' }
              );
            }
          },
          once: true
        })
      );

      // Form entrance - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: formRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              formRef.current,
              { x: 100, opacity: 0 },
              { x: 0, opacity: 1, duration: 0.8, ease: 'expo.out' }
            );

            const fields = formRef.current?.querySelectorAll('.form-field');
            if (fields) {
              gsap.fromTo(
                fields,
                { y: 30, opacity: 0 },
                { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'expo.out', delay: 0.3 }
              );
            }
          },
          once: true
        })
      );

      // Info section - only play once
      triggers.push(
        ScrollTrigger.create({
          trigger: infoRef.current,
          start: 'top 85%',
          onEnter: () => {
            gsap.fromTo(
              infoRef.current,
              { y: 30, opacity: 0 },
              { y: 0, opacity: 1, duration: 0.6, ease: 'expo.out', delay: 0.2 }
            );
          },
          once: true
        })
      );

      return () => {
        triggers.forEach(trigger => trigger.kill());
      };
    }, sectionRef);


    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormState('loading');

    // Simulate form submission
    setTimeout(() => {
      setFormState('success');
      setTimeout(() => {
        setFormState('idle');
        setFormData({ name: '', email: '', service: '', message: '' });
      }, 3000);
    }, 1500);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="relative w-full py-20 lg:py-32 bg-[#f3f3f3] overflow-hidden"
    >
      <div className="w-full px-6 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column - Headline */}
          <div ref={infoRef} className="flex flex-col justify-center opacity-0">
            <span className="text-sm font-medium tracking-widest text-[#7a7a7a] mb-6">
              CONTACT US
            </span>

            <div ref={headlineRef} className="overflow-hidden mb-8">
              <h2 className="font-display text-h1 lg:text-display-2">
                {rotatingHeadlines[currentHeadline].split(' ').map((word, i) => (
                  <span key={i} className="word inline-block mr-4 opacity-0">
                    {word}
                  </span>
                ))}
              </h2>
            </div>

            <p className="text-large text-[#7a7a7a] mb-12 max-w-md">
              Ready to transform your brand? Let's create something extraordinary together.
              Drop us a message and we'll get back to you within 24 hours.
            </p>

            {/* Contact Info */}
            <div className="space-y-6">
              <a
                href="tel:+15551234567"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0082f3] transition-colors duration-300">
                  <Phone className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#7a7a7a]">Call Us</div>
                  <div className="font-medium">+1 (555) 123-4567</div>
                </div>
              </a>

              <a
                href="mailto:hello@thinkit.media"
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center group-hover:bg-[#0082f3] transition-colors duration-300">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#7a7a7a]">Email Us</div>
                  <div className="font-medium">hello@thinkit.media</div>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-black flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-[#7a7a7a]">Visit Us</div>
                  <div className="font-medium">123 Creative Street, Design City</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Form */}
          <div>
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="bg-white rounded-2xl p-8 lg:p-12 shadow-xl opacity-0"
            >
              {/* Form Fields */}
              <div className="space-y-6">
                {/* Name */}
                <div className="form-field relative opacity-0">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    className="w-full px-0 py-4 bg-transparent border-b-2 border-[#d8d8d8] focus:border-[#0082f3] outline-none transition-colors duration-300 peer"
                  />
                  <label className="absolute left-0 top-4 text-[#7a7a7a] transition-all duration-300 peer-focus:top-[-8px] peer-focus:text-xs peer-focus:text-[#0082f3] peer-[:not(:placeholder-shown)]:top-[-8px] peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#0082f3]">
                    Your Name
                  </label>
                </div>

                {/* Email */}
                <div className="form-field relative opacity-0">
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder=" "
                    required
                    className="w-full px-0 py-4 bg-transparent border-b-2 border-[#d8d8d8] focus:border-[#0082f3] outline-none transition-colors duration-300 peer"
                  />
                  <label className="absolute left-0 top-4 text-[#7a7a7a] transition-all duration-300 peer-focus:top-[-8px] peer-focus:text-xs peer-focus:text-[#0082f3] peer-[:not(:placeholder-shown)]:top-[-8px] peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#0082f3]">
                    Email Address
                  </label>
                </div>

                {/* Service */}
                <div className="form-field relative opacity-0">
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="w-full px-0 py-4 bg-transparent border-b-2 border-[#d8d8d8] focus:border-[#0082f3] outline-none transition-colors duration-300 appearance-none cursor-pointer"
                  >
                    <option value="" disabled>Select a Service</option>
                    {serviceOptions.map(option => (
                      <option key={option} value={option}>{option}</option>
                    ))}
                  </select>
                  <ArrowRight className="absolute right-0 top-1/2 -translate-y-1/2 w-5 h-5 text-[#7a7a7a] rotate-90 pointer-events-none" />
                </div>

                {/* Message */}
                <div className="form-field relative opacity-0">
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder=" "
                    rows={4}
                    required
                    className="w-full px-0 py-4 bg-transparent border-b-2 border-[#d8d8d8] focus:border-[#0082f3] outline-none transition-colors duration-300 resize-none peer"
                  />
                  <label className="absolute left-0 top-4 text-[#7a7a7a] transition-all duration-300 peer-focus:top-[-8px] peer-focus:text-xs peer-focus:text-[#0082f3] peer-[:not(:placeholder-shown)]:top-[-8px] peer-[:not(:placeholder-shown)]:text-xs peer-[:not(:placeholder-shown)]:text-[#0082f3]">
                    Your Message
                  </label>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={formState !== 'idle'}
                className={`w-full mt-8 py-4 rounded-full font-medium flex items-center justify-center gap-3 transition-all duration-300 ${formState === 'success'
                  ? 'bg-green-500 text-white'
                  : 'bg-black text-white hover:bg-[#0082f3]'
                  }`}
              >
                {formState === 'idle' && (
                  <>
                    <span>SEND MESSAGE</span>
                    <ArrowRight className="w-5 h-5" />
                  </>
                )}
                {formState === 'loading' && (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>Sending...</span>
                  </>
                )}
                {formState === 'success' && (
                  <>
                    <Check className="w-5 h-5" />
                    <span>MESSAGE SENT!</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
