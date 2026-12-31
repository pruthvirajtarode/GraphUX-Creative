/* ==========================================================================
   GraphUX Creative — Studio Data Catalog
   Portfolio Case Studies, 12 Core Services & Capability Details
   ========================================================================== */

const STUDIO_INFO = {
  name: 'GraphUX Creative',
  ceo: 'Umagauri Tammewar',
  email: 'umagauritammewar@gmail.com',
  whatsappNumber: '919579266344',
  phoneDisplay: '+91 9579266344',
  location: 'Nanded, Maharashtra, India · Serving Clients Pan-India'
};

const PORTFOLIO_PROJECTS = [
  {
    id: 'aurelia-web',
    group: 'uiux',
    category: 'Website UI & Front-End',
    title: 'Aurelia Living — Editorial Boutique Storefront',
    subtitle: 'High-conversion desktop and mobile web experience crafted for a home and lifestyle label.',
    image: 'assets/images/work-web-ui.jpg',
    deliverableKey: 'Website UI',
    timeline: '3 Weeks',
    tools: ['Figma', 'HTML5/CSS3', 'JavaScript', 'React.js'],
    challenge: 'The brand needed a digital flagship that reflected its craftsmanship while simplifying product discovery and inquiry flows on mobile.',
    solution: 'We designed an editorial layout with clear typographic hierarchy, balanced whitespace, streamlined navigation, and a responsive front-end build.',
    outcomes: [
      'Responsive desktop, tablet, and mobile UI system',
      'Interactive Figma prototype validated before development',
      'Cohesive product storytelling and inquiry flow'
    ]
  },
  {
    id: 'veda-mobile',
    group: 'uiux',
    category: 'Mobile App UI',
    title: 'VedaWealth — Personal Finance Mobile App',
    subtitle: 'Light and dark mode mobile interface designed for clarity and everyday usability.',
    image: 'assets/images/work-mobile-app.jpg',
    deliverableKey: 'Mobile App UI',
    timeline: '4 Weeks',
    tools: ['Figma', 'Design Systems', 'Prototyping'],
    challenge: 'Complex financial metrics and goal trackers felt overwhelming to first-time mobile users, causing high drop-offs during onboarding.',
    solution: 'We restructured the information architecture into clear visual cards, intuitive bottom navigation, and readable progress summaries.',
    outcomes: [
      '30+ high-fidelity iOS and Android app screens',
      'Reusable component and token library in Figma',
      'Clickable onboarding and dashboard prototype'
    ]
  },
  {
    id: 'saffron-identity',
    group: 'graphic',
    category: 'Logo & Brand Identity',
    title: 'Saffron & Stone — Signature Brand Identity',
    subtitle: 'Logo mark, embossed stationery, packaging direction, and brand usage guidelines.',
    image: 'assets/images/work-brand-identity.jpg',
    deliverableKey: 'Logo & Brand Identity',
    timeline: '2 Weeks',
    tools: ['Adobe Photoshop', 'Figma', 'Canva'],
    challenge: 'A newly founded artisanal studio needed a cohesive identity that translated cleanly across packaging, business cards, and digital touchpoints.',
    solution: 'We crafted a geometric monogram, paired warm ivory and obsidian tones, and delivered a complete usage guide with print-ready artwork.',
    outcomes: [
      'Primary logo, monogram, and lockup variations',
      'Print-ready stationery and packaging templates',
      'Comprehensive colour and typography brand guide'
    ]
  },
  {
    id: 'lumiere-social',
    group: 'graphic',
    category: 'Social Media & Carousels',
    title: 'Atelier Lumière — Editorial Instagram Campaign',
    subtitle: 'Swipeable carousels, cohesive feed architecture, and reusable Canva brand kits.',
    image: 'assets/images/work-social-campaign.jpg',
    deliverableKey: 'Instagram Carousels',
    timeline: '10 Days',
    tools: ['Canva', 'Adobe Photoshop'],
    challenge: 'Inconsistent social posts diluted brand perception and made it harder for prospective clients to trust the brand online.',
    solution: 'We created a cohesive 18-post editorial grid system with swipeable storytelling carousels and editable Canva templates for the team.',
    outcomes: [
      'Swipeable multi-slide Instagram carousel suite',
      'Cohesive feed aesthetic and story highlight covers',
      'Editable Canva brand templates for ongoing reuse'
    ]
  },
  {
    id: 'meridian-deck',
    group: 'graphic',
    category: 'Pitch Deck & Editorial',
    title: 'Meridian Ventures — Seed-Stage Investor Deck',
    subtitle: 'Structured 22-slide executive pitch deck and company profile lookbook.',
    image: 'assets/images/work-pitch-deck.jpg',
    deliverableKey: 'Pitch Decks & Brochures',
    timeline: '1 Week',
    tools: ['Figma', 'Canva', 'Adobe Photoshop'],
    challenge: 'Founders had strong traction numbers trapped inside dense, text-heavy slides that lacked visual clarity in investor meetings.',
    solution: 'We distilled their narrative into clean visual slides with custom data graphics, balanced margins, and clear key metric highlights.',
    outcomes: [
      '22 custom-designed investor narrative slides',
      'Clean visual charts, timelines, and KPI cards',
      'Delivered in both PDF and editable Canva formats'
    ]
  }
];

const SERVICES = [
  // UI/UX & Web Division (6)
  {
    id: 'uiux-web',
    num: '01',
    group: 'uiux',
    cat: 'UI/UX & Web',
    deliverableKey: 'Website UI',
    title: 'Website UI Design & Front-End',
    short: 'Responsive website interfaces crafted for credibility, with optional HTML5, CSS3, Bootstrap, JS & React.js builds.',
    desc: 'We design clean, editorial-grade websites that communicate value immediately—balancing strong visual hierarchy with effortless usability across desktop and mobile.',
    items: [
      'Desktop & Mobile Responsive Screens',
      'Clear Visual Hierarchy & Layout Grid',
      'Optional Front-End Build (HTML5, CSS3, JS, React.js)',
      'Developer-Ready Figma Files'
    ],
    tools: ['Figma', 'HTML5/CSS3', 'JavaScript', 'React.js'],
    best: 'Official company websites, startups, agencies & service brands.'
  },
  {
    id: 'uiux-landing',
    num: '02',
    group: 'uiux',
    cat: 'UI/UX & Web',
    deliverableKey: 'Website UI',
    title: 'Landing Page Design',
    short: 'Conversion-focused single-page layouts structured to turn visitors into inquiries and customers.',
    desc: 'Every section flows purposefully from value proposition to proof and clear call-to-action—maximizing inquiries for launches and marketing campaigns.',
    items: [
      'Conversion-First Section Flow',
      'Mobile-Optimized Responsive UI',
      'Lead Capture & CTA Placement',
      'Campaign-Ready Visual Polish'
    ],
    tools: ['Figma', 'HTML5/CSS3', 'Bootstrap'],
    best: 'Product launches, D2C offers, SaaS & lead-generation campaigns.'
  },
  {
    id: 'uiux-mobile',
    num: '03',
    group: 'uiux',
    cat: 'UI/UX & Web',
    deliverableKey: 'Mobile App UI',
    title: 'Mobile App Interfaces',
    short: 'Clean iOS & Android app screens built around smooth, thumb-friendly user journeys in Figma.',
    desc: 'From onboarding and dashboards to core product flows, we craft mobile experiences that feel natural, uncluttered, and cohesive.',
    items: [
      'iOS & Android Screen Suites',
      'Onboarding & Navigation Flows',
      'Reusable Component Library',
      'Consistent Typography & Color Tokens'
    ],
    tools: ['Figma', 'Canva'],
    best: 'Mobile-first startups, booking platforms & consumer apps.'
  },
  {
    id: 'uiux-wire',
    num: '04',
    group: 'uiux',
    cat: 'UI/UX & Web',
    deliverableKey: 'Wireframes & Prototypes',
    title: 'Wireframes & Prototypes',
    short: 'Interactive blueprints that validate user flows and architecture before development begins.',
    desc: 'Save engineering time by testing screen structures, information architecture, and clickable prototypes with stakeholders early.',
    items: [
      'Low & High-Fidelity Wireframes',
      'Clickable Figma Prototypes',
      'User Flow & Sitemap Architecture',
      'Early Stakeholder Review Support'
    ],
    tools: ['Figma'],
    best: 'Founders planning new digital products or complex platforms.'
  },
  {
    id: 'uiux-redesign',
    num: '05',
    group: 'uiux',
    cat: 'UI/UX & Web',
    deliverableKey: 'Website Redesign',
    title: 'Website Redesign & UX Polish',
    short: 'Transform dated websites with sharper aesthetics, better readability, and smoother flows.',
    desc: 'We diagnose usability bottlenecks, cluttered layouts, and weak visual hierarchy—then rebuild the experience for modern audiences.',
    items: [
      'UX Friction & Layout Audit',
      'Modernized Visual Interface',
      'Simplified Navigation Structure',
      'Mobile Responsiveness Upgrade'
    ],
    tools: ['Figma', 'HTML5/CSS3', 'JavaScript'],
    best: 'Established businesses refreshing their digital presence.'
  },
  {
    id: 'uiux-ucd',
    num: '06',
    group: 'uiux',
    cat: 'UI/UX & Web',
    deliverableKey: 'Website UI',
    title: 'User-Centred Design Systems',
    short: 'Scalable buttons, typography, spacing, and design tokens for lasting brand consistency.',
    desc: 'Rooted in user-centred design principles so your product stays unified as new pages, features, and campaigns launch.',
    items: [
      'Typography & Spacing Scale',
      'Reusable Figma Components',
      'Accessible Color Guidelines',
      'Handoff Documentation Notes'
    ],
    tools: ['Figma'],
    best: 'Growing teams scaling multi-page web & app ecosystems.'
  },

  // Branding & Graphic Design Division (6)
  {
    id: 'gd-brand',
    num: '07',
    group: 'graphic',
    cat: 'Branding & Graphics',
    deliverableKey: 'Logo & Brand Identity',
    title: 'Logo & Brand Identity',
    short: 'Distinctive logos, cohesive colour palettes, and typography systems for instant recognition.',
    desc: 'We build recognizable brand identities designed to look authoritative across websites, social media, presentations, and print.',
    items: [
      'Primary Logo & Mark Variations',
      'Intentional Brand Color Palette',
      'Typography Pairing System',
      'Brand Identity Usage Guide & High-Res Exports'
    ],
    tools: ['Canva', 'Adobe Photoshop', 'Figma'],
    best: 'New ventures, rebrands & ambitious Indian founders.'
  },
  {
    id: 'gd-social',
    num: '08',
    group: 'graphic',
    cat: 'Branding & Graphics',
    deliverableKey: 'Instagram Carousels',
    title: 'Social Media & Instagram Carousels',
    short: 'Scroll-stopping Instagram creatives, swipeable carousels, and cohesive feed aesthetics.',
    desc: 'Strategic visual storytelling crafted to increase saves, shares, and brand recall on Instagram, LinkedIn, and digital channels.',
    items: [
      'Swipeable Instagram Carousels',
      'Branded Feed Post Templates',
      'Story & Highlight Cover Sets',
      'Editable Template Links for Quick Reuse'
    ],
    tools: ['Canva', 'Adobe Photoshop'],
    best: 'D2C brands, creators, educators & growing businesses.'
  },
  {
    id: 'gd-posters',
    num: '09',
    group: 'graphic',
    cat: 'Branding & Graphics',
    deliverableKey: 'Posters & Ads',
    title: 'Posters, Banners & Ad Creatives',
    short: 'High-impact promotional artwork and marketing graphics crafted for digital and print.',
    desc: 'From festive Indian campaign visuals to paid ad banners and event posters, every piece is composed for immediate visual clarity.',
    items: [
      'Digital Ad Banner Suites',
      'Event & Promotional Posters',
      'Campaign Creative Concepts',
      'Print-Ready High-Resolution Exports'
    ],
    tools: ['Adobe Photoshop', 'Canva'],
    best: 'Marketing teams, product launches & event promotions.'
  },
  {
    id: 'gd-decks',
    num: '10',
    group: 'graphic',
    cat: 'Branding & Graphics',
    deliverableKey: 'Pitch Decks & Brochures',
    title: 'Presentation & Pitch Deck Design',
    short: 'Executive pitch decks, company profiles, and structured editorial layouts.',
    desc: 'We turn dense information into persuasive, well-paced slides guided by clean margins, spacing, and visual hierarchy.',
    items: [
      'Investor & Sales Pitch Decks',
      'Company Profile Brochures',
      'Editable Canva / PDF Deliverables',
      'Clean Data & Icon Styling'
    ],
    tools: ['Canva', 'Figma'],
    best: 'Founders pitching investors, agencies & corporate teams.'
  },
  {
    id: 'gd-type',
    num: '11',
    group: 'graphic',
    cat: 'Branding & Graphics',
    deliverableKey: 'Logo & Brand Identity',
    title: 'Typography & Colour Direction',
    short: 'Intentional font pairings, expressive typography, and mood-aligned palettes.',
    desc: 'Strong typography and colour harmony elevate how audiences perceive your brand—turning ordinary text into a signature visual voice.',
    items: [
      'Custom Font Pairing Guide',
      'Mood-Matched Color Schemes',
      'Creative Typographic Artwork',
      'Contrast & Readability Polish'
    ],
    tools: ['Figma', 'Canva', 'Adobe Photoshop'],
    best: 'Brands seeking an unmistakable, refined visual tone.'
  },
  {
    id: 'gd-info',
    num: '12',
    group: 'graphic',
    cat: 'Branding & Graphics',
    deliverableKey: 'Posters & Ads',
    title: 'Infographics & Visual Concepts',
    short: 'Clear, shareable visual explanations grounded in hierarchy, balance, and composition.',
    desc: 'We simplify complex processes, comparisons, and insights into engaging infographics designed for rapid comprehension.',
    items: [
      'Custom Infographic Layouts',
      'Step-by-Step Visual Guides',
      'Social-Ready Data Graphics',
      'Original Creative Concepts'
    ],
    tools: ['Canva', 'Adobe Photoshop'],
    best: 'Reports, educational content, startups & thought leadership.'
  }
];

const EXTRA_INFO = {
  'stack-design': {
    cat: 'Design & Front-End Suite',
    title: 'Figma, Canva, Photoshop & Code',
    desc: 'We pair the right creative tool with clean front-end engineering so you get refined aesthetics and effortless future editability.',
    items: [
      'Figma — Wireframes, interactive prototypes, UI systems & responsive screens',
      'Canva — Brand kits, social media templates, presentations & short-form video',
      'Adobe Photoshop — Image retouching, creative compositions & poster artwork',
      'HTML5, CSS3, Bootstrap, JavaScript & React.js — Responsive front-end builds'
    ],
    best: 'Seamless collaboration between brand teams and developers.'
  },
  'stack-content': {
    cat: 'Digital Storytelling',
    title: 'Video & Social Content Design',
    desc: 'Extending static graphic design into cohesive social storytelling that builds trust and recall across modern platforms.',
    items: [
      'Short-form video editing in Canva for Reels & Shorts',
      'Cohesive visual storytelling & narrative pacing',
      'Branded social media templates aligned to your visual identity'
    ],
    best: 'Brands building consistent visibility on Instagram & LinkedIn.'
  },
  'stack-handoff': {
    cat: 'Production & Delivery',
    title: 'Clean Files & Developer Handoff',
    desc: 'Every engagement concludes with organized, ready-to-use assets so your internal team or engineers can ship immediately.',
    items: [
      'Structured Figma component libraries and responsive specs',
      'Print-ready PDF, high-resolution PNG/JPG, and editable Canva links',
      'Clean, well-commented front-end code for web deliverables'
    ],
    best: 'Growing businesses that value speed, clarity, and reliability.'
  }
};

const ESTIMATOR_CONFIG = {
  types: {
    brand: {
      label: 'Logo & Brand Identity',
      baseMin: 10000,
      baseMax: 16000,
      weeks: '1 – 2 Weeks',
      deliverable: 'Logo & Brand Identity'
    },
    website: {
      label: 'Website UI & Front-End Build',
      baseMin: 22000,
      baseMax: 35000,
      weeks: '2 – 3 Weeks',
      deliverable: 'Website UI'
    },
    mobile: {
      label: 'Mobile App UI/UX (iOS & Android)',
      baseMin: 30000,
      baseMax: 50000,
      weeks: '3 – 5 Weeks',
      deliverable: 'Mobile App UI'
    },
    social: {
      label: 'Social Media & Instagram Kit',
      baseMin: 8000,
      baseMax: 14000,
      weeks: '7 – 10 Days',
      deliverable: 'Instagram Carousels'
    },
    deck: {
      label: 'Investor Pitch Deck & Profile',
      baseMin: 9000,
      baseMax: 15000,
      weeks: '5 – 7 Days',
      deliverable: 'Pitch Decks & Brochures'
    }
  },
  scales: {
    essential: { label: 'Essential Scope', mult: 1.0 },
    growth: { label: 'Growth Scope', mult: 1.35 },
    flagship: { label: 'Complete Flagship', mult: 1.75 }
  },
  addons: {
    prototype: { label: 'Interactive Clickable Prototype', min: 4000, max: 7000 },
    brandkit: { label: 'Editable Canva Brand Kit', min: 3500, max: 6000 },
    frontend: { label: 'Responsive Front-End Code', min: 8000, max: 14000 },
    rush: { label: 'Priority Fast-Track Delivery', min: 5000, max: 8000 }
  }
};

const LEGAL_DOCS = {
  privacy: {
    title: 'Privacy Policy',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Information You Share',
        body: 'When you submit a project inquiry or contact GraphUX Creative via WhatsApp or email, we only collect the contact and project details you voluntarily provide (such as your name, email, phone number, city, and project brief).'
      },
      {
        heading: '2. How We Use Your Details',
        body: 'Your information is used strictly to prepare project proposals, communicate about your design scope, and deliver requested services. We never sell, rent, or share client contact details with third-party marketers.'
      },
      {
        heading: '3. Client Confidentiality',
        body: 'All brand assets, business plans, and product ideas shared during discovery or execution are treated as confidential. NDA agreements are available upon request before kickoff.'
      }
    ]
  },
  terms: {
    title: 'Terms of Engagement',
    updated: 'Effective January 2026',
    sections: [
      {
        heading: '1. Project Scope & Milestones',
        body: 'Every engagement begins with a written scope document outlining deliverables, revision rounds, timelines, and INR pricing. Work commences upon mutual confirmation and an initial booking milestone.'
      },
      {
        heading: '2. Revisions & Approvals',
        body: 'Structured feedback rounds are included in every package so designs align with your business goals. Additional scope changes outside the agreed brief are quoted transparently before work begins.'
      },
      {
        heading: '3. Intellectual Property & Ownership',
        body: 'Upon final milestone completion, full ownership of all final approved deliverables, source files (Figma, Canva, Print-ready PDFs), and custom front-end code transfers completely to the client.'
      }
    ]
  }
};
