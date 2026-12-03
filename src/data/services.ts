export interface ServiceItem {
  id: string;
  number: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  description: string;
  extendedOverview: string;
  capabilities: string[];
  deliverables: string[];
  image: string;
  featured?: boolean;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'strategic-marketing-planning',
    number: '01',
    slug: 'strategic-marketing-planning',
    title: 'Strategic Marketing Planning',
    shortTitle: 'Marketing',
    category: 'Strategy & Growth',
    description:
      'Tailored marketing strategies to drive growth, maximize ROI, and achieve business goals with expert planning.',
    extendedOverview:
      'We architect full-funnel marketing roadmaps rooted in market research, brand positioning, audience analysis, and competitive benchmarking—aligning every campaign channel toward measurable revenue growth.',
    capabilities: [
      'Market Research & Opportunity Sizing',
      'Brand Positioning & Go-To-Market Architecture',
      'Multi-Channel Campaign Roadmapping',
      'Audience Segmentation & Funnel Diagnostics',
    ],
    deliverables: [
      'Comprehensive Growth & Positioning Playbook',
      'Channel Mix & Budget Allocation Blueprint',
      'Competitor Benchmarking Matrix',
      'Quarterly Execution & KPI Governance',
    ],
    image: '/src/assets/images/work_fincorp_strategy_1796310762770.jpg',
    featured: true,
  },
  {
    id: 'web-solutions',
    number: '02',
    slug: 'web-solutions',
    title: 'Web Solutions',
    shortTitle: 'Web Development',
    category: 'Web & Engineering',
    description:
      'Creating and developing websites that align perfectly with each business’s unique identity.',
    extendedOverview:
      'From bespoke corporate flagships to conversion-engineered landing systems and e-commerce storefronts, our web solutions unite brand precision, responsive engineering, and technical SEO readiness.',
    capabilities: [
      'Custom Website Design & Full-Stack Development',
      'Responsive UI/UX Architecture',
      'Technical Search Engine Optimisation Foundations',
      'Conversion Rate & Performance Engineering',
    ],
    deliverables: [
      'Production Web Platform Tailored to Brand Identity',
      'Mobile-First Responsive Layouts',
      'On-Page Semantic SEO & Structured Schema',
      'Speed, Accessibility & Security Hardening',
    ],
    image: '/src/assets/images/work_montano_web_1796310762637.jpg',
    featured: true,
  },
  {
    id: 'ppc-pay-per-click',
    number: '03',
    slug: 'ppc-pay-per-click',
    title: 'PPC (Pay-Per-Click)',
    shortTitle: 'PPC Advertising',
    category: 'Performance & SEM',
    description:
      'Strategic targeting to increase traffic and conversions.',
    extendedOverview:
      'Harness the power of strategic targeting and Search Engine Marketing (SEM) to capture high-intent demand across search and paid social channels while maximizing return on every ad dirham or dollar.',
    capabilities: [
      'Search Engine Marketing (SEM) & Paid Search',
      'Audience Intent & Bid Strategy Optimization',
      'Conversion Tracking & Attribution Setup',
      'Ad Creative Testing & Landing Page Alignment',
    ],
    deliverables: [
      'Structured Search & Paid Acquisition Campaigns',
      'Granular Keyword & Negative Keyword Frameworks',
      'Conversion & Event Tracking Configuration',
      'Ongoing ROAS & CPA Optimization Cycles',
    ],
    image: '/src/assets/images/service_ppc_analytics_1796311389154.jpg',
  },
  {
    id: 'social-media-marketing',
    number: '04',
    slug: 'social-media-marketing',
    title: 'Social Media Marketing',
    shortTitle: 'Social Media Marketing',
    category: 'Audience & Community',
    description:
      'Creating meaningful connections and driving impactful results for brands.',
    extendedOverview:
      'We build culturally fluent, high-engagement social ecosystems across Instagram, LinkedIn, TikTok, Facebook, and Snapchat—turning brand channels into consistent drivers of awareness and customer loyalty.',
    capabilities: [
      'Platform-Specific Editorial Calendars',
      'Community Management & Audience Growth',
      'Paid Social Campaign Amplification',
      'Regional & International Cultural Resonance',
    ],
    deliverables: [
      'Monthly Social Content & Publishing Strategy',
      'Visual & Short-Form Video Campaign Assets',
      'Engagement & Follower Growth Workflows',
      'Channel Performance Reporting',
    ],
    image: '/src/assets/images/service_social_media_1796311389416.jpg',
  },
  {
    id: 'digital-product-solutions',
    number: '05',
    slug: 'digital-product-solutions',
    title: 'Digital Product Solutions',
    shortTitle: 'Digital Products',
    category: 'Product & Experience',
    description:
      'Smart, creative digital assets crafted for performance and impact.',
    extendedOverview:
      'We empower modern businesses with purpose-built digital products, interactive brand interfaces, and scalable customer-facing assets engineered for usability, clarity, and commercial impact.',
    capabilities: [
      'Digital Product Interface & Experience Design',
      'Interactive Web & Customer Portal Assets',
      'Design Systems & Reusable Component Libraries',
      'Product Launch & Adoption Assets',
    ],
    deliverables: [
      'Cohesive Product UI/UX System',
      'Interactive Prototypes & Production Assets',
      'Brand-Aligned Digital Asset Suite',
      'Cross-Device Usability Verification',
    ],
    image: '/src/assets/images/work_clicknget_commerce_1796310763466.jpg',
  },
  {
    id: 'content-creation',
    number: '06',
    slug: 'content-creation',
    title: 'Content Creation',
    shortTitle: 'Content Creation',
    category: 'Storytelling & Media',
    description:
      'Brand storytelling through engaging content that drives meaningful interactions.',
    extendedOverview:
      'Let your brand story unfold with every piece of content—from authoritative articles and SEO-driven blog posts to visual infographics and campaign copy designed to spark authentic engagement.',
    capabilities: [
      'SEO-Aligned Editorial Articles & Blog Posts',
      'Brand Storytelling & Campaign Copywriting',
      'Infographics & Visual Communication Assets',
      'Multi-Format Funnel Content Production',
    ],
    deliverables: [
      'Brand Voice & Messaging Framework',
      'Editorial Articles, Copy & Visual Graphics',
      'Search-Optimized Web & Campaign Content',
      'Distribution-Ready Creative Packages',
    ],
    image: '/src/assets/images/work_cinematic_media_1796310765203.jpg',
  },
  {
    id: 'voice-over',
    number: '07',
    slug: 'voice-over',
    title: 'Voice Over',
    shortTitle: 'Voice Over',
    category: 'Audio Production',
    description:
      'Voice-over services for commercials, training materials and customer service.',
    extendedOverview:
      'Studio-grade voice-over production delivering captivating commercials, crisp corporate training narration, and warm, trustworthy customer service audio tailored to your audience.',
    capabilities: [
      'Commercial & Brand Campaign Voice-Over',
      'Corporate Training & E-Learning Narration',
      'IVR & Customer Service Audio Prompts',
      'Clean Mastering & Pronunciation Precision',
    ],
    deliverables: [
      'Broadcast-Ready Mastered Audio Files',
      'Multiple Pacing & Tone Variations',
      'Script Timing & Delivery Alignment',
      'Ready-to-Deploy Video & IVR Formats',
    ],
    image: '/src/assets/images/service_voice_audio_1796311389909.jpg',
  },
  {
    id: 'snapchat-lenses-creation',
    number: '08',
    slug: 'snapchat-lenses-creation',
    title: 'Snapchat Lenses Creation',
    shortTitle: 'Snapchat Lenses',
    category: 'AR & Interactive Media',
    description:
      'Custom Snapchat lenses designed to captivate and engage audiences.',
    extendedOverview:
      'Elevate your brand presence across the Gulf and global youth markets with custom augmented reality Snapchat Lenses built to spark playful interaction, organic sharing, and high brand recall.',
    capabilities: [
      'Custom Branded AR Lens Design & 3D Modeling',
      'Face, World & Interactive Trigger Experiences',
      'Snapchat Campaign Alignment & Launch Assets',
      'Performance-Optimized AR Package Delivery',
    ],
    deliverables: [
      'Custom Interactive Snapchat Lens Package',
      'Branded Visual & Motion Overlays',
      'Lens Studio Testing & Compliance',
      'Campaign Deployment Support',
    ],
    image: '/src/assets/images/service_snapchat_ar_1796311389269.jpg',
  },
  {
    id: 'ai-receptionist-automation',
    number: '09',
    slug: 'ai-receptionist-automation',
    title: 'AI Receptionist & Automation Workflows',
    shortTitle: 'AI & Automation',
    category: 'AI & Chatbots',
    description:
      'Automating chats, bookings and customer interactions with intelligent AI solutions.',
    extendedOverview:
      'Deploy intelligent automated chatbots and AI receptionist workflows that operate around the clock—qualifying inbound leads, handling bookings, answering FAQs, and routing inquiries without manual bottlenecks.',
    capabilities: [
      '24/7 AI Receptionist & Automated Chatbots',
      'Automated Appointment & Consultation Booking',
      'CRM & Lead Routing Workflow Integration',
      'Multi-Channel Customer Interaction Automation',
    ],
    deliverables: [
      'Custom Conversational AI & Chatbot Flows',
      'Automated Scheduling & Intake Pipelines',
      'Webhook & Business System Integrations',
      'Continuous Workflow Monitoring & Tuning',
    ],
    image: '/src/assets/images/service_ai_automation_1796311388741.jpg',
    featured: true,
  },
  {
    id: 'seo-sem',
    number: '10',
    slug: 'seo-sem',
    title: 'Search Engine Optimisation & SEM',
    shortTitle: 'Search Engine Optimisation',
    category: 'Search Visibility',
    description:
      'Extensive SEO and SEM programs engineered to improve search rankings, qualified organic traffic, and commercial conversions.',
    extendedOverview:
      'Built directly from our core search capability, our Search Engine Optimisation (SEO) and Search Engine Marketing (SEM) practice pairs technical architecture, authoritative content, and targeted search acquisition.',
    capabilities: [
      'Technical & On-Page Search Engine Optimisation',
      'Keyword Strategy & Search Intent Mapping',
      'Search Engine Marketing (SEM) Campaign Alignment',
      'Authority Content & Ranking Diagnostics',
    ],
    deliverables: [
      'Comprehensive Technical SEO Audit & Fixes',
      'Search Intent & Keyword Architecture',
      'On-Page Optimization & Schema Markup',
      'Integrated SEO + SEM Growth Plan',
    ],
    image: '/src/assets/images/service_ppc_analytics_1796311389154.jpg',
  },
];

export const CORE_HOME_SERVICES = SERVICES.slice(0, 9);

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return SERVICES.find((service) => service.slug === slug);
}
