// ─── Site Configuration ───
export const SITE_URL = 'https://shashwatsingh.dev';
export const SITE_NAME = 'Shashwat Singh — Engineering Portfolio';
export const SITE_DESCRIPTION = 'Building intelligent systems at the intersection of software, AI, and engineering. Portfolio of Shashwat Singh — Software Engineer, AI Systems Developer, Competitive Robotics Engineer.';

// ─── Identity ───
export const IDENTITY = {
  name: 'Shashwat Singh',
  roles: [
    'Software Engineer',
    'AI Systems Developer',
    'Competitive Robotics Engineer',
  ],
  tagline: 'Building intelligent systems at the intersection of software, AI, and engineering.',
  finalStatement: 'I design, build, deploy, and compete. Intelligent systems that transform ideas into scalable reality.',
};

// ─── Contact ───
export const CONTACT = {
  github: 'https://github.com/ISHASHWAT-SINGHI',
  linkedin: 'https://www.linkedin.com/in/shashwat-singh-a36666262',
  email: 'shashwatsingh.dev.in@gmail.com',
  phone: '+91 9415176555',
  resume: '/resume/Shashwat_Singh_Resume.pdf',
};

// ─── Facility Locations ───
export const LOCATIONS = [
  { id: 'boot', label: 'Boot', scrollHeight: 0 },
  { id: 'identity', label: 'Main Gate', scrollHeight: 150 },
  { id: 'core', label: 'Control Center', scrollHeight: 200 },
  { id: 'ai-lab', label: 'AI Research Wing', scrollHeight: 300 },
  { id: 'software', label: 'Software Wing', scrollHeight: 300 },
  { id: 'infrastructure', label: 'Infrastructure Core', scrollHeight: 250 },
  { id: 'robotics', label: 'Robotics Hangar', scrollHeight: 350 },
  { id: 'trophy-hall', label: 'Trophy Hall', scrollHeight: 150 },
  { id: 'achievements', label: 'Achievement Corridor', scrollHeight: 250 },
  { id: 'future', label: 'Observation Deck', scrollHeight: 200 },
] as const;

export type LocationId = (typeof LOCATIONS)[number]['id'];

// ─── Projects ───
export const PROJECTS = {
  aiContractReview: {
    title: 'AI Contract Review Platform',
    description: 'AI-powered contract analysis. Automated clause extraction. Risk detection.',
    role: 'Full Stack AI Engineer',
    stages: ['Document', 'Parse', 'Analyze', 'Risk Detection', 'Intelligence'],
    tech: ['Python', 'FastAPI', 'LangChain', 'OpenAI', 'React', 'PostgreSQL'],
    github: '#',
    highlights: [
      'Built an NLP pipeline that extracts and classifies legal clauses from uploaded contracts',
      'Automated risk scoring with configurable thresholds for compliance teams',
      'End-to-end full stack — FastAPI backend, React frontend, PostgreSQL persistence',
    ],
  },
  patentEngine: {
    title: 'Patent Intelligence Engine',
    description: 'Vector-powered patent search. Semantic understanding at scale.',
    role: 'Backend Engineer',
    stages: ['Research Papers', 'Embeddings', 'Vector Search', 'Relevant Results'],
    tech: ['Python', 'Scrapy', 'Vector DB', 'NLP', 'REST API'],
    github: '#',
    highlights: [
      'Crawls and indexes patent databases with structured metadata extraction',
      'Semantic search via vector embeddings for prior art discovery',
      'Designed for research teams to surface relevant patents in seconds',
    ],
  },
  stockPro: {
    title: 'StockPro',
    description: 'End-to-end inventory intelligence. Suppliers to analytics.',
    role: 'Full Stack Developer',
    stages: ['Suppliers', 'Inventory', 'Billing', 'Analytics'],
    tech: ['JavaScript', 'Next.js', 'Node.js', 'MongoDB', 'Vercel'],
    github: '#',
    live: '#',
    highlights: [
      'Complete inventory management system with supplier tracking and billing',
      'Real-time analytics dashboard with stock level monitoring',
      'Deployed on Vercel with production-grade authentication and role-based access',
    ],
  },
  piVault: {
    title: 'PiVault',
    description: 'Self-hosted cloud infrastructure. Raspberry Pi powered.',
    role: 'Systems Engineer',
    stages: ['Client Device', 'Secure Tunnel', 'Raspberry Pi', 'Storage System'],
    tech: ['TypeScript', 'Node.js', 'Raspberry Pi', 'Docker', 'Networking'],
    github: '#',
    highlights: [
      'Personal cloud storage running on Raspberry Pi with encrypted tunneling',
      'Zero-dependency on third-party cloud — full data sovereignty',
      'Custom networking layer with secure remote access from any device',
    ],
  },
};

// ─── Robotics Achievements ───
export const ROBOTICS_ACHIEVEMENTS = [
  { title: 'Winner — 30kg RoboWar', event: 'Prometeo 2026', venue: 'IIT Jodhpur' },
  { title: 'Winner — 8kg RoboWar', event: 'Technex 2026', venue: 'IIT BHU' },
  { title: 'Gold Medal — Combat Robotics', event: 'AKTU State 2024', venue: '' },
  { title: 'Gold Medal — Combat Robotics & Drone Race', event: 'AKTU Zonal 2024', venue: '' },
];

// ─── General Achievements ───
export const ACHIEVEMENTS = [
  { title: 'Runner-Up', subtitle: 'Code of Law Challenge 2026' },
  { title: 'GATE 2026 Qualified', subtitle: '' },
  { title: 'Technical Lead', subtitle: 'GeeksforGeeks SRMCEM' },
  { title: 'Conducted 10+ Workshops', subtitle: 'Mentored 100+ Students' },
  { title: 'Drone Workshop Instructor', subtitle: 'Regional Science City' },
  { title: 'Robotics Club Coordinator', subtitle: '' },
  { title: 'National Representation', subtitle: 'National-level Robotics Competitions' },
];

// ─── Robotics Capabilities ───
export const ROBOTICS_CAPABILITIES = [
  'Combat Robotics',
  'Drone Systems',
  'Mechanical Design',
  'Sensor Integration',
  'Embedded Systems',
  'Rapid Prototyping',
  'Engineering Leadership',
];

// ─── Engineering Disciplines (Control Center) ───
export const DISCIPLINES = [
  { id: 'ai', label: 'AI', angle: 0 },
  { id: 'software', label: 'Software', angle: 90 },
  { id: 'infrastructure', label: 'Infrastructure', angle: 180 },
  { id: 'robotics', label: 'Robotics', angle: 270 },
];

// ─── Breakpoints ───
export const BREAKPOINTS = {
  mobile: 768,
  tablet: 1024,
  desktop: 1280,
} as const;
