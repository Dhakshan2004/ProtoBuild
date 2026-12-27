import type { PortfolioData, ProjectItem, SectionId } from '../../types/portfolio';
import { buildPortfolioSlug } from '../../utils/storage';
import { SafeImage } from '../SafeImage';

interface TemplateProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
}

export function MinimalDevTemplate({ data, onSelectProject }: TemplateProps) {
  const p = data.profile;
  const accent = data.settings.accentColor || '#DC2626';
  const isDark = data.settings.mode === 'dark';
  const font = data.settings.font || 'Poppins';
  const slug = buildPortfolioSlug(p.firstName, p.lastName);

  const surfaceBg = isDark
    ? 'red-gradient-canvas text-dark-on-surface'
    : 'bg-light-surface-bright text-light-on-surface';
  const cardBg = isDark
    ? 'bg-dark-surface-container border-dark-outline-variant/60 text-dark-on-surface'
    : 'bg-light-surface-bright border-light-outline-variant/70 text-light-on-surface';
  const mutedText = isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';
  const borderClass = isDark ? 'border-dark-outline-variant' : 'border-light-outline-variant';

  const visibleSections = data.sections.filter((s) => s.visible).map((s) => s.id);

  const renderSection = (secId: SectionId) => {
    if (secId === 'hero') {
      return (
        <section key="hero" className="flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <SafeImage
              src={p.avatarUrl}
              alt={`${p.firstName} ${p.lastName}`}
              className={`w-16 h-16 rounded-full object-cover border ${borderClass} shrink-0`}
            />
            <div>
              <h1 className="text-3xl font-bold leading-tight">
                {p.firstName} {p.lastName}
              </h1>
              <p className={`text-sm ${mutedText} mt-0.5`}>
                {p.headline} · {p.location}
              </p>
            </div>
          </div>
          <p className={`text-base leading-relaxed ${mutedText} max-w-prose text-pretty`}>
            {p.bio}
          </p>
        </section>
      );
    }

    if (secId === 'about') {
      return (
        <section key="about" className="flex flex-col gap-3">
          <h2 className={`text-lg font-semibold border-b ${borderClass} pb-1.5`}>About</h2>
          <p className={`text-sm leading-relaxed ${mutedText} max-w-prose`}>{p.aboutBio}</p>
          <div className="flex flex-wrap gap-6 pt-1">
            {p.stats.map((st, idx) => (
              <div key={idx}>
                <span className="text-xl font-bold tabular-nums">{st.value}</span>
                <span className={`ml-1.5 text-xs ${mutedText}`}>{st.label}</span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'skills') {
      return (
        <section key="skills" className="flex flex-col gap-3">
          <h2 className={`text-lg font-semibold border-b ${borderClass} pb-1.5`}>
            Technical Stack
          </h2>
          <div className="flex flex-wrap gap-2">
            {data.skills.map((s) => (
              <span
                key={s.id}
                className={`font-mono text-xs px-3 py-1.5 rounded-sm border ${
                  isDark
                    ? 'border-dark-outline-variant bg-dark-surface-container'
                    : 'border-light-outline-variant bg-light-surface-container-low'
                }`}
              >
                {s.name}
              </span>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'projects') {
      return (
        <section key="projects" className="flex flex-col gap-4">
          <h2 className={`text-lg font-semibold border-b ${borderClass} pb-1.5`}>Selected Work</h2>
          <div className="flex flex-col gap-3.5">
            {data.projects.map((proj) => (
              <article
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className={`p-5 rounded-md border ${cardBg} flex flex-col gap-2 cursor-pointer hover:border-light-primary/60 transition-colors`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">{proj.title}</h3>
                  <span className="font-mono text-xs" style={{ color: accent }}>
                    {proj.subtitle}
                  </span>
                </div>
                <p className={`text-sm leading-relaxed ${mutedText}`}>{proj.description}</p>
                <div className={`font-mono text-xs pt-1 ${mutedText}`}>
                  {proj.techStack.join(' · ')}
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'experience') {
      return (
        <section key="experience" className="flex flex-col gap-4">
          <h2 className={`text-lg font-semibold border-b ${borderClass} pb-1.5`}>Experience</h2>
          <div className="flex flex-col gap-4">
            {data.experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong className="text-sm font-semibold">
                    {exp.role} — {exp.company}
                  </strong>
                  <span className={`font-mono text-xs ${mutedText}`}>{exp.duration}</span>
                </div>
                <p className={`text-sm leading-relaxed ${mutedText}`}>{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'contact') {
      return (
        <footer
          key="contact"
          className={`pt-6 border-t ${borderClass} flex flex-wrap items-center justify-between gap-3`}
        >
          <span className={`text-xs ${mutedText}`}>
            © 2026 {p.firstName} {p.lastName}
          </span>
          <a
            href={`mailto:${p.email}`}
            style={{ backgroundColor: accent }}
            className="px-5 py-2 rounded-full text-white text-xs font-medium hover:opacity-95 transition-opacity"
          >
            Get in Touch
          </a>
        </footer>
      );
    }

    return null;
  };

  return (
    <div className={`${surfaceBg} p-6 sm:p-10`} style={{ fontFamily: `"${font}", sans-serif` }}>
      <div className="max-w-3xl mx-auto flex flex-col gap-10">
        <header className={`flex flex-wrap items-center justify-between gap-3 border-b ${borderClass} pb-4`}>
          <span className="font-mono text-xs font-medium" style={{ color: accent }}>
            ~/u/{slug}
          </span>
          <a href={`mailto:${p.email}`} className="text-xs font-medium underline" style={{ color: accent }}>
            {p.email}
          </a>
        </header>
        {visibleSections.map(renderSection)}
      </div>
    </div>
  );
}
