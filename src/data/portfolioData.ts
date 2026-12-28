export type ModalId =
  | 'product-space'
  | 'evallo'
  | 'interviewbuddy'
  | 'pure-india'
  | 'fancode'
  | 'blissclub'
  | 'numero-uno'
  | 'museumx';

export interface WorkflowNode {
  id: string;
  label: string;
  sublabel?: string;
  kind: 'trigger' | 'ai' | 'data' | 'logic';
}

export interface WorkflowDefinition {
  title: string;
  subtitle: string;
  nodes: WorkflowNode[];
}

export interface CaseFact {
  label: string;
  text: string;
}

export interface CaseTab {
  id: string;
  label: string;
  eyebrow: string;
  headline: string;
  lead: string;
  facts: CaseFact[];
  workflow?: WorkflowDefinition;
  steps?: string[];
  interactive?: 'evallo-lab' | 'pure-stakeholders';
}

export interface CaseStudyModalData {
  id: ModalId;
  kicker: string;
  title: string;
  accent: string;
  submissionUrl?: string;
  submissionLabel?: string;
  offerLetterPath?: string;
  offerPreviewPath?: string;
  tabs: CaseTab[];
}

export interface HighlightLogo {
  src: string;
  alt: string;
  tall?: boolean;
}

export interface HighlightItem {
  id: string;
  tabLabel: string;
  kicker: string;
  headline: string;
  description: string;
  ctaLabel: string;
  modalId: ModalId;
  accent: string;
  visualTitle: string;
  visualSubtitle: string;
  visualLogos: HighlightLogo[];
  visualMetrics: { label: string; value: string }[];
  visualTags: string[];
}

export interface ExperienceEntry {
  id: ModalId;
  tabLabel: string;
  company: string;
  logoSrc: string;
  logoAlt: string;
  metaLine: string;
  summary: string;
  bullets: string[];
  actionLabel: string;
  accent: string;
}

export interface CardTileItem {
  id: ModalId;
  accent: string;
  kicker: string;
  title: string;
  meta?: string;
  submeta?: string;
  summary: string;
  footerLabel: string;
  coverKind:
    | 'product-space'
    | 'evallo'
    | 'interviewbuddy'
    | 'pure-india'
    | 'pure-india-project'
    | 'bits-fancode'
    | 'blissclub-iimb';
  submissionUrl?: string;
}

export interface PygxStakeholder {
  id: string;
  label: string;
  role: string;
  description: string;
  connections: { target: string; flowLabel: string }[];
}

export const PORTFOLIO_DATA = {
  brand: {
    name: 'Prakhar Pandey',
    headline: 'Aspiring Product Manager | Building & Shipping AI-Enabled Digital Products',
    heroTitleTop: 'Prakhar',
    heroTitleAccent: 'Pandey',
    positioning:
      'A product-minded individual focused on understanding users, solving business problems, and using data, workflows, and AI to improve digital product experiences.',
    location: 'IIT (ISM) Dhanbad · Bangalore',
    email: 'prakharpandey510@gmail.com',
    phone: '7617010305',
    phoneHref: '+917617010305',
    linkedin: 'https://www.linkedin.com/in/prakhar-pandey-b74013377',
    linkedinLabel: 'linkedin.com/in/prakhar-pandey',
  },

  heroFloats: [
    {
      id: 'evallo' as ModalId,
      position: 'left' as const,
      logoSrc: '/logos/evallo-icon.png',
      logoAlt: 'Evallo.ai logo',
      kicker: 'Product Strategy · Analytics & UX',
      title: 'Evallo.ai',
      subtitle: 'Discovery, CRM funnel & GA4 to Figma payment redesign.',
    },
    {
      id: 'product-space' as ModalId,
      position: 'center' as const,
      logoSrc: '/logos/product-space-mark.webp',
      logoAlt: 'The Product Space logo',
      kicker: 'Bangalore · Dec 2026 to Present',
      title: 'The Product Space',
      subtitle: 'Agile sprints, workflow ops & CRM KPI dashboards.',
    },
    {
      id: 'fancode' as ModalId,
      position: 'right' as const,
      logoSrc: '/logos/bits-goa.svg',
      logoAlt: 'BITS Pilani Goa Campus crest',
      kicker: 'BITS Goa · Case Finalist',
      title: 'BGCC × FanCode',
      subtitle: '4-tier pass ladder, CAC math & 5-stage retention loop.',
    },
  ],

  highlights: [
    {
      id: 'hl-product-space',
      tabLabel: 'Product & Growth',
      kicker: 'The Product Space · Dec 2026 to Present',
      headline: 'Turning messy operations into measurable product velocity',
      description:
        'Driving agile execution across product and growth initiatives in Bangalore, streamlining team handoffs, shipping KPI monitoring prototypes across TPS & Gradient, and redesigning acquisition surfaces.',
      ctaLabel: 'Open The Product Space',
      modalId: 'product-space',
      accent: '#6d5dfc',
      visualTitle: 'TPS × Gradient Operating System',
      visualSubtitle: 'Agile sprints · CRM reporting · Growth prototypes',
      visualLogos: [
        { src: '/logos/product-space-mark.webp', alt: 'The Product Space' },
      ],
      visualMetrics: [
        { label: 'Brands', value: 'TPS + Gradient' },
        { label: 'CRM Views', value: '6 Modules' },
        { label: 'Attribution', value: '4 Models' },
      ],
      visualTags: ['Sprint Planning', 'Workflow Mapping', 'KPI Dashboards'],
    },
    {
      id: 'hl-evallo',
      tabLabel: 'Analytics & UX',
      kicker: 'Evallo Digital Products · Aug to Oct 2026',
      headline: 'From user discovery and SQL logs to focused UX prototypes',
      description:
        'Paired outbound customer discovery and CRM lead-qualification workflows with GA4 funnel analysis, SQL exit-cluster queries, and Figma payment-page redesign concepts.',
      ctaLabel: 'Open Evallo Case',
      modalId: 'evallo',
      accent: '#2e7cf6',
      visualTitle: 'GA4 → SQL → Figma Loop',
      visualSubtitle: 'Discovery · Funnel diagnostics · Payment UX',
      visualLogos: [
        { src: '/logos/evallo-logo.png', alt: 'Evallo.ai' },
      ],
      visualMetrics: [
        { label: 'Discovery', value: 'Email & LinkedIn' },
        { label: 'Conversion', value: '6% → 15%' },
        { label: 'UX Fix', value: 'Payment Flow' },
      ],
      visualTags: ['CRM Funnel', 'SQL Cohort Lab', 'Figma Flow'],
    },
    {
      id: 'hl-cases',
      tabLabel: 'Case Competitions',
      kicker: 'National Case Arenas · IIM-B & BITS Goa',
      headline: 'Structured strategy validated against thousands of teams',
      description:
        'Built unit-economics-backed monetization strategies for FanCode, embedded SME lending partnerships for Numero Uno at IIM Bangalore, and user-researched museum growth roadmaps.',
      ctaLabel: 'Open FanCode Case',
      modalId: 'fancode',
      accent: '#e86362',
      visualTitle: 'National Podium & Finals',
      visualSubtitle: 'Pricing · Embedded Credit · Museum Strategy',
      visualLogos: [
        { src: '/logos/iimb.png', alt: 'IIM Bangalore' },
        { src: '/logos/bits-goa.svg', alt: 'BITS Pilani Goa Campus' },
        { src: '/logos/fancode.png', alt: 'FanCode' },
      ],
      visualMetrics: [
        { label: 'Numero Uno', value: 'Top 5 · IIM-B' },
        { label: 'SMART TANK', value: '3rd / 700+' },
        { label: 'MuseumX', value: '4th · IIM-B' },
      ],
      visualTags: ['Dynamic Pricing', 'CAC Economics', 'RICE Roadmap'],
    },
    {
      id: 'hl-pure',
      tabLabel: 'Consulting',
      kicker: '180 Degrees Consulting · PURE India PYGX',
      headline: 'Aligning a six-stakeholder NGO exchange ecosystem',
      description:
        'Mapped students, schools, families, mentors, internal operations, and corporate sponsors to resolve fragmented handoffs and establish a repeatable programme-management blueprint.',
      ctaLabel: 'Open PURE India Case',
      modalId: 'pure-india',
      accent: '#0d9488',
      visualTitle: 'PYGX Ecosystem Architecture',
      visualSubtitle: '6 stakeholder lifecycles unified in one blueprint',
      visualLogos: [
        { src: '/logos/pureindia-header.webp', alt: 'PURE India Trust', tall: true },
      ],
      visualMetrics: [
        { label: 'Stakeholders', value: '6 Groups' },
        { label: 'Diagnosis', value: 'Issue Trees' },
        { label: 'Output', value: 'Ops Blueprint' },
      ],
      visualTags: ['Stakeholder Map', 'Issue-Tree Logic', 'NGO Strategy'],
    },
  ] as HighlightItem[],

  experienceEntries: [
    {
      id: 'product-space',
      tabLabel: 'The Product Space',
      company: 'The Product Space',
      logoSrc: '/logos/product-space-mark.webp',
      logoAlt: 'The Product Space logo',
      metaLine: 'Product & Growth Manager Intern  |  December 2026 – Present  |  On-site, Bangalore',
      summary:
        'Leading agile execution, internal workflow optimization, and KPI visibility across product and growth initiatives.',
      bullets: [
        'Drove agile execution across product and growth initiatives through sprint planning, backlog prioritization, and stand-ups.',
        'Mapped and optimized internal workflows to remove bottlenecks and streamline task handoffs across the team.',
        'Built KPI dashboards to track product and growth metrics and support data-driven decisions, including a 6-module Sales Performance & CRM Monitoring Dashboard prototype across TPS and Gradient.',
        'Explored acquisition and conversion redesigns across Free Courses, Homepage Hero, and Gradient Data Analytics & AI surfaces.',
      ],
      actionLabel: 'View workflows & prototypes',
      accent: '#6d5dfc',
    },
    {
      id: 'evallo',
      tabLabel: 'Evallo.ai',
      company: 'Evallo.ai',
      logoSrc: '/logos/evallo-logo.png',
      logoAlt: 'Evallo.ai logo',
      metaLine: 'Product Strategy Intern  |  August 2026 – October 2026  |  Remote',
      summary:
        'Paired outbound customer discovery and standardized CRM sales-funnel systems with GA4, SQL, and Figma payment-page optimization.',
      bullets: [
        'Ran customer discovery via email and LinkedIn outreach to uncover pain points and sharpen product positioning.',
        'Designed a sales-funnel system involving CRM workflows, templates, and follow-ups to standardize lead qualification.',
        'Led product demos and tracked prospects from first touch to close to refine the pitch.',
        'Executed a GA4 behavioural analysis and SQL exit-cluster audit to diagnose payment-page drop-offs, leading a Figma redesign that documented conversion growth from 6% to 15% in one month.',
      ],
      actionLabel: 'Open GA4, SQL & Figma lab',
      accent: '#2e7cf6',
    },
    {
      id: 'interviewbuddy',
      tabLabel: 'InterviewBuddy',
      company: 'InterviewBuddy',
      logoSrc: '/logos/interviewbuddy-light.svg',
      logoAlt: 'InterviewBuddy logo',
      metaLine: 'AI Product Management (AIPM) Intern  |  January 2027 – Present',
      summary:
        'Driving AI-powered workflow automation, candidate experience improvements, and product coordination across interview-related workflows.',
      bullets: [
        'Designed and improved AI-powered automation workflows across candidate segmentation, personalised outreach, and operational follow-ups.',
        'Applied product thinking to AI-enabled features and interview-related workflows to improve candidate experience and operational efficiency.',
        'Audited existing product flows to identify candidate pain points, improve pricing clarity and service transparency, and translate requirements into wireframes.',
        'Coordinated between product requirements, automation workflows, and engineering execution.',
      ],
      actionLabel: 'View workflows & AI breakdown',
      accent: '#6834ff',
    },
    {
      id: 'pure-india',
      tabLabel: 'PURE India / PYGX',
      company: 'PURE India / PYGX',
      logoSrc: '/logos/pureindia-header.webp',
      logoAlt: 'PURE India Trust logo',
      metaLine: 'Consultant, 180 Degrees Consulting',
      summary:
        'Structured stakeholder mapping, issue-tree diagnosis, and programme strategy for the PURE Youth Global Exchange (PYGX) ecosystem.',
      bullets: [
        'Conducted research and discovery across the end-to-end PYGX programme structure to catalog participant and partner touchpoints.',
        'Mapped all six stakeholder groups (Students, Schools, Families, Mentors, Organisation, and Corporate stakeholders) and their bidirectional operational flows.',
        'Identified communication and coordination bottlenecks via structured issue-tree development.',
        'Delivered a repeatable programme management framework and strategic rollout blueprint (with quantitative impact metrics intentionally omitted until confirmed).',
      ],
      actionLabel: 'Explore 6-stakeholder map',
      accent: '#0d9488',
    },
  ] as ExperienceEntry[],

  experienceCards: [
    {
      id: 'product-space',
      accent: '#6d5dfc',
      kicker: 'Current Role · Internship',
      title: 'The Product Space',
      meta: 'Product & Growth Manager Intern',
      submeta: 'December 2026 – Present · On-site, Bangalore',
      summary:
        'Drove agile sprint execution, removed cross-team workflow bottlenecks, and built CRM & growth KPI dashboards across TPS and Gradient.',
      footerLabel: '2 pieces of work',
      coverKind: 'product-space',
    },
    {
      id: 'evallo',
      accent: '#2e7cf6',
      kicker: 'Aug 2026 to Oct 2026 · Remote',
      title: 'Evallo.ai',
      meta: 'Product Strategy Intern',
      summary:
        'Ran customer discovery, built CRM sales-funnel workflows, led demos, and paired GA4 + SQL diagnostics with a Figma payment redesign (6% to 15%).',
      footerLabel: 'Open workflow & lab',
      coverKind: 'evallo',
    },
    {
      id: 'interviewbuddy',
      accent: '#6834ff',
      kicker: 'January 2027 – Present · Internship',
      title: 'InterviewBuddy',
      meta: 'AI Product Management (AIPM) Intern',
      summary:
        'Designing AI-powered automation workflows, improving candidate interview workflows, and coordinating product requirements and execution.',
      footerLabel: 'Open workflow breakdown',
      coverKind: 'interviewbuddy',
    },
    {
      id: 'pure-india',
      accent: '#0d9488',
      kicker: '180 Degrees Consulting · NGO Advisory',
      title: 'PURE India (PYGX)',
      meta: 'Consultant',
      summary:
        'Structured stakeholder mapping, issue-tree root-cause diagnosis, and programme strategy for the PURE Youth Global Exchange ecosystem.',
      footerLabel: 'Open stakeholder map',
      coverKind: 'pure-india',
    },
  ] as CardTileItem[],

  projectCards: [
    {
      id: 'fancode',
      accent: '#e86362',
      kicker: 'Finalist · BITS Goa',
      title: 'BGCC × FanCode',
      meta: 'Monetization & Retention Strategy',
      summary:
        '4 audience personas, 4-tier dynamic pass ladder vs. JioHotstar & SonyLIV, net-of-GST CAC economics, and a 5-stage retention loop.',
      footerLabel: 'Open case',
      coverKind: 'bits-fancode',
      submissionUrl:
        'https://drive.google.com/drive/folders/1WSjyozdo5LWwJXIEJGnGdDsPqOcN_oC5?usp=share_link',
    },
    {
      id: 'blissclub',
      accent: '#1d1d1f',
      kicker: 'Case Competition · IIM Bangalore',
      title: 'IIM Bangalore',
      meta: 'Strategy Case Competition',
      summary:
        'Case competition entry developed at IIM Bangalore, examining consumer positioning and structured growth levers.',
      footerLabel: 'Open overview',
      coverKind: 'blissclub-iimb',
    },
    {
      id: 'pure-india',
      accent: '#0d9488',
      kicker: '180DC · NGO Strategy',
      title: 'PURE India Consulting',
      meta: 'PYGX Programme Blueprint',
      summary:
        'Problem framing, research, 6-stakeholder ecosystem mapping, issue-tree diagnosis, and repeatable rollout recommendations.',
      footerLabel: 'Open case',
      coverKind: 'pure-india-project',
    },
  ] as CardTileItem[],

  achievements: [
    {
      id: 'ach-numero-uno',
      badge: 'Top 5 (Individual)',
      institution: 'IIM Bangalore',
      title: 'Numero Uno Case Competition',
      detail:
        'Placed Top 5 nationally as an individual finalist representing IIT (ISM) Dhanbad, designing an embedded SME lending strategy across digital platforms.',
      accent: '#c59b27',
      submissionUrl:
        'https://drive.google.com/file/d/1lsOM6bCupZiVchbbWaEhJS3CqbOuZbuP/view?usp=share_link',
      modalId: 'numero-uno' as ModalId,
    },
    {
      id: 'ach-smart-tank',
      badge: '3rd Position',
      institution: '700+ Participating Teams',
      title: 'SMART TANK 2026',
      detail:
        '3rd Position, SMART TANK 2026, among 700+ participating teams. Nationwide Product Management competition benchmarking product framing, user insight, and execution.',
      accent: '#6d5dfc',
    },
    {
      id: 'ach-museumx',
      badge: '4th Position',
      institution: 'IIM Bangalore · Team StratEdge',
      title: 'MuseumX Case Competition',
      detail:
        'Surveyed 120+ respondents and 5 domain experts to diagnose youth engagement and revenue gaps, delivering a 4-pillar RICE-prioritized strategy benchmarked against 4 global museums.',
      accent: '#e86362',
      submissionUrl:
        'https://drive.google.com/file/d/1HX4AQNCRmEHxkuyofSYf0zc5VuClR_6e/view?usp=share_link',
      modalId: 'museumx' as ModalId,
    },
  ],

  additionalFinals: [
    'BGCC × FanCode Finalist, BITS Goa (Top 10 / 7,000+ teams)',
    '3rd Position, FLAME University, Pune',
    'National Finalist, IIM Indore',
  ],

  numbers: [
    {
      target: 700,
      suffix: '+',
      label: 'Participating teams in SMART TANK 2026 national PM finals',
    },
    {
      prefix: 'Top ',
      target: 5,
      label: 'Individual national finish at IIM Bangalore Numero Uno',
    },
    {
      target: 4,
      suffix: 'th',
      label: 'Position at IIM Bangalore MuseumX Case Competition (Team StratEdge)',
    },
    {
      target: 120,
      suffix: '+',
      label: 'User & visitor survey responses synthesized for MuseumX strategy',
    },
    {
      target: 6,
      label: 'Stakeholder groups unified in the PURE India PYGX blueprint',
    },
  ],

  education: {
    milestones: [
      {
        id: 'edu-iit',
        stage: 'Milestone 01 · Undergraduate',
        institution: 'Indian Institute of Technology (ISM) Dhanbad',
        degree: 'B.Tech. in Mining Engineering',
        cgpa: '8.50/10',
        graduation: 'Expected Graduation: May 2029',
      },
      {
        id: 'edu-iim',
        stage: 'Milestone 02 · Postgraduate',
        institution: 'Indian Institute of Management Mumbai',
        degree: 'MBA in Logistics & Supply Chain Management',
        graduation: 'Expected Graduation: May 2030',
      },
    ],
    engagements: [
      { role: 'Senior Associate', org: 'Product Management Club, IIT (ISM)' },
      { role: 'Consultant', org: '180 Degrees Consulting (180DC)' },
      { role: 'Event Organizer', org: 'Srijan Fest, IIT (ISM) Dhanbad' },
      { role: 'Event Organizer', org: 'KHANAN Techno-Mining Fest' },
      { role: 'Member', org: 'MIC DROP Debating & Speaking Society' },
    ],
  },

  toolkitGroups: [
    {
      group: 'Product & Strategy',
      items: [
        'Product Strategy',
        'PRD Writing',
        'RICE Prioritization',
        'Agile & Sprint Planning',
        'Issue-Tree Structuring',
        'CRM Funnel Design',
      ],
    },
    {
      group: 'Analytics & Data',
      items: [
        'Google Analytics 4 (GA4)',
        'SQL (Joins, CTEs, Window Functions)',
        'Funnel & Cohort Analysis',
        'Python (Pandas, NumPy, Scikit-learn)',
        'KPI Dashboarding',
      ],
    },
    {
      group: 'Design & AI Workflows',
      items: [
        'Figma Wireframing',
        'User Flow Prototyping',
        'Prompt Engineering',
        'AI Workflow Automation',
        'Excel & Financial Modelling',
      ],
    },
  ],

  pygxStakeholders: [
    {
      id: 'students',
      label: 'Students',
      role: 'Career awareness & milestones',
      description:
        'Core exchange participants navigating onboarding readiness, mentorship guidance, and milestone transitions.',
      connections: [
        { target: 'Schools', flowLabel: 'Academic coordination' },
        { target: 'Families', flowLabel: 'Home support' },
        { target: 'Mentors', flowLabel: 'Guidance' },
        { target: 'Organisation', flowLabel: 'Onboarding' },
      ],
    },
    {
      id: 'schools',
      label: 'Schools',
      role: 'Access & coordination',
      description:
        'Institutional partners aligning student selection, academic calendars, and recurring programme delivery.',
      connections: [
        { target: 'Students', flowLabel: 'Selection & calendars' },
        { target: 'Families', flowLabel: 'Guardian updates' },
        { target: 'Organisation', flowLabel: 'Programme delivery' },
      ],
    },
    {
      id: 'families',
      label: 'Families',
      role: 'Trust & decision support',
      description:
        'Home and host support networks aligned through clear expectations, briefings, and safety checkpoints.',
      connections: [
        { target: 'Students', flowLabel: 'Readiness & care' },
        { target: 'Schools', flowLabel: 'Briefing alignment' },
        { target: 'Organisation', flowLabel: 'Milestone clarity' },
      ],
    },
    {
      id: 'mentors',
      label: 'Mentors',
      role: 'Industry exposure & guidance',
      description:
        'Advisors providing practical insights and structured checkpoints across the exchange cycle.',
      connections: [
        { target: 'Students', flowLabel: 'Mentorship' },
        { target: 'Organisation', flowLabel: 'Feedback loop' },
        { target: 'Corporate stakeholders', flowLabel: 'Advisory alignment' },
      ],
    },
    {
      id: 'organisation',
      label: 'Organisation',
      role: 'Coordination & execution',
      description:
        'PURE India core team establishing a repeatable operational framework uniting every stakeholder group.',
      connections: [
        { target: 'Students', flowLabel: 'Core operations' },
        { target: 'Schools', flowLabel: 'Partner framework' },
        { target: 'Families', flowLabel: 'Support checkpoints' },
        { target: 'Mentors', flowLabel: 'Guidance structure' },
        { target: 'Corporate stakeholders', flowLabel: 'Reporting' },
      ],
    },
    {
      id: 'corporate',
      label: 'Corporate stakeholders',
      role: 'CSR support & governance',
      description:
        'External partners supporting continuity through structured governance, reporting, and advisory visibility.',
      connections: [
        { target: 'Organisation', flowLabel: 'Governance & reporting' },
        { target: 'Mentors', flowLabel: 'Advisory visibility' },
        { target: 'Schools', flowLabel: 'Outreach' },
      ],
    },
  ] as PygxStakeholder[],

  modals: {
    'product-space': {
      id: 'product-space',
      kicker: 'Experience · Dec 2026 to Present · On-site, Bangalore',
      title: 'The Product Space',
      accent: '#6d5dfc',
      offerLetterPath: '/documents/product-space-offer-letter.pdf',
      offerPreviewPath: '/documents/product-space-offer-letter.png',
      tabs: [
        {
          id: 'overview',
          label: 'Execution & Workflows',
          eyebrow: 'Product & Growth Manager Intern',
          headline: 'Agile product execution, workflow clarity, and KPI visibility',
          lead: 'Operating at the intersection of product, growth, and internal operations in Bangalore: keeping sprints focused, eliminating cross-functional friction, and turning scattered activity into measurable dashboards.',
          facts: [
            {
              label: 'Agile Execution',
              text: 'Ran sprint planning, backlog prioritization, and daily stand-ups across product and growth initiatives.',
            },
            {
              label: 'Workflow Optimization',
              text: 'Mapped internal team processes to uncover bottlenecks and standardize cross-team task handoffs.',
            },
            {
              label: 'KPI Dashboards',
              text: 'Built metric frameworks and monitoring dashboards to track funnel velocity and support data-backed decisions.',
            },
            {
              label: 'Growth Surfaces',
              text: 'Prototyped acquisition and conversion improvements across Free Courses, Hero, and Gradient program flows.',
            },
          ],
          workflow: {
            title: 'Internal Execution & KPI Operating Loop',
            subtitle: '5 stages: from backlog intake to decision reviews',
            nodes: [
              { id: 'ps1', label: 'Backlog Intake', sublabel: 'Product & growth asks', kind: 'trigger' },
              { id: 'ps2', label: 'Prioritization', sublabel: 'Sprint planning', kind: 'logic' },
              { id: 'ps3', label: 'Workflow Handoffs', sublabel: 'Bottlenecks removed', kind: 'ai' },
              { id: 'ps4', label: 'KPI Telemetry', sublabel: 'Funnel & ops signals', kind: 'data' },
              { id: 'ps5', label: 'Weekly Review', sublabel: 'Data-driven decisions', kind: 'logic' },
            ],
          },
          steps: [
            'Structured sprint cadences, aligning product, design, and growth owners around clear weekly deliverables and priority tiers.',
            'Audited internal handoffs from lead capture and content launch to engineering execution, removing redundant approval loops.',
            'Translated core product and sales metrics into single-glance KPI views so leadership could spot pipeline slippage early.',
          ],
        },
        {
          id: 'crm-dashboard',
          label: 'CRM & Growth Prototypes',
          eyebrow: 'Shipped Internal Prototypes · TPS & Gradient',
          headline: 'Sales Performance CRM Dashboard & Acquisition Surface Redesigns',
          lead: 'Built interactive React and TypeScript prototypes to solve concrete operational and acquisition gaps across Product Space (TPS) and its Gradient data-analytics vertical.',
          facts: [
            {
              label: 'CRM Monitoring Prototype',
              text: '6-module dashboard covering Sales Overview, Agent Performance (13 metrics), Lead Pipeline, Follow-up Queues, Cohorts, and Audit Log.',
            },
            {
              label: 'Attribution Engine',
              text: 'Modelled 4 configurable enrollment attribution rules (Latest Owner, First Owner, Primary Effort, Recorder) to make counselor credit transparent.',
            },
            {
              label: 'Free Courses Learning Hub',
              text: 'Explored category-filtered certification discovery and fellowship conversion funnels for PM and AI learners.',
            },
            {
              label: 'Hero & Gradient Redesigns',
              text: 'Rebuilt landing-page hierarchy and curriculum clarity for flagship TPS and Gradient Data Analytics & AI programs.',
            },
          ],
          steps: [
            'Separated 6 distinct follow-up hygiene queues (Due Today, Upcoming, Overdue, Completed, Undated Scheduled, Untouched Leads) so reps never miss high-intent prospects.',
            'Added CRM hygiene anomaly filters and an Actor != Current Owner audit trail to diagnose lead reassignment drops.',
            'Unified TPS and Gradient acquisition flows around clear outcome framing, certification value, and low-friction callback CTAs.',
          ],
        },
      ],
    },

    evallo: {
      id: 'evallo',
      kicker: 'Experience · Aug 2026 to Oct 2026 · Remote',
      title: 'Evallo.ai (Evallo Digital Products)',
      accent: '#2e7cf6',
      offerLetterPath: '/documents/evallo-offer-letter.pdf',
      tabs: [
        {
          id: 'strategy',
          label: 'Discovery & Sales Funnel',
          eyebrow: 'Product Strategy Intern',
          headline: 'Customer discovery, CRM sales-funnel workflows, and live pitch iteration',
          lead: 'Combined outbound user discovery with structured sales-funnel operations and product analytics to align positioning with real buyer pain points.',
          facts: [
            {
              label: 'Customer Discovery',
              text: 'Ran customer discovery via email and LinkedIn outreach to uncover pain points and sharpen product positioning.',
            },
            {
              label: 'Sales-Funnel System',
              text: 'Designed a sales-funnel system involving CRM workflows, templates, and follow-ups to standardize lead qualification.',
            },
            {
              label: 'Product Demos',
              text: 'Led product demos and tracked prospects from first touch to close to refine the pitch.',
            },
            {
              label: 'Payment Funnel Impact',
              text: 'Combined GA4, SQL analysis, and Figma payment-page redesign, documenting conversion growth from 6% to 15% in one month.',
            },
          ],
          workflow: {
            title: 'Discovery-to-Payment Redesign Pipeline',
            subtitle: 'Connecting outbound insights with GA4, SQL, and Figma optimization',
            nodes: [
              { id: 'ev1', label: 'Outreach Discovery', sublabel: 'Email & LinkedIn', kind: 'trigger' },
              { id: 'ev2', label: 'CRM Qualification', sublabel: 'Workflows & demos', kind: 'logic' },
              { id: 'ev3', label: 'GA4 Funnel Audit', sublabel: 'Payment drop-offs', kind: 'ai' },
              { id: 'ev4', label: 'SQL Cohort Logs', sublabel: 'Exit isolation', kind: 'data' },
              { id: 'ev5', label: 'Figma Redesign', sublabel: '6% to 15% conversion', kind: 'logic' },
            ],
          },
          steps: [
            'Segmented prospects during outreach and captured recurring objections in a structured CRM tracker to tighten demo narratives.',
            'Standardized follow-up sequences and qualification criteria so warm leads moved reliably from discovery call to product trial.',
            'Used GA4 engagement and funnel reports alongside SQL cohort queries to isolate payment-page hesitation and guide the Figma redesign.',
          ],
        },
        {
          id: 'lab',
          label: 'GA4 → SQL → Figma Workflow',
          eyebrow: 'Payment Funnel Case Breakdown',
          headline: 'Diagnosing payment-page drop-offs from 6% to 15% conversion in one month',
          lead: 'A complete walkthrough of how Google Analytics 4 behavioural analysis, SQL extraction, UX problem diagnosis, and Figma payment-page redesign lifted documented conversion from 6% to 15% in one month.',
          facts: [
            {
              label: 'GA4 Behavioural Analysis',
              text: 'Analysed user acquisition channels, event interactions, and step-by-step journeys, spotting steep mid-flow contraction at checkout.',
            },
            {
              label: 'Payment-Page Drop-Offs',
              text: 'Isolated the payment page as the steepest funnel bottleneck where exploratory buyers hesitated and abandoned.',
            },
            {
              label: 'SQL Extraction & Analysis',
              text: 'Queried raw product event tables (SELECT, WHERE, GROUP BY) to validate exit clusters and quantify page-level friction.',
            },
            {
              label: 'Figma Redesign & Outcome',
              text: 'Streamlined visual hierarchy around a clear primary CTA and guided flow, driving a documented lift from 6% to 15% conversion in one month.',
            },
          ],
          interactive: 'evallo-lab',
        },
      ],
    },

    interviewbuddy: {
      id: 'interviewbuddy',
      kicker: 'Experience · January 2027 – Present',
      title: 'InterviewBuddy',
      accent: '#6834ff',
      offerLetterPath: '/documents/interviewbuddy-offer-letter.pdf',
      tabs: [
        {
          id: 'ecosystem',
          label: 'AI Workflows & Product',
          eyebrow: 'AI Product Management (AIPM) Intern',
          headline: 'AI-powered workflow automation and candidate interview workflows',
          lead: 'Focused on designing and improving AI-powered automation workflows, applying product thinking to AI-enabled features, and streamlining candidate and interview-related product experiences.',
          facts: [
            {
              label: 'AI Workflow Automation',
              text: 'Organised candidate data, identified operational gaps, and designed AI-powered automation workflows for segmentation and follow-ups.',
            },
            {
              label: 'AI-Enabled Product Thinking',
              text: 'Applied product thinking to AI-enabled features aimed at improving operational efficiency and candidate touchpoints.',
            },
            {
              label: 'Candidate & Interview UX',
              text: 'Analysed interview-related product workflows to reduce friction, improve pricing clarity, and build wireframes and prototypes.',
            },
            {
              label: 'Product & Execution Sync',
              text: 'Coordinated between product requirements, automation workflows, and engineering execution.',
            },
          ],
          workflow: {
            title: 'AI Workflow Automation & Product Loop',
            subtitle: 'Candidate Data, Automation Workflows, Candidate UX & Execution',
            nodes: [
              { id: 'ib1', label: 'Candidate Data', sublabel: 'Structured & segmented', kind: 'trigger' },
              { id: 'ib2', label: 'AI Automation', sublabel: 'Workflow design', kind: 'ai' },
              { id: 'ib3', label: 'Interview Flows', sublabel: 'Candidate experience', kind: 'logic' },
              { id: 'ib4', label: 'Product UX', sublabel: 'Clarity & wireframes', kind: 'data' },
              { id: 'ib5', label: 'Execution Sync', sublabel: 'Requirements to build', kind: 'logic' },
            ],
          },
          steps: [
            'Mapped operational bottlenecks and designed AI-powered workflow automation to improve efficiency across candidate communications and follow-ups.',
            'Analysed interview-related product flows to uncover candidate pain points, clarify service pricing, and propose wireframe improvements.',
            'Coordinated closely across product requirements, automation workflows, and execution.',
          ],
        },
      ],
    },

    'pure-india': {
      id: 'pure-india',
      kicker: '180 Degrees Consulting · NGO Advisory',
      title: 'PURE India: PYGX Consulting',
      accent: '#0d9488',
      tabs: [
        {
          id: 'framework',
          label: 'Strategy & Recommendations',
          eyebrow: 'PURE Youth Global Exchange (PYGX)',
          headline: 'Building a repeatable operational framework across six stakeholder groups',
          lead: 'Coordinating an international youth exchange across students, schools, families, mentors, internal operations, and corporate partners created fragmented touchpoints. We structured the problem and built a unified rollout blueprint.',
          facts: [
            {
              label: 'Operational Challenge',
              text: 'Fragmented communication and manual handoffs across 6 interdependent stakeholder groups slowed programme coordination.',
            },
            {
              label: 'Research & Issue Trees',
              text: 'Mapped the end-to-end PYGX lifecycle and broke bottlenecks down via structured issue-tree diagnosis.',
            },
            {
              label: 'Programme Strategy',
              text: 'Unified onboarding readiness, school calendar sync, family briefings, mentor checkpoints, and CSR governance.',
            },
            {
              label: 'Evidence Discipline',
              text: 'Delivered a complete coordination blueprint ready for rollout; quantitative impact figures are intentionally omitted until confirmed.',
            },
          ],
          workflow: {
            title: '6-Stakeholder Convergence Architecture',
            subtitle: 'From discovery and issue trees to unified programme rollout',
            nodes: [
              { id: 'py1', label: '01 · Discovery', sublabel: 'Programme audit', kind: 'trigger' },
              { id: 'py2', label: '02 · Issue Tree', sublabel: 'Bottleneck mapping', kind: 'logic' },
              { id: 'py3', label: '03 · 6-Group Map', sublabel: 'Touchpoint alignment', kind: 'ai' },
              { id: 'py4', label: '04 · Ops Playbook', sublabel: 'Milestone cadence', kind: 'data' },
              { id: 'py5', label: '05 · Rollout', sublabel: 'Repeatable governance', kind: 'logic' },
            ],
          },
          steps: [
            'Conducted discovery across the PYGX programme cycle to catalog every touchpoint between core staff and external participants.',
            'Structured root causes using issue-tree logic, separating acquisition and onboarding gaps from mid-exchange mentor and family communication delays.',
            'Defined clear ownership checkpoints and reporting cadences for schools, mentors, and corporate CSR partners.',
          ],
        },
        {
          id: 'stakeholders',
          label: 'Interactive Stakeholder Map',
          eyebrow: 'PYGX Ecosystem Explorer',
          headline: 'Inspect how each stakeholder connects to the exchange lifecycle',
          lead: 'Select any node in the ecosystem diagram or pills below to inspect its core role and bidirectional operational flows.',
          facts: [],
          interactive: 'pure-stakeholders',
        },
      ],
    },

    fancode: {
      id: 'fancode',
      kicker: 'Case Competition · Finalist, BITS Goa',
      title: 'BGCC × FanCode Case Competition',
      accent: '#e86362',
      submissionUrl:
        'https://drive.google.com/drive/folders/1WSjyozdo5LWwJXIEJGnGdDsPqOcN_oC5?usp=share_link',
      submissionLabel: 'View Submission',
      tabs: [
        {
          id: 'monetization',
          label: 'Personas & Pass Ladder',
          eyebrow: 'BITS Goa National Finalist',
          headline: 'Dynamic four-tier pass ladder built on net-of-GST unit economics',
          lead: 'Segmented FanCode’s sports audience into four behavioral personas and redesigned pass pricing, competitive positioning, and acquisition spend to turn single-match buyers into repeat subscribers.',
          facts: [
            {
              label: '4 Portfolio Personas',
              text: 'Segmented users across single-match impulse viewers, niche tournament followers, multi-sport regulars, and price-sensitive students.',
            },
            {
              label: '4-Tier Dynamic Ladder',
              text: 'Structured Match, Series, Monthly, and Annual passes with pricing flexed by tournament tier and match timing.',
            },
            {
              label: 'Competitive Benchmark',
              text: 'Positioned FanCode’s modular micro-pass flexibility directly against JioHotstar and SonyLIV’s broader bundle lock-ins.',
            },
            {
              label: 'CAC Unit Economics',
              text: 'Modelled contribution net of GST and payment gateway fees, showing the Rs. 99 Match Pass breaks even in 2 to 3 purchases.',
            },
          ],
          workflow: {
            title: '5-Stage Retention Loop & Growth Engine',
            subtitle: 'Converting one-off match buyers into multi-tournament habits',
            nodes: [
              { id: 'fc1', label: '1 · Fixture Trigger', sublabel: 'Match-day intent', kind: 'trigger' },
              { id: 'fc2', label: '2 · Frictionless Pass', sublabel: 'Dynamic tier match', kind: 'logic' },
              { id: 'fc3', label: '3 · Live Engagement', sublabel: 'Stats & watch UX', kind: 'ai' },
              { id: 'fc4', label: '4 · Post-Match Hook', sublabel: 'Highlights & alerts', kind: 'data' },
              { id: 'fc5', label: '5 · Series Upgrade', sublabel: '2 to 3x break-even loop', kind: 'logic' },
            ],
          },
          steps: [
            'Benchmarked subscription tiers, ad loads, and content breadth against JioHotstar and SonyLIV to isolate FanCode’s sweet spot in modular, high-intent sports passes.',
            'Built net-revenue CAC math accounting for GST and payment gateway charges, proving how a Rs. 99 Match Pass recoups acquisition cost within 2 to 3 repeat transactions.',
            'Reallocated the marketing mix away from broad awareness toward fixture-timed performance triggers, campus cohorts, and sport-specific creator channels, governed by a 5-stage KPI framework.',
          ],
        },
      ],
    },

    blissclub: {
      id: 'blissclub',
      kicker: 'Case Competition · IIM Bangalore',
      title: 'IIM Bangalore',
      accent: '#1d1d1f',
      tabs: [
        {
          id: 'overview',
          label: 'Project Overview',
          eyebrow: 'Case Competition · IIM Bangalore',
          headline: 'Case competition submission at IIM Bangalore',
          lead: 'A strategy case competition entry developed at IIM Bangalore. Specific case metrics and solution slides are kept concise until full competition materials are archived.',
          facts: [
            {
              label: 'Competition Arena',
              text: 'Indian Institute of Management (IIM) Bangalore case competition track.',
            },
            {
              label: 'Focus Areas',
              text: 'Consumer positioning, community-led D2C growth, and structured prioritization.',
            },
          ],
        },
      ],
    },

    'numero-uno': {
      id: 'numero-uno',
      kicker: 'Case Competition · Top 5 Nationally, IIM Bangalore',
      title: 'Numero Uno: Embedded SME Lending',
      accent: '#c59b27',
      submissionUrl:
        'https://drive.google.com/file/d/1lsOM6bCupZiVchbbWaEhJS3CqbOuZbuP/view?usp=share_link',
      submissionLabel: 'View Submission',
      tabs: [
        {
          id: 'strategy',
          label: 'Strategy & 3-Year Scorecard',
          eyebrow: 'Top 5 (Individual) · IIM Bangalore',
          headline: 'Originating SME credit inside digital commerce and payment ecosystems',
          lead: 'Designed an embedded lending strategy for a fictional bank to reach underserved SMEs directly inside high-frequency B2B and payment platforms rather than relying on branch-heavy acquisition.',
          facts: [
            {
              label: 'Platform Partnerships',
              text: 'Structured co-lending and API distribution partnerships with ecosystem anchors such as PhonePe and Udaan.',
            },
            {
              label: '4-Segment Matrix',
              text: 'Built a 4-segment prioritization framework balancing merchant ticket size, cashflow visibility, and credit risk.',
            },
            {
              label: 'Underwriting Edge',
              text: 'Used real-time platform transaction, UPI settlement, and invoice history to compress underwriting turnaround.',
            },
            {
              label: '3-Year Scorecard',
              text: 'Tracked loan-book growth, asset quality (GNPA and delinquency guardrails), and partner platform adoption vs. industry benchmarks.',
            },
          ],
          workflow: {
            title: 'Embedded Credit Origination Architecture',
            subtitle: 'From platform transaction signals to monitored SME loan book',
            nodes: [
              { id: 'nu1', label: 'Partner Surface', sublabel: 'PhonePe / Udaan API', kind: 'trigger' },
              { id: 'nu2', label: '4-Segment Filter', sublabel: 'Merchant tiering', kind: 'logic' },
              { id: 'nu3', label: 'Cashflow Scoring', sublabel: 'UPI & invoice signals', kind: 'ai' },
              { id: 'nu4', label: 'Instant Disbursal', sublabel: 'Working capital line', kind: 'data' },
              { id: 'nu5', label: '3-Yr Scorecard', sublabel: 'Growth & asset quality', kind: 'logic' },
            ],
          },
          steps: [
            'Evaluated four SME segments across digital maturity, working-capital velocity, and default sensitivity to sequence Phase 1 vs. Phase 2 rollout.',
            'Designed the partner value exchange with platforms like PhonePe and Udaan, boosting merchant retention and GMV while lowering the bank’s origination CAC.',
            'Defined a 3-year executive scorecard tracking disbursement growth, portfolio yield, NPA guardrails, and repeat borrower adoption against named industry benchmarks.',
          ],
        },
      ],
    },

    museumx: {
      id: 'museumx',
      kicker: 'Case Competition · 4th Position, IIM Bangalore',
      title: 'MuseumX: Strategy & Planning',
      accent: '#e86362',
      submissionUrl:
        'https://drive.google.com/file/d/1HX4AQNCRmEHxkuyofSYf0zc5VuClR_6e/view?usp=share_link',
      submissionLabel: 'View Submission',
      tabs: [
        {
          id: 'roadmap',
          label: '4-Pillar RICE Strategy',
          eyebrow: '4th Position · Team StratEdge · IIM Bangalore',
          headline: 'Revitalizing youth engagement, digital reach, and museum revenue',
          lead: 'Combined primary survey insights from 120+ respondents and 5 domain experts with global museum benchmarking to build a phased, RICE-prioritized revitalization roadmap.',
          facts: [
            {
              label: 'Primary Research',
              text: 'Surveyed 120+ respondents and interviewed 5 domain experts to diagnose youth engagement and monetization gaps.',
            },
            {
              label: 'Global Benchmarks',
              text: 'Benchmarked digital ticketing, interactive storytelling, and programming formats against 4 global museums.',
            },
            {
              label: 'RICE Prioritization',
              text: 'Scored initiatives into a 4-pillar strategy balancing visitor reach, cultural impact, confidence, and effort.',
            },
            {
              label: '3-Phase Roadmap',
              text: 'Sequenced quick-win digital discovery, hybrid exhibit experiences, and recurring membership and revenue loops.',
            },
          ],
          workflow: {
            title: 'Research-to-Roadmap Strategy Pipeline',
            subtitle: 'From 120+ visitor voices to phased implementation',
            nodes: [
              { id: 'mx1', label: '120+ Surveys', sublabel: '& 5 expert interviews', kind: 'trigger' },
              { id: 'mx2', label: '4 Global Museums', sublabel: 'Benchmark audit', kind: 'logic' },
              { id: 'mx3', label: 'RICE Scoring', sublabel: '4 strategic pillars', kind: 'ai' },
              { id: 'mx4', label: '3-Phase Plan', sublabel: 'Digital & revenue mix', kind: 'data' },
            ],
          },
          steps: [
            'Identified key perception and discovery barriers preventing younger audiences from returning beyond one-time school visits.',
            'Synthesized global best practices into low-friction digital pre-visit experiences and curated community programming.',
            'Prioritized all proposed initiatives using RICE scoring across a practical 3-phase execution timeline.',
          ],
        },
      ],
    },
  } as Record<ModalId, CaseStudyModalData>,
};
