import { useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import gsap from 'gsap';
import Section from '../components/Section';
import PageHeader from '../components/PageHeader';
import { ArrowRight, Mail, MapPin } from 'lucide-react';

const ContactPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const { register, handleSubmit, formState: { errors } } = useForm();

    const onSubmit = (data: any) => {
        console.log(data);
        // Handle form submission logic here
    };

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from('.contact-info-item', {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.5
            });

            gsap.from('.form-item', {
                y: 20,
                opacity: 0,
                duration: 0.8,
                stagger: 0.1,
                ease: 'power3.out',
                delay: 0.7
            });
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef}>
            <PageHeader
                title="Let's Talk"
                subtitle="Ready to start your next project? Tell us about your goals and we'll tell you how we can help."
            />

            <Section className="pb-32">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">

                    {/* Contact Info */}
                    <div className="space-y-12">
                        <div className="contact-info-item">
                            <h3 className="font-display text-2xl mb-6">Get in touch</h3>
                            <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                                We are always looking for new challenges and interesting partners. Use the form or drop us an email directly.
                            </p>
                            <div className="space-y-6">
                                <a href="mailto:hello@thinkit.media" className="flex items-center gap-4 text-lg hover:text-[#0082f3] transition-colors duration-300 group">
                                    <div className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center group-hover:border-[#0082f3] transition-colors duration-300">
                                        <Mail className="w-4 h-4" />
                                    </div>
                                    hello@thinkit.media
                                </a>
                                <div className="flex items-center gap-4 text-lg text-muted-foreground">
                                    <div className="w-10 h-10 rounded-full bg-white border border-black/10 flex items-center justify-center">
                                        <MapPin className="w-4 h-4 text-black" />
                                    </div>
                                    New York, NY
                                </div>
                            </div>
                        </div>

                        <div className="contact-info-item p-8 bg-white border border-black/5 rounded-2xl shadow-sm">
                            <div className="flex items-start gap-4">
                                <div className="w-2 h-2 rounded-full bg-[#00ea77] mt-2 animate-pulse" />
                                <div>
                                    <h4 className="font-display text-lg mb-1">Current Availability</h4>
                                    <p className="text-muted-foreground">We are currently accepting new projects for Q2 2024.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="bg-white p-8 md:p-12 rounded-3xl border border-black/5 shadow-xl">
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
                            <div className="form-item space-y-2">
                                <label htmlFor="name" className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Name</label>
                                <input
                                    {...register("name", { required: true })}
                                    type="text"
                                    className="w-full bg-transparent border-b border-black/20 py-4 text-lg focus:outline-none focus:border-black transition-colors duration-300 placeholder:text-black/20"
                                    placeholder="John Doe"
                                />
                                {errors.name && <span className="text-red-500 text-sm">This field is required</span>}
                            </div>

                            <div className="form-item space-y-2">
                                <label htmlFor="email" className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Email</label>
                                <input
                                    {...register("email", { required: true })}
                                    type="email"
                                    className="w-full bg-transparent border-b border-black/20 py-4 text-lg focus:outline-none focus:border-black transition-colors duration-300 placeholder:text-black/20"
                                    placeholder="john@company.com"
                                />
                                {errors.email && <span className="text-red-500 text-sm">This field is required</span>}
                            </div>

                            <div className="form-item space-y-2">
                                <label htmlFor="message" className="text-sm font-medium tracking-wide uppercase text-muted-foreground">Message</label>
                                <textarea
                                    {...register("message", { required: true })}
                                    rows={4}
                                    className="w-full bg-transparent border-b border-black/20 py-4 text-lg focus:outline-none focus:border-black transition-colors duration-300 placeholder:text-black/20 resize-none"
                                    placeholder="Tell us about your project..."
                                />
                                {errors.message && <span className="text-red-500 text-sm">This field is required</span>}
                            </div>

                            <div className="form-item pt-4">
                                <button
                                    type="submit"
                                    className="w-full flex items-center justify-center gap-3 bg-black text-white px-8 py-5 rounded-full hover:bg-[#0082f3] transition-all duration-300 group"
                                >
                                    <span className="font-medium text-lg">Send Message</span>
                                    <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
                                </button>
                            </div>
                        </form>
                    </div>

                </div>
            </Section>
        </div>
    );
};

export default ContactPage;
