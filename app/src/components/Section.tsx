import React, { forwardRef } from 'react';

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    containerClassName?: string;
}

const Section = forwardRef<HTMLElement, SectionProps>(({ className, containerClassName, children, ...props }, ref) => {
    return (
        <section
            ref={ref}
            className={`relative w-full py-20 md:py-32 overflow-hidden ${className || ''}`}
            {...props}
        >
            <div className={`container mx-auto px-6 md:px-8 ${containerClassName || ''}`}>
                {children}
            </div>
        </section>
    );
});

Section.displayName = 'Section';

export default Section;
