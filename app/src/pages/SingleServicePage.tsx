import { useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowLeft, Check, ArrowRight } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import Section from '../components/Section';
import { services } from '../lib/data';

const SingleServicePage = () => {
    const { slug } = useParams();
    const navigate = useNavigate();
    const containerRef = useRef<HTMLDivElement>(null);

    const service = services.find(s => s.slug === slug);

    // If service not found, we could redirect or show 404. For now, simple null check.
    useEffect(() => {
        if (!service) {
            navigate('/services');
        }
    }, [service, navigate]);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate generic sections
            gsap.from('.anim-up', {
                scrollTrigger: {
                    trigger: '.anim-up-trigger',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            });

        }, containerRef);
        return () => ctx.revert();
    }, [slug]);

    if (!service) return null;

    const Icon = service.icon;

    return (
        <div ref={containerRef}>
            <div className="container mx-auto px-6 md:px-8 py-8 pt-32">
                <Link to="/services" className="inline-flex items-center gap-2 text-muted-foreground hover:text-black transition-colors mb-8 group">
                    <ArrowLeft className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                    Back to Services
                </Link>
            </div>

            <PageHeader
                title={service.title}
                subtitle={service.subtitle}
            />

            <Section className="border-t border-black/10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
                    {/* Main Content */}
                    <div className="md:col-span-12 lg:col-span-8 space-y-20">

                        {/* Overview */}
                        <div className="anim-up-trigger anim-up">
                            <h3 className="font-display text-2xl mb-6">The Overview</h3>
                            <p className="text-xl text-muted-foreground leading-relaxed">
                                {service.longDescription}
                            </p>
                        </div>

                        {/* Challenge & Solution */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 anim-up">
                            <div className="bg-white p-8 rounded-2xl border border-black/5">
                                <span className="text-sm font-medium tracking-wider uppercase text-red-500 mb-4 block">The Challenge</span>
                                <p className="text-muted-foreground leading-relaxed">{service.challenge}</p>
                            </div>
                            <div className="bg-black text-white p-8 rounded-2xl">
                                <span className="text-sm font-medium tracking-wider uppercase text-blue-400 mb-4 block">Our Solution</span>
                                <p className="text-white/80 leading-relaxed">{service.solution}</p>
                            </div>
                        </div>

                        {/* Deliverables */}
                        <div className="anim-up">
                            <h3 className="font-display text-2xl mb-8">What We Deliver</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {service.deliverables.map((item) => (
                                    <div key={item} className="flex items-center gap-4 p-4 bg-white border border-black/5 rounded-xl">
                                        <div className="w-8 h-8 rounded-full bg-[#0082f3]/10 flex items-center justify-center shrink-0">
                                            <Check className="w-4 h-4 text-[#0082f3]" />
                                        </div>
                                        <span className="font-medium">{item}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>

                    {/* Sidebar */}
                    <div className="md:col-span-12 lg:col-span-4 space-y-8">
                        <div className="sticky top-32">
                            <div className="bg-white p-8 rounded-2xl border border-black/5 shadow-lg mb-8">
                                <div className="flex items-center gap-4 mb-8">
                                    <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-white" style={{ backgroundColor: service.color }}>
                                        <Icon className="w-8 h-8" />
                                    </div>
                                    <div>
                                        <span className="block font-display text-xl">{service.title}</span>
                                        <span className="block text-sm text-green-600 font-medium">Available Now</span>
                                    </div>
                                </div>

                                <h4 className="font-medium text-sm text-muted-foreground uppercase tracking-wider mb-4">Expected Outcomes</h4>
                                <div className="space-y-6">
                                    {service.outcomes.map((outcome) => (
                                        <div key={outcome.label} className="flex items-center justify-between border-b border-black/5 pb-4 last:border-0 last:pb-0">
                                            <span className="text-muted-foreground">{outcome.label}</span>
                                            <span className="font-display text-xl">{outcome.value}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-[#f3f3f3] p-8 rounded-2xl border border-black/5 text-center">
                                <h4 className="font-display text-xl mb-4">Start a Project</h4>
                                <p className="text-muted-foreground text-sm mb-6">Ready to see these results for your business?</p>
                                <Link
                                    to="/contact"
                                    className="flex items-center justify-center gap-2 w-full bg-black text-white py-4 rounded-full hover:bg-[#0082f3] transition-colors duration-300"
                                >
                                    <span>Get in touch</span>
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </div>
    );
};

export default SingleServicePage;
