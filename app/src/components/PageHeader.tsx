import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';
import Section from './Section';

interface PageHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
}

const PageHeader = ({ title, subtitle, className }: PageHeaderProps) => {
    const containerRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const subtitleRef = useRef<HTMLParagraphElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            // Split text for animation
            let splitTitle: SplitType | null = null;

            if (titleRef.current) {
                splitTitle = new SplitType(titleRef.current, { types: 'chars,words' });

                gsap.from(splitTitle.chars, {
                    y: 100,
                    opacity: 0,
                    duration: 1,
                    stagger: 0.02,
                    ease: 'power4.out',
                    delay: 0.2
                });
            }

            if (subtitleRef.current) {
                gsap.from(subtitleRef.current, {
                    y: 20,
                    opacity: 0,
                    duration: 0.8,
                    ease: 'power3.out',
                    delay: 0.6
                });
            }
        }, containerRef);

        return () => ctx.revert();
    }, [title]);

    return (
        <Section className={`pt-32 md:pt-48 pb-12 md:pb-20 ${className || ''}`} ref={containerRef}>
            <div className="max-w-4xl">
                <h1
                    ref={titleRef}
                    className="font-display text-display-2 md:text-display-1 uppercase leading-[0.9] text-foreground mb-8"
                >
                    {title}
                </h1>
                {subtitle && (
                    <p
                        ref={subtitleRef}
                        className="font-body text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed"
                    >
                        {subtitle}
                    </p>
                )}
            </div>
        </Section>
    );
};

export default PageHeader;
