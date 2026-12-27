import { createCloneDefault, STORAGE_KEY } from '../data/defaultPortfolio';
import type { PortfolioData } from '../types/portfolio';

export function loadPortfolioState(): PortfolioData {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return createCloneDefault();
    const parsed = JSON.parse(raw) as Partial<PortfolioData>;
    const defaults = createCloneDefault();
    if (!parsed || !parsed.profile || !parsed.settings) {
      return defaults;
    }
    return {
      profile: {
        ...defaults.profile,
        ...parsed.profile,
        socials: { ...defaults.profile.socials, ...(parsed.profile.socials ?? {}) },
        stats:
          Array.isArray(parsed.profile.stats) && parsed.profile.stats.length >= 3
            ? parsed.profile.stats
            : defaults.profile.stats,
      },
      skills: Array.isArray(parsed.skills) ? parsed.skills : defaults.skills,
      projects: Array.isArray(parsed.projects) ? parsed.projects : defaults.projects,
      experience: Array.isArray(parsed.experience) ? parsed.experience : defaults.experience,
      sections:
        Array.isArray(parsed.sections) && parsed.sections.length > 0
          ? parsed.sections
          : defaults.sections,
      settings: {
        ...defaults.settings,
        ...parsed.settings,
      },
    };
  } catch {
    return createCloneDefault();
  }
}

export function savePortfolioState(data: PortfolioData): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function buildPortfolioSlug(firstName: string, lastName: string): string {
  const combined = `${firstName}-${lastName}`
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9-]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return combined || 'portfolio';
}

export function sanitizeUrl(url: string): string | null {
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (/^(https?:\/\/|mailto:|\/)/i.test(trimmed)) {
    return trimmed;
  }
  return `https://${trimmed}`;
}
