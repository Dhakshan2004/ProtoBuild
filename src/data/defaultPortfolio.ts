import type { PortfolioData } from '../types/portfolio';

export const STORAGE_KEY = 'protobuild_portfolio_state_v3';

export const AVATAR_HERO_IMG = '/src/assets/images/avatar_hero_1798373907377.jpg';
export const AVATAR_ABOUT_IMG = '/src/assets/images/avatar_about_1798373908325.jpg';
export const PROJECT_ANALYTICS_IMG = '/src/assets/images/project_analytics_1798373908945.jpg';
export const PROJECT_MOBILE_IMG = '/src/assets/images/project_mobile_1798373908457.jpg';
export const PROJECT_WEB_IMG = '/src/assets/images/project_web_1798373910629.jpg';

export const AVATAR_PRESETS = [
  { label: 'Studio Portrait', url: AVATAR_HERO_IMG },
  { label: 'Workspace Candid', url: AVATAR_ABOUT_IMG },
] as const;

export const PROJECT_IMAGE_PRESETS = [
  { label: 'SaaS Dashboard', url: PROJECT_ANALYTICS_IMG },
  { label: 'Mobile App', url: PROJECT_MOBILE_IMG },
  { label: 'Web Platform', url: PROJECT_WEB_IMG },
] as const;

export const ACCENT_PRESETS = [
  { label: 'Crimson Red', hex: '#DC2626' },
  { label: 'Scarlet', hex: '#EF4444' },
  { label: 'Rose', hex: '#E11D48' },
  { label: 'Ruby', hex: '#BE123C' },
  { label: 'Ember Orange', hex: '#EA580C' },
  { label: 'Amber Gold', hex: '#D97706' },
  { label: 'Emerald', hex: '#059669' },
  { label: 'Teal', hex: '#0D9488' },
  { label: 'Cyan', hex: '#0891B2' },
  { label: 'Sky Blue', hex: '#0284C7' },
  { label: 'Royal Blue', hex: '#2563EB' },
  { label: 'Indigo', hex: '#4F46E5' },
  { label: 'Violet', hex: '#7C3AED' },
  { label: 'Magenta', hex: '#C026D3' },
  { label: 'Graphite', hex: '#52525B' },
] as const;

export const FONT_OPTIONS = [
  { value: 'Poppins', label: 'Poppins', tag: 'Default Sans' },
  { value: 'Plus Jakarta Sans', label: 'Plus Jakarta Sans', tag: 'Modern Sans' },
  { value: 'Outfit', label: 'Outfit', tag: 'Geometric' },
  { value: 'DM Sans', label: 'DM Sans', tag: 'Clean Sans' },
  { value: 'Manrope', label: 'Manrope', tag: 'Balanced' },
  { value: 'Inter', label: 'Inter', tag: 'UI Standard' },
  { value: 'Playfair Display', label: 'Playfair Display', tag: 'Editorial Serif' },
  { value: 'Fraunces', label: 'Fraunces', tag: 'Display Serif' },
  { value: 'Oswald', label: 'Oswald', tag: 'Condensed' },
  { value: 'JetBrains Mono', label: 'JetBrains Mono', tag: 'Monospace' },
] as const;

export const LAYOUT_OPTIONS = [
  { id: 'glass', label: 'Glass Modern', description: 'Split hero, metric badge & card grid' },
  { id: 'minimal', label: 'Minimal Dev', description: 'Single-column monospace developer log' },
  { id: 'creative', label: 'Creative Grid', description: 'Bold spotlight hero & asymmetric 7/5 grid' },
  { id: 'editorial', label: 'Editorial Serif', description: 'Monograph typography & numbered index' },
  { id: 'sidebar', label: 'Sidebar Split', description: 'Sticky left profile & scrolling canvas' },
  { id: 'bento', label: 'Bento Darkroom', description: 'Modular tile showcase dashboard' },
] as const;

export const DEFAULT_PORTFOLIO_DATA: PortfolioData = {
  profile: {
    firstName: 'Aarav',
    lastName: 'Mehta',
    headline: 'Full-Stack Developer & UI Designer',
    bio: 'I am a product-focused full-stack developer and UI designer based in Bengaluru, passionate about crafting crisp, user-centered web applications that deliver measurable impact.',
    aboutBio:
      'With 4+ years of experience bridging modern frontend architecture and scalable backend systems, I turn complex workflows into intuitive, high-performing digital products.',
    location: 'Bengaluru, India',
    email: 'aarav@protobuild.dev',
    avatarUrl: AVATAR_HERO_IMG,
    aboutImageUrl: AVATAR_HERO_IMG,
    stats: [
      { value: '4+', label: 'Years Experience' },
      { value: '38+', label: 'Projects Completed' },
      { value: '24+', label: 'Happy Clients' },
    ],
    socials: {
      github: 'https://github.com/aaravmehta',
      linkedin: 'https://linkedin.com/in/aaravmehta',
      website: 'https://aaravmehta.dev',
      twitter: 'https://x.com/aaravmehta',
    },
  },
  skills: [
    { id: 's1', name: 'React & TypeScript', category: 'Frontend', level: 95, icon: 'code' },
    { id: 's2', name: 'UI/UX & Figma', category: 'Design', level: 92, icon: 'design_services' },
    { id: 's3', name: 'Node.js & Postgres', category: 'Backend', level: 90, icon: 'dns' },
    { id: 's4', name: 'Tailwind & Vite', category: 'Tools', level: 94, icon: 'bolt' },
  ],
  projects: [
    {
      id: 'p1',
      title: 'CloudPulse Analytics',
      subtitle: 'SaaS Telemetry Dashboard',
      description:
        'Real-time cloud observability platform with WebSocket streaming metrics, interactive cohort charts, and role-based access control.',
      techStack: ['React', 'TypeScript', 'Tailwind CSS', 'WebSockets'],
      liveUrl: 'https://cloudpulse.demo',
      githubUrl: 'https://github.com/aaravmehta/cloudpulse',
      imageUrl: PROJECT_ANALYTICS_IMG,
    },
    {
      id: 'p2',
      title: 'FinFlow Mobile',
      subtitle: 'Personal Finance & Budgeting',
      description:
        'Cross-platform mobile banking experience featuring instant expense categorization, savings goals, and biometric security.',
      techStack: ['React Native', 'Node.js', 'PostgreSQL'],
      liveUrl: 'https://finflow.demo',
      githubUrl: 'https://github.com/aaravmehta/finflow',
      imageUrl: PROJECT_MOBILE_IMG,
    },
    {
      id: 'p3',
      title: 'Voyageur Booking',
      subtitle: 'Curated Travel Platform',
      description:
        'High-conversion travel discovery web app with dynamic itinerary builder, instant availability search, and editorial destination guides.',
      techStack: ['Next.js', 'Prisma', 'Stripe'],
      liveUrl: 'https://voyageur.demo',
      githubUrl: 'https://github.com/aaravmehta/voyageur',
      imageUrl: PROJECT_WEB_IMG,
    },
  ],
  experience: [
    {
      id: 'e1',
      role: 'Senior Full-Stack Engineer',
      company: 'NovaStack Labs',
      duration: '2024 — Present',
      description:
        'Leading frontend architecture and design system engineering for enterprise developer tools serving 120K+ monthly active users.',
    },
    {
      id: 'e2',
      role: 'Product Engineer & UI Designer',
      company: 'BrightPixel Studio',
      duration: '2022 — 2024',
      description:
        'Designed and shipped 15+ responsive SaaS dashboards and marketing platforms for early-stage fintech startups.',
    },
  ],
  sections: [
    { id: 'hero', label: 'Hero', visible: true },
    { id: 'skills', label: 'Skills', visible: true },
    { id: 'about', label: 'About', visible: true },
    { id: 'projects', label: 'Projects', visible: true },
    { id: 'experience', label: 'Experience', visible: true },
    { id: 'contact', label: 'Contact', visible: true },
  ],
  settings: {
    template: 'glass',
    accentColor: '#DC2626',
    mode: 'light',
    font: 'Poppins',
    viewport: 'desktop',
    viewMode: 'editor',
    editorTab: 'profile',
    cardOpacity: 100,
    accentOpacity: 100,
    imageOpacity: 100,
  },
};

export function createCloneDefault(): PortfolioData {
  return JSON.parse(JSON.stringify(DEFAULT_PORTFOLIO_DATA)) as PortfolioData;
}
