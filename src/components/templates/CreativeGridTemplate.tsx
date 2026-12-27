import type { PortfolioData, ProjectItem, SectionId } from '../../types/portfolio';
import { SafeImage } from '../SafeImage';

interface TemplateProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
}

export function CreativeGridTemplate({ data, onSelectProject }: TemplateProps) {
  const p = data.profile;
  const accent = data.settings.accentColor || '#DC2626';
  const isDark = data.settings.mode === 'dark';
  const font = data.settings.font || 'Poppins';
  const initials = `${p.firstName.charAt(0)}${p.lastName.charAt(0)}`.toUpperCase() || 'PB';

  const surfaceBg = isDark
    ? 'red-gradient-canvas text-dark-on-surface'
    : 'bg-light-surface-bright text-light-on-surface';
  const cardBg = isDark
    ? 'bg-dark-surface-container border-dark-outline-variant/60 text-dark-on-surface'
    : 'bg-light-surface-bright border-light-outline-variant/60 text-light-on-surface';
  const mutedText = isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';

  const visibleSections = data.sections.filter((s) => s.visible).map((s) => s.id);

  const renderSection = (secId: SectionId) => {
    if (secId === 'hero') {
      return (
        <section
          key="hero"
          className="rounded-xl p-7 sm:p-10 text-light-inverse-on-surface bg-light-inverse-surface grid grid-cols-1 md:grid-cols-12 gap-6 items-center"
        >
          <div className="md:col-span-7 flex flex-col gap-3">
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
              {p.location}
            </span>
            <h1 className="text-3xl sm:text-5xl font-bold leading-tight text-balance">
              {p.headline}
            </h1>
            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-prose">
              {p.bio}
            </p>
          </div>
          <div className="md:col-span-5 flex justify-center">
            <SafeImage
              src={p.avatarUrl}
              alt={`${p.firstName} ${p.lastName}`}
              className="w-52 sm:w-56 h-60 sm:h-64 rounded-xl object-cover shadow-lg"
            />
          </div>
        </section>
      );
    }

    if (secId === 'projects') {
      return (
        <section key="projects" className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Asymmetric Showcase</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
            {data.projects.map((proj, i) => (
              <article
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className={`${
                  i % 3 === 0 ? 'md:col-span-7' : 'md:col-span-5'
                } rounded-xl border ${cardBg} overflow-hidden shadow-sm flex flex-col cursor-pointer transition-transform duration-150 hover:-translate-y-0.5`}
              >
                <SafeImage
                  src={proj.imageUrl}
                  alt={proj.title}
                  className="w-full h-52 object-cover"
                />
                <div className="p-5 flex flex-col gap-1.5">
                  <span className="text-xs font-semibold" style={{ color: accent }}>
                    {proj.subtitle}
                  </span>
                  <h3 className="text-lg font-semibold">{proj.title}</h3>
                  <p className={`text-xs leading-relaxed ${mutedText}`}>{proj.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'skills') {
      return (
        <section key="skills" className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Core Capabilities</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5">
            {data.skills.map((s) => (
              <div
                key={s.id}
                className={`p-4 rounded-lg border ${cardBg} flex flex-col gap-1`}
              >
                <span className="text-sm font-semibold">{s.name}</span>
                <span className={`text-xs ${mutedText}`}>{s.category}</span>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'about') {
      return (
        <section key="about" className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">About</h2>
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
            <p className={`md:col-span-7 text-sm leading-relaxed ${mutedText}`}>{p.aboutBio}</p>
            <div className="md:col-span-5 grid grid-cols-3 gap-3">
              {p.stats.map((st, idx) => (
                <div key={idx} className={`p-3 rounded-lg border ${cardBg} text-center`}>
                  <p className="text-xl font-bold tabular-nums">{st.value}</p>
                  <p className={`text-[11px] ${mutedText}`}>{st.label}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'experience') {
      return (
        <section key="experience" className="flex flex-col gap-4">
          <h2 className="text-2xl font-semibold">Journey</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {data.experience.map((exp) => (
              <div
                key={exp.id}
                className={`p-5 rounded-lg border ${cardBg} flex flex-col gap-1`}
              >
                <span className="text-xs font-semibold" style={{ color: accent }}>
                  {exp.duration}
                </span>
                <h3 className="text-base font-semibold">{exp.role}</h3>
                <p className={`text-xs font-medium ${mutedText}`}>{exp.company}</p>
                <p className={`text-xs leading-relaxed mt-1 ${mutedText}`}>{exp.description}</p>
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
          className="pt-6 border-t border-light-outline-variant/40 flex flex-wrap items-center justify-between gap-3"
        >
          <span className={`text-xs ${mutedText}`}>
            © 2026 {p.firstName} {p.lastName} · {p.location}
          </span>
          <a
            href={`mailto:${p.email}`}
            style={{ backgroundColor: accent }}
            className="px-5 py-2 rounded-full text-white text-xs font-medium hover:opacity-95 transition-opacity"
          >
            Start a Conversation
          </a>
        </footer>
      );
    }

    return null;
  };

  return (
    <div className={`${surfaceBg} p-6 sm:p-10`} style={{ fontFamily: `"${font}", sans-serif` }}>
      <div className="max-w-5xl mx-auto flex flex-col gap-10">
        <header className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold text-sm"
              style={{ backgroundColor: accent }}
            >
              {initials}
            </span>
            <span className="text-sm font-semibold">
              {p.firstName} {p.lastName}
            </span>
          </div>
          <a
            href={`mailto:${p.email}`}
            style={{ backgroundColor: accent }}
            className="px-5 py-2 rounded-full text-white text-xs font-medium hover:opacity-95 transition-opacity"
          >
            Let&apos;s Talk
          </a>
        </header>
        {visibleSections.map(renderSection)}
      </div>
    </div>
  );
}
