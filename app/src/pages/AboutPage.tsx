import { useEffect, useRef } from 'react';
import gsap from 'gsap';

import PageHeader from '../components/PageHeader';
import Section from '../components/Section';

const values = [
    {
        title: 'Precision',
        description: 'We believe that every pixel matters. Our attention to detail borders on obsession, ensuring that the final output is nothing short of perfect.'
    },
    {
        title: 'Impact',
        description: 'Design is not just about aesthetics; it is about results. We create digital experiences that drive conversion, engagement, and growth.'
    },
    {
        title: 'Partnership',
        description: 'We don’t just work for you; we work with you. We view our clients as partners, and your success is our success.'
    }
];

const processSteps = [
    {
        phase: '01',
        title: 'Discovery',
        description: 'We start by understanding your brand, your goals, and your audience. We ask the hard questions to get to the core of your problem.'
    },
    {
        phase: '02',
        title: 'Strategy',
        description: 'We define a clear path forward. This includes user personas, journey mapping, and a technical roadmap to ensure success.'
    },
    {
        phase: '03',
        title: 'Design',
        description: 'We bring the vision to life. This is where we explore visual directions, prototype interactions, and refine the aesthetic.'
    },
    {
        phase: '04',
        title: 'Development',
        description: 'We build with clean, scalable code. We ensure performance, accessibility, and responsiveness across all devices.'
    }
];

const AboutPage = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Animate Values
            gsap.from('.value-card', {
                scrollTrigger: {
                    trigger: '.values-grid',
                    start: 'top 80%',
                },
                y: 50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            });

            // Animate Process
            gsap.from('.process-row', {
                scrollTrigger: {
                    trigger: '.process-list',
                    start: 'top 75%',
                },
                x: -50,
                opacity: 0,
                duration: 0.8,
                stagger: 0.15,
                ease: 'power3.out'
            });

            // Simple parallax for image if we had one
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <div ref={containerRef}>
            <PageHeader
                title="Who We Are"
                subtitle="A collective of thinkers, makers, and problem solvers dedicated to crafting digital experiences that matter."
            />

            {/* Narrative Section */}
            <Section className="border-t border-black/10">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
                    <div className="md:col-span-4">
                        <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">The Narrative</span>
                    </div>
                    <div className="md:col-span-8">
                        <p className="font-display text-3xl md:text-5xl leading-tight">
                            We believe that great design is born at the intersection of strategy and creativity. It is not enough to just look good; it must work brilliantly.
                        </p>
                        <p className="mt-8 text-lg text-muted-foreground leading-relaxed max-w-2xl">
                            Founded in 2024, Think It Media was built on the premise that digital agencies were becoming too transactional. We wanted to bring back the craft, the partnership, and the strategic depth that truly moves the needle for brands. We help ambitious companies engage their audience and disrupt their markets.
                        </p>
                    </div>
                </div>
            </Section>

            {/* Values Section */}
            <Section className="bg-white">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-4">
                        <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">Our Values</span>
                    </div>
                    <div className="md:col-span-8">
                        <h2 className="font-display text-4xl md:text-5xl">The principles that guide us.</h2>
                    </div>
                </div>

                <div className="values-grid grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
                    {values.map((value) => (
                        <div key={value.title} className="value-card group">
                            <div className="w-full h-[1px] bg-black/10 mb-6 group-hover:bg-black/30 transition-colors duration-500" />
                            <h3 className="font-display text-2xl mb-4">{value.title}</h3>
                            <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Process Section */}
            <Section className="bg-[#f3f3f3]">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-12 mb-16">
                    <div className="md:col-span-4">
                        <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">The Process</span>
                    </div>
                    <div className="md:col-span-8">
                        <h2 className="font-display text-4xl md:text-5xl">How we execute.</h2>
                    </div>
                </div>

                <div className="process-list space-y-8">
                    {processSteps.map((step) => (
                        <div key={step.phase} className="process-row group border-b border-black/10 pb-8 last:border-0 hover:bg-white/50 transition-colors duration-500 p-6 -mx-6 rounded-2xl">
                            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
                                <div className="md:col-span-2">
                                    <span className="font-display text-xl text-black/40 group-hover:text-black transition-colors duration-300">{step.phase}</span>
                                </div>
                                <div className="md:col-span-4">
                                    <h3 className="font-display text-3xl group-hover:translate-x-2 transition-transform duration-300">{step.title}</h3>
                                </div>
                                <div className="md:col-span-6">
                                    <p className="text-muted-foreground text-lg">{step.description}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>
        </div>
    );
};

export default AboutPage;
