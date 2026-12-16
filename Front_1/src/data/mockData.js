export const AVATAR_ASSETS = {
  user: '/src/assets/images/avatar_user_profile_1796958365681.jpg',
  testimonial1: '/src/assets/images/avatar_testimonial_1_1796958362756.jpg',
  testimonial2: '/src/assets/images/avatar_testimonial_2_1796958364315.jpg',
  testimonial3: '/src/assets/images/avatar_testimonial_3_1796958364317.jpg',
};

export const ACCENT_COLORS = [
  { name: 'Indigo', hex: '#4F46E5' },
  { name: 'Slate Navy', hex: '#0F172A' },
  { name: 'Cobalt', hex: '#1D4ED8' },
  { name: 'Forest', hex: '#0F766E' },
  { name: 'Burgundy', hex: '#9F1239' },
  { name: 'Charcoal', hex: '#334155' },
];

export const RESUME_FONTS = [
  { id: 'jakarta', label: 'Plus Jakarta Sans', style: 'Modern Geometric' },
  { id: 'dm', label: 'DM Sans', style: 'Clean Neutral' },
  { id: 'serif', label: 'Source Serif 4', style: 'Editorial Serif' },
  { id: 'mono', label: 'JetBrains Mono', style: 'Technical Mono' },
];

export const TEMPLATES_CATALOG = [
  {
    id: 'modern',
    name: 'Meridian Modern',
    category: 'Modern',
    description:
      'Balanced two-part header with structured section anchors and crisp visual rhythm for product, engineering, and design roles.',
    bestFor: 'Product & Engineering',
    defaultAccent: '#4F46E5',
    defaultFont: 'jakarta',
    atsScore: 98,
  },
  {
    id: 'minimal',
    name: 'Zurich Minimal',
    category: 'Minimal',
    description:
      'Swiss-inspired typographic layout using hairline rules and measured whitespace so career impact reads effortlessly.',
    bestFor: 'Design & Architecture',
    defaultAccent: '#0F172A',
    defaultFont: 'dm',
    atsScore: 99,
  },
  {
    id: 'executive',
    name: 'Sterling Executive',
    category: 'Executive',
    description:
      'Authoritative leadership format pairing editorial serif headings with compact, high-density accomplishment summaries.',
    bestFor: 'VP, Director & Finance',
    defaultAccent: '#1E293B',
    defaultFont: 'serif',
    atsScore: 97,
  },
  {
    id: 'creative',
    name: 'Atelier Creative',
    category: 'Creative',
    description:
      'Asymmetric left sidebar spotlighting core capabilities, languages, and credentials while keeping experience scannable.',
    bestFor: 'Brand, UX & Creative Leads',
    defaultAccent: '#4338CA',
    defaultFont: 'jakarta',
    atsScore: 94,
  },
  {
    id: 'ats',
    name: 'Standard ATS',
    category: 'ATS-Friendly',
    description:
      'Single-column parser-verified hierarchy built specifically to clear enterprise applicant tracking systems cleanly.',
    bestFor: 'Enterprise & Tech Applications',
    defaultAccent: '#0F172A',
    defaultFont: 'dm',
    atsScore: 100,
  },
];

export const INITIAL_RESUMES = [
  {
    id: 'res-senior-pm',
    title: 'Senior Product Designer — 2026',
    updatedAt: '2 hours ago',
    templateId: 'modern',
    accentColor: '#4F46E5',
    fontId: 'jakarta',
    sectionOrder: [
      'experience',
      'projects',
      'education',
      'skills',
      'certifications',
      'languages',
      'references',
    ],
    referencesOnRequest: true,
    personal: {
      fullName: 'Maya Linwood',
      jobTitle: 'Senior Product Designer',
      email: 'maya.linwood@example.com',
      phone: '+1 (415) 890-4312',
      location: 'San Francisco, CA',
      website: 'mayalinwood.design',
      linkedin: 'linkedin.com/in/mayalinwood',
    },
    summary:
      'Product designer with 8+ years shaping B2B SaaS workflows, design systems, and collaborative editing interfaces. Led end-to-end redesigns that lifted enterprise trial-to-paid conversion by 28% and reduced onboarding drop-off across 1.4M monthly active users.',
    experience: [
      {
        id: 'exp-1',
        company: 'Linearity Cloud',
        role: 'Staff Product Designer',
        location: 'San Francisco, CA',
        startDate: 'Mar 2023',
        endDate: 'Present',
        current: true,
        highlights: [
          'Architected the core workflow canvas and multi-pane inspector used daily by 420k product teams.',
          'Unified 180+ React UI primitives into a multi-theme design system, cutting engineering handoff cycles by 35%.',
          'Partnered with Product and Research to launch guided workspace templates, increasing activation by 28%.',
        ],
      },
      {
        id: 'exp-2',
        company: 'HarborPay Systems',
        role: 'Senior UX Designer',
        location: 'New York, NY',
        startDate: 'Jun 2020',
        endDate: 'Feb 2023',
        current: false,
        highlights: [
          'Redesigned treasury reconciliation tables and payout approvals for $4.2B in annual transaction volume.',
          'Conducted 45+ contextual inquiry sessions with finance controllers to streamline multi-currency reporting.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-1',
        institution: 'Rhode Island School of Design',
        degree: 'B.F.A.',
        field: 'Industrial & Interaction Design',
        location: 'Providence, RI',
        startDate: '2014',
        endDate: '2018',
        gpa: '3.9 / 4.0',
      },
    ],
    skills: [
      { id: 'sk-1', name: 'Design Systems', category: 'Core', level: 'Expert' },
      { id: 'sk-2', name: 'Figma & Prototyping', category: 'Tools', level: 'Expert' },
      { id: 'sk-3', name: 'React & Tailwind CSS', category: 'Technical', level: 'Advanced' },
      { id: 'sk-4', name: 'User Research', category: 'Core', level: 'Expert' },
      { id: 'sk-5', name: 'Information Architecture', category: 'Core', level: 'Expert' },
      { id: 'sk-6', name: 'WCAG Accessibility', category: 'Technical', level: 'Advanced' },
    ],
    projects: [
      {
        id: 'proj-1',
        name: 'Aperture Design Tokens',
        role: 'Creator & Maintainer',
        link: 'github.com/mayalinwood/aperture',
        description:
          'Open-source Figma-to-CSS variable compiler supporting semantic contrast checks and automated WCAG AA validation.',
      },
    ],
    certifications: [
      {
        id: 'cert-1',
        name: 'IAAP Certified Professional in Accessibility Core Competencies',
        issuer: 'IAAP',
        date: '2024',
        credentialId: 'CPACC-88412',
      },
    ],
    languages: [
      { id: 'lang-1', name: 'English', proficiency: 'Native' },
      { id: 'lang-2', name: 'Mandarin', proficiency: 'Conversational' },
    ],
    references: [
      {
        id: 'ref-1',
        name: 'David Mercer',
        title: 'VP of Design',
        company: 'Linearity Cloud',
        email: 'd.mercer@linearity.example',
        phone: '+1 (415) 555-0194',
      },
    ],
  },
  {
    id: 'res-staff-eng',
    title: 'Staff Frontend Engineer — ATS',
    updatedAt: 'Yesterday',
    templateId: 'ats',
    accentColor: '#0F172A',
    fontId: 'dm',
    sectionOrder: [
      'experience',
      'skills',
      'projects',
      'education',
      'certifications',
      'languages',
      'references',
    ],
    referencesOnRequest: true,
    personal: {
      fullName: 'Maya Linwood',
      jobTitle: 'Design Technologist & Frontend Lead',
      email: 'maya.linwood@example.com',
      phone: '+1 (415) 890-4312',
      location: 'San Francisco, CA',
      website: 'mayalinwood.design',
      linkedin: 'linkedin.com/in/mayalinwood',
    },
    summary:
      'Frontend architect bridging design systems and production TypeScript/React engineering. Proven track record shipping low-latency document editors, accessible component libraries, and sub-second web vitals at scale.',
    experience: [
      {
        id: 'exp-eng-1',
        company: 'Linearity Cloud',
        role: 'Design Systems Architect',
        location: 'San Francisco, CA',
        startDate: 'Mar 2023',
        endDate: 'Present',
        current: true,
        highlights: [
          'Built zero-runtime CSS token pipeline serving 14 micro-frontends with 100% Lighthouse accessibility.',
          'Reduced editor bundle payload by 42% through code-splitting and virtualized canvas rendering.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-eng-1',
        institution: 'Rhode Island School of Design',
        degree: 'B.F.A.',
        field: 'Interaction Design',
        location: 'Providence, RI',
        startDate: '2014',
        endDate: '2018',
        gpa: '3.9 / 4.0',
      },
    ],
    skills: [
      { id: 'ske-1', name: 'TypeScript & React 19', category: 'Frontend', level: 'Expert' },
      { id: 'ske-2', name: 'Design Systems', category: 'Architecture', level: 'Expert' },
      { id: 'ske-3', name: 'WebGL & Canvas', category: 'Graphics', level: 'Advanced' },
    ],
    projects: [],
    certifications: [],
    languages: [{ id: 'le-1', name: 'English', proficiency: 'Native' }],
    references: [],
  },
  {
    id: 'res-exec-vp',
    title: 'VP of Product Design — Executive',
    updatedAt: '4 days ago',
    templateId: 'executive',
    accentColor: '#1E293B',
    fontId: 'serif',
    sectionOrder: [
      'experience',
      'education',
      'skills',
      'certifications',
      'projects',
      'languages',
      'references',
    ],
    referencesOnRequest: true,
    personal: {
      fullName: 'Maya Linwood',
      jobTitle: 'VP of Product Design',
      email: 'maya.linwood@example.com',
      phone: '+1 (415) 890-4312',
      location: 'San Francisco, CA',
      website: 'mayalinwood.design',
      linkedin: 'linkedin.com/in/mayalinwood',
    },
    summary:
      'Design executive scaling multidisciplinary product design, research, and brand teams from Series B through enterprise maturity. Focused on measurable retention, operational clarity, and design-led revenue expansion.',
    experience: [
      {
        id: 'exp-vp-1',
        company: 'Linearity Cloud',
        role: 'Head of Core Experience',
        location: 'San Francisco, CA',
        startDate: '2023',
        endDate: 'Present',
        current: true,
        highlights: [
          'Directed a 24-person organization spanning Product Design, UX Writing, and Design Engineering.',
          'Delivered enterprise platform overhaul that supported $18M net-new ARR expansion in FY25.',
        ],
      },
    ],
    education: [
      {
        id: 'edu-vp-1',
        institution: 'Rhode Island School of Design',
        degree: 'B.F.A.',
        field: 'Industrial & Interaction Design',
        location: 'Providence, RI',
        startDate: '2014',
        endDate: '2018',
        gpa: '3.9 / 4.0',
      },
    ],
    skills: [
      { id: 'skv-1', name: 'Org Scaling', category: 'Leadership', level: 'Expert' },
      { id: 'skv-2', name: 'Product Strategy', category: 'Strategy', level: 'Expert' },
      { id: 'skv-3', name: 'Executive Storytelling', category: 'Leadership', level: 'Expert' },
    ],
    projects: [],
    certifications: [],
    languages: [{ id: 'lv-1', name: 'English', proficiency: 'Native' }],
    references: [],
  },
];

export const INITIAL_COVER_LETTERS = [
  {
    id: 'cl-1',
    title: 'Staff Designer Application — Figma',
    company: 'Figma',
    role: 'Staff Product Designer, Design Systems',
    recipientName: 'Hiring Committee',
    updatedAt: 'Today',
    body: `Dear Hiring Committee,

I am writing to express my strong interest in the Staff Product Designer role on the Design Systems team. Over the past eight years at Linearity Cloud and HarborPay Systems, I have focused on turning complex multi-pane workflows into clear, high-trust software interfaces.

At Linearity Cloud, I architected our unified 180-component design system and multi-theme token pipeline, cutting engineering handoff cycles by 35% while lifting trial-to-paid activation by 28%. I would welcome the opportunity to bring this systems-level rigor and craft to your team.

Sincerely,
Maya Linwood`,
  },
  {
    id: 'cl-2',
    title: 'Principal UX Lead — Stripe',
    company: 'Stripe',
    role: 'Principal Product Designer, Treasury',
    recipientName: 'Elena Vance',
    updatedAt: '3 days ago',
    body: `Dear Elena,

Having spent three years designing high-volume treasury reconciliation and multi-currency payout tooling at HarborPay Systems, Stripe's commitment to precision financial infrastructure resonates deeply with my work.

I would love to share how our research-led overhaul of automated reconciliation workflows improved controller productivity and reduced support escalations across enterprise accounts.

Best regards,
Maya Linwood`,
  },
];

export const PRICING_TIERS = [
  {
    id: 'free',
    name: 'Starter',
    audience: 'For active job seekers',
    monthlyPrice: 0,
    annualPrice: 0,
    description: 'Everything required to craft and export your first ATS-ready resume.',
    cta: 'Start Free',
    featured: false,
    limits: [
      '1 active resume document',
      '2 core templates (Standard ATS & Zurich Minimal)',
      'Real-time A4 preview & section reordering',
      'Print-ready PDF export',
    ],
  },
  {
    id: 'pro',
    name: 'Pro',
    audience: 'For targeted career moves',
    monthlyPrice: 12,
    annualPrice: 9,
    description: 'Unlimited tailored resumes, full template library, and matched cover letters.',
    cta: 'Choose Pro',
    featured: true,
    limits: [
      'Unlimited resumes & duplicate versions',
      'All 5 studio templates + custom accent colors',
      '4 curated typography pairings',
      'Matched Cover Letter Builder & export',
    ],
  },
  {
    id: 'premium',
    name: 'Career Suite',
    audience: 'For executives & consultants',
    monthlyPrice: 24,
    annualPrice: 19,
    description: 'Complete executive document suite with multi-role portfolio tailoring.',
    cta: 'Choose Career Suite',
    featured: false,
    limits: [
      'Everything in Pro plus Executive templates',
      'Multi-language & international CV formatting',
      'Custom typographic scale & margin controls',
      'Priority template updates & version history',
    ],
  },
];

export const TESTIMONIALS = [
  {
    id: 't1',
    name: 'Claire Bennett',
    role: 'Director of Engineering',
    company: 'Northstar Payments',
    avatar: AVATAR_ASSETS.testimonial1,
    metric: '4 final-round interviews in 3 weeks',
    quote:
      'Switching to the Sterling Executive layout made fifteen years of leadership impact legible on two clean pages. Recruiters repeatedly mentioned how crisp and scannable the hierarchy felt.',
  },
  {
    id: 't2',
    name: 'Kenji Takahashi',
    role: 'Senior Product Designer',
    company: 'Latticework Studio',
    avatar: AVATAR_ASSETS.testimonial2,
    metric: '28% higher recruiter response rate',
    quote:
      'Most builders cram weird icons and cramped columns onto the page. Vellum respects Swiss typographic spacing and lets me tailor a role-specific version in five minutes.',
  },
  {
    id: 't3',
    name: 'Marcus Vance',
    role: 'VP of Corporate Finance',
    company: 'Alderwood Capital',
    avatar: AVATAR_ASSETS.testimonial3,
    metric: 'Passed 100% of enterprise ATS checks',
    quote:
      'The live A4 preview combined with instant font and accent switching saved hours before board interviews. Exporting clean PDFs without layout drift just works.',
  },
];
