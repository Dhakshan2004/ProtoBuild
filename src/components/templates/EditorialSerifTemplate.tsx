import { ArrowUpRight } from 'lucide-react';
import type { PortfolioData, ProjectItem, SectionId } from '../../types/portfolio';
import { SafeImage } from '../SafeImage';

interface TemplateProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
}

export function EditorialSerifTemplate({ data, onSelectProject }: TemplateProps) {
  const p = data.profile;
  const accent = data.settings.accentColor || '#DC2626';
  const isDark = data.settings.mode === 'dark';
  const font = data.settings.font || 'Playfair Display';

  const surfaceBg = isDark
    ? 'red-gradient-canvas text-dark-on-surface'
    : 'bg-light-surface-bright text-light-on-surface';
  const mutedText = isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';
  const ruleClass = isDark ? 'border-dark-outline-variant' : 'border-light-outline-variant';

  const visibleSections = data.sections.filter((s) => s.visible).map((s) => s.id);

  const renderSection = (secId: SectionId) => {
    if (secId === 'hero') {
      return (
        <section key="hero" className={`pb-12 border-b ${ruleClass} text-center flex flex-col items-center gap-5`}>
          <span className="text-xs font-medium tracking-widest uppercase" style={{ color: accent }}>
            {p.location} · Portfolio Monograph
          </span>
          <h1 className="text-4xl sm:text-6xl font-bold tracking-tight leading-[1.08] max-w-3xl text-balance">
            {p.firstName} {p.lastName}
          </h1>
          <p className={`text-lg sm:text-xl italic ${mutedText} max-w-2xl`}>{p.headline}</p>
          <p className={`text-sm leading-relaxed ${mutedText} max-w-xl text-pretty`}>{p.bio}</p>
          <div className="pt-2 w-full max-w-2xl">
            <SafeImage
              src={p.avatarUrl}
              alt={`${p.firstName} ${p.lastName}`}
              className="w-full h-72 sm:h-80 object-cover object-top rounded-sm"
            />
          </div>
        </section>
      );
    }

    if (secId === 'about') {
      return (
        <section key="about" className={`py-10 border-b ${ruleClass} grid grid-cols-1 md:grid-cols-12 gap-6 items-start`}>
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold tracking-wider uppercase" style={{ color: accent }}>
              Biography
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">
            <p className="text-base sm:text-lg leading-relaxed text-pretty">{p.aboutBio}</p>
            <div className={`grid grid-cols-3 gap-4 pt-4 border-t ${ruleClass}`}>
              {p.stats.map((st, idx) => (
                <div key={idx}>
                  <p className="text-2xl sm:text-3xl font-bold tabular-nums">{st.value}</p>
                  <p className={`text-xs mt-0.5 ${mutedText}`}>{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'projects') {
      return (
        <section key="projects" className={`py-10 border-b ${ruleClass} flex flex-col gap-6`}>
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="text-sm font-semibold tracking-wider uppercase" style={{ color: accent }}>
              Selected Archive
            </h2>
            <span className={`text-xs tabular-nums ${mutedText}`}>
              {data.projects.length} works
            </span>
          </div>
          <div className={`divide-y ${ruleClass} border-t border-b ${ruleClass}`}>
            {data.projects.map((proj, idx) => (
              <article
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-5 items-center cursor-pointer"
              >
                <div className="md:col-span-1 text-sm font-mono tabular-nums" style={{ color: accent }}>
                  {String(idx + 1).padStart(2, '0')}.
                </div>
                <div className="md:col-span-6 flex flex-col gap-1.5">
                  <div className="flex items-center gap-2">
                    <h3 className="text-xl sm:text-2xl font-semibold group-hover:opacity-75 transition-opacity">
                      {proj.title}
                    </h3>
                    <ArrowUpRight
                      className="w-4 h-4 opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0"
                      style={{ color: accent }}
                      aria-hidden="true"
                    />
                  </div>
                  <p className={`text-xs ${mutedText}`}>{proj.subtitle}</p>
                  <p className={`text-xs leading-relaxed mt-1 ${mutedText} max-w-lg`}>
                    {proj.description}
                  </p>
                </div>
                <div className="md:col-span-5">
                  <SafeImage
                    src={proj.imageUrl}
                    alt={proj.title}
                    className="w-full h-36 object-cover rounded-sm transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'skills') {
      return (
        <section key="skills" className={`py-10 border-b ${ruleClass} grid grid-cols-1 md:grid-cols-12 gap-6 items-start`}>
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold tracking-wider uppercase" style={{ color: accent }}>
              Disciplines
            </h2>
          </div>
          <div className="md:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
            {data.skills.map((skill) => (
              <div key={skill.id} className={`pb-3 border-b ${ruleClass} flex items-baseline justify-between gap-2`}>
                <div>
                  <p className="text-sm font-semibold">{skill.name}</p>
                  <p className={`text-xs ${mutedText}`}>{skill.category}</p>
                </div>
                <span className="text-xs font-mono tabular-nums" style={{ color: accent }}>
                  {skill.level}%
                </span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'experience') {
      return (
        <section key="experience" className={`py-10 border-b ${ruleClass} grid grid-cols-1 md:grid-cols-12 gap-6 items-start`}>
          <div className="md:col-span-4">
            <h2 className="text-sm font-semibold tracking-wider uppercase" style={{ color: accent }}>
              Chronology
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-col gap-6">
            {data.experience.map((exp) => (
              <div key={exp.id} className="flex flex-col gap-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-lg font-semibold">{exp.role}</h3>
                  <span className={`text-xs font-mono tabular-nums ${mutedText}`}>{exp.duration}</span>
                </div>
                <p className="text-xs font-medium" style={{ color: accent }}>
                  {exp.company}
                </p>
                <p className={`text-sm leading-relaxed mt-1 ${mutedText}`}>{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'contact') {
      return (
        <footer key="contact" className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-center sm:text-left">
            <p className="text-lg font-semibold">Available for select commissions</p>
            <p className={`text-xs ${mutedText}`}>{p.email} · {p.location}</p>
          </div>
          <a
            href={`mailto:${p.email}`}
            style={{ backgroundColor: accent }}
            className="px-6 py-2.5 rounded-full text-white text-xs font-medium hover:opacity-90 transition-opacity"
          >
            Inquire Now
          </a>
        </footer>
      );
    }

    return null;
  };

  return (
    <div className={`${surfaceBg} p-6 sm:p-12`} style={{ fontFamily: `"${font}", Georgia, serif` }}>
      <div className="max-w-4xl mx-auto">
        <header className={`pb-6 mb-10 border-b ${ruleClass} flex items-center justify-between gap-4 text-xs`}>
          <span className="font-semibold tracking-wider uppercase">
            {p.firstName} {p.lastName}
          </span>
          <span className={mutedText}>Vol. 01 — 2026</span>
          <a href={`mailto:${p.email}`} className="underline" style={{ color: accent }}>
            Contact
          </a>
        </header>
        {visibleSections.map(renderSection)}
      </div>
    </div>
  );
}
