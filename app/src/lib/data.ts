import {
    Palette,
    Share2,
    Globe,
    TrendingUp,
    PenTool,
    Camera
} from 'lucide-react';

export const services = [
    {
        id: 1,
        title: 'Brand Identity',
        slug: 'brand-identity',
        subtitle: 'Crafting Unique Visual Stories',
        description: 'We create distinctive brand identities that resonate with your audience. From logo design to complete brand guidelines, we ensure your brand stands out in a crowded marketplace.',
        longDescription: 'Your brand is more than just a logo; it is the soul of your business. We dive deep into your company ethos, target audience, and market positioning to build a cohesive visual identity that tells your unique story.',
        icon: Palette,
        color: '#0082f3',
        features: ['Logo Design', 'Brand Guidelines', 'Visual Identity', 'Brand Strategy'],
        image: '/images/service-branding.jpg',
        challenge: 'In a saturated market, standing out is difficult. Inconsistent branding leads to confusion and lack of trust from potential customers.',
        solution: 'We develop a comprehensive brand system that ensures consistency across all touchpoints. Our process involves deep research, strategic positioning, and creative exploration.',
        deliverables: [
            'Primary & Secondary Logos',
            'Color Palette & Typography System',
            'Brand Guidelines Book',
            'Social Media Assets',
            'Stationery Design'
        ],
        outcomes: [
            { label: 'Brand Recognition', value: '+45%' },
            { label: 'Customer Trust', value: '+60%' },
            { label: 'Consistency', value: '100%' }
        ]
    },
    {
        id: 2,
        title: 'Social Media',
        slug: 'social-media',
        subtitle: 'Building Digital Communities',
        description: 'Transform your social presence with engaging content and strategic campaigns. We help brands connect with their audience and build lasting relationships online.',
        longDescription: 'Social media is the modern town square. We help you navigate the noise with content that stops the scroll and strategies that foster genuine community engagement.',
        icon: Share2,
        color: '#e23939',
        features: ['Content Strategy', 'Community Management', 'Paid Campaigns', 'Analytics'],
        image: '/images/service-social.jpg',
        challenge: 'Algorithm changes and content saturation make it hard to reach your audience organically. Engagement is dropping across platforms.',
        solution: 'We create data-backed content strategies that prioritize engagement and community building. We mix organic storytelling with targeted paid amplification.',
        deliverables: [
            'Social Media Strategy',
            'Monthly Content Calendars',
            'Community Management',
            'Paid Ad Campaigns',
            'Performance Reporting'
        ],
        outcomes: [
            { label: 'Engagement Rate', value: '+3x' },
            { label: 'Follower Growth', value: '+25%' },
            { label: 'Lead Gen', value: '+40%' }
        ]
    },
    {
        id: 3,
        title: 'Web Design',
        slug: 'web-design',
        subtitle: 'Digital Experiences That Convert',
        description: 'Beautiful, functional websites that drive results. We combine stunning design with seamless user experience to create digital platforms that engage and convert.',
        longDescription: 'Your website is your 24/7 salesperson. We design and build responsive, accessible, and performant websites that not only look amazing but also drive business goals.',
        icon: Globe,
        color: '#0082f3',
        features: ['UI/UX Design', 'Responsive Development', 'E-commerce', 'Web Applications'],
        image: '/images/service-web.jpg',
        challenge: 'Slow, outdated, or confusing websites drive users away. High bounce rates and low conversion rates are symptoms of poor UX.',
        solution: 'We focus on user-centric design principles. We map out user journeys, optimize for speed and accessibility, and design interfaces that are both beautiful and intuitive.',
        deliverables: [
            'UI/UX Design',
            'Frontend Development',
            'CMS Integration',
            'SEO Foundation',
            'Performance Optimization'
        ],
        outcomes: [
            { label: 'Conversion Rate', value: '+80%' },
            { label: 'Page Speed', value: '<2s' },
            { label: 'Bounce Rate', value: '-40%' }
        ]
    },
    {
        id: 4,
        title: 'Digital Marketing',
        slug: 'digital-marketing',
        subtitle: 'Data-Driven Growth Strategies',
        description: 'Accelerate your business growth with targeted digital marketing campaigns. We leverage data and creativity to deliver measurable results.',
        longDescription: 'We take the guesswork out of growth. Our marketing strategies are built on data, tested for performance, and optimized for maximum ROI.',
        icon: TrendingUp,
        color: '#000000',
        features: ['SEO Optimization', 'PPC Campaigns', 'Email Marketing', 'Analytics'],
        image: '/images/service-marketing.jpg',
        challenge: 'Wasted ad spend and unclear ROI are common in digital marketing. Targeting the wrong audience leads to high costs and low results.',
        solution: 'We implement full-funnel marketing strategies. From awareness to retention, we track every touchpoint and optimize for cost-effective acquisition.',
        deliverables: [
            'SEO Audit & Strategy',
            'Google & Meta Ads Management',
            'Email Automations',
            'Conversion Rate Optimization',
            'Monthly ROI Reports'
        ],
        outcomes: [
            { label: 'ROAS', value: '4.5x' },
            { label: 'Cost Per Lead', value: '-35%' },
            { label: 'Traffic', value: '+150%' }
        ]
    },
    {
        id: 5,
        title: 'Content Creation',
        slug: 'content-creation',
        subtitle: 'Stories That Inspire Action',
        description: 'Compelling content that tells your brand story. From blog posts to video production, we create content that engages and converts.',
        longDescription: 'Content is king, but context is queen. We create high-quality, relevant content that educates, entertains, and inspires your audience to take action.',
        icon: PenTool,
        color: '#7a7a7a',
        features: ['Copywriting', 'Video Production', 'Photography', 'Motion Graphics'],
        image: '/images/project-1.jpg',
        challenge: ' Producing consistent, high-quality content is resource-intensive. Generic content fails to capture attention or build authority.',
        solution: 'We operate as your external content studio. We produce professional photography, video, and copy that aligns with your brand voice and marketing goals.',
        deliverables: [
            'Brand Photography',
            'Promotional Videos',
            'Blog & Article Writing',
            'Motion Graphics',
            'Podcast Production'
        ],
        outcomes: [
            { label: 'Content Reach', value: '+200%' },
            { label: 'Brand Sentiment', value: 'Positive' },
            { label: 'Shares', value: '+5x' }
        ]
    },
    {
        id: 6,
        title: 'Creative Production',
        slug: 'creative-production',
        subtitle: 'Bringing Ideas to Life',
        description: 'End-to-end creative production services that elevate your brand. From concept to execution, we deliver high-quality creative assets.',
        longDescription: 'We handle the heavy lifting of creative production. Whether it’s a commercial shoot or a 3D animation, we manage the entire process to deliver broadcast-quality assets.',
        icon: Camera,
        color: '#0082f3',
        features: ['Photo Shoots', 'Video Production', 'Animation', 'Post-Production'],
        image: '/images/project-2.jpg',
        challenge: 'Managing complex creative projects requires specialized skills and equipment. Poor production quality reflects poorly on the brand.',
        solution: 'We bring top-tier production value to every project. Our team of directors, editors, and animators ensures that every frame matches your brand’s standards.',
        deliverables: [
            'Commercial Production',
            '3D Animation',
            'Sound Design',
            'Color Grading',
            'Visual Effects'
        ],
        outcomes: [
            { label: 'Production Value', value: 'High' },
            { label: 'Turnaround', value: 'Fast' },
            { label: 'Client Approval', value: '100%' }
        ]
    }
];
