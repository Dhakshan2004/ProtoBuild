export type TemplateId = 'glass' | 'minimal' | 'creative' | 'editorial' | 'sidebar' | 'bento';
export type ViewportMode = 'desktop' | 'tablet' | 'mobile';
export type ViewMode = 'editor' | 'preview' | 'published';
export type EditorTab = 'profile' | 'skills' | 'projects' | 'experience' | 'sections';
export type ThemeMode = 'light' | 'dark';
export type FontOption =
  | 'Poppins'
  | 'Plus Jakarta Sans'
  | 'Outfit'
  | 'DM Sans'
  | 'Manrope'
  | 'Inter'
  | 'Playfair Display'
  | 'Fraunces'
  | 'Oswald'
  | 'JetBrains Mono';
export type SkillCategory = 'Frontend' | 'Backend' | 'Design' | 'Tools';
export type SkillIconKey = 'code' | 'design_services' | 'dns' | 'bolt' | 'layers' | 'terminal';
export type ToneOption = 'Professional' | 'Concise' | 'Impact-Focused';
export type SectionId = 'hero' | 'skills' | 'about' | 'projects' | 'experience' | 'contact';

export interface StatItem {
  value: string;
  label: string;
}

export interface SocialLinks {
  github: string;
  linkedin: string;
  website: string;
  twitter: string;
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  headline: string;
  bio: string;
  aboutBio: string;
  location: string;
  email: string;
  avatarUrl: string;
  aboutImageUrl: string;
  stats: StatItem[];
  socials: SocialLinks;
}

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  level: number;
  icon: SkillIconKey;
}

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  techStack: string[];
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  duration: string;
  description: string;
}

export interface SectionConfig {
  id: SectionId;
  label: string;
  visible: boolean;
}

export interface PortfolioSettings {
  template: TemplateId;
  accentColor: string;
  mode: ThemeMode;
  font: FontOption;
  viewport: ViewportMode;
  viewMode: ViewMode;
  editorTab: EditorTab;
  cardOpacity: number;
  accentOpacity: number;
  imageOpacity: number;
}

export interface PortfolioData {
  profile: ProfileData;
  skills: SkillItem[];
  projects: ProjectItem[];
  experience: ExperienceItem[];
  sections: SectionConfig[];
  settings: PortfolioSettings;
}

export interface ToastState {
  message: string;
  variant: 'success' | 'error' | 'info';
}
