import { Mail, MapPin, ArrowRight } from 'lucide-react';
import type { PortfolioData, ProjectItem, SectionId } from '../../types/portfolio';
import { sanitizeUrl } from '../../utils/storage';
import { SafeImage } from '../SafeImage';

interface TemplateProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
}

export function SidebarSplitTemplate({ data, onSelectProject }: TemplateProps) {
  const p = data.profile;
  const accent = data.settings.accentColor || '#DC2626';
  const isDark = data.settings.mode === 'dark';
  const font = data.settings.font || 'Poppins';

  const surfaceBg = isDark
    ? 'red-gradient-canvas text-dark-on-surface'
    : 'bg-light-surface-bright text-light-on-surface';
  const sidebarBg = isDark ? 'bg-dark-surface-container-low' : 'bg-light-surface-container-low';
  const cardBg = isDark
    ? 'bg-dark-surface-container border-dark-outline-variant/70'
    : 'bg-light-surface-bright border-light-outline-variant/70';
  const mutedText = isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';
  const borderClass = isDark ? 'border-dark-outline-variant/70' : 'border-light-outline-variant/70';

  const visibleSections = data.sections
    .filter((s) => s.visible && s.id !== 'hero')
    .map((s) => s.id);

  const renderSection = (secId: SectionId) => {
    if (secId === 'about') {
      return (
        <section key="about" className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
            About
          </h2>
          <p className={`text-sm leading-relaxed ${mutedText} max-w-prose`}>{p.aboutBio}</p>
        </section>
      );
    }

    if (secId === 'projects') {
      return (
        <section key="projects" className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
            Selected Projects
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {data.projects.map((proj) => (
              <article
                key={proj.id}
                onClick={() => onSelectProject(proj)}
                className={`group rounded-lg border ${cardBg} overflow-hidden flex flex-col cursor-pointer hover:opacity-95 transition-opacity`}
              >
                <SafeImage
                  src={proj.imageUrl}
                  alt={proj.title}
                  className="w-full h-36 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="p-4 flex flex-col gap-1.5 flex-1">
                  <h3 className="text-sm font-semibold">{proj.title}</h3>
                  <p className="text-[11px] font-medium" style={{ color: accent }}>
                    {proj.subtitle}
                  </p>
                  <p className={`text-xs leading-relaxed ${mutedText} mt-0.5`}>{proj.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'skills') {
      return (
        <section key="skills" className="flex flex-col gap-3">
          <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
            Skills &amp; Proficiency
          </h2>
          <div className="flex flex-col gap-3">
            {data.skills.map((skill) => (
              <div key={skill.id} className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium">{skill.name}</span>
                  <span className={`tabular-nums ${mutedText}`}>
                    {skill.category} · {skill.level}%
                  </span>
                </div>
                <div
                  className={`h-1.5 rounded-full overflow-hidden ${
                    isDark ? 'bg-dark-surface-container-highest' : 'bg-light-surface-dim'
                  }`}
                >
                  <div
                    className="h-full rounded-full"
                    style={{ width: `${skill.level}%`, backgroundColor: accent }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      );
    }

    if (secId === 'experience') {
      return (
        <section key="experience" className="flex flex-col gap-4">
          <h2 className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
            Experience
          </h2>
          <div className="flex flex-col gap-3">
            {data.experience.map((exp) => (
              <div key={exp.id} className={`p-4 rounded-lg border ${cardBg} flex flex-col gap-1`}>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold">{exp.role}</h3>
                  <span className="text-[11px] font-mono tabular-nums" style={{ color: accent }}>
                    {exp.duration}
                  </span>
                </div>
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
        <section key="contact" className={`pt-4 border-t ${borderClass} flex flex-wrap items-center justify-between gap-3`}>
          <p className={`text-xs ${mutedText}`}>© 2026 {p.firstName} {p.lastName}</p>
          <a
            href={`mailto:${p.email}`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline"
            style={{ color: accent }}
          >
            <span>Send a message</span>
            <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </section>
      );
    }

    return null;
  };

  return (
    <div
      className={`${surfaceBg} grid grid-cols-1 md:grid-cols-12 min-h-[680px]`}
      style={{ fontFamily: `"${font}", sans-serif` }}
    >
      {/* Left Persistent Profile Sidebar */}
      <aside
        className={`md:col-span-4 ${sidebarBg} border-b md:border-b-0 md:border-r ${borderClass} p-6 sm:p-8 flex flex-col gap-5`}
      >
        <SafeImage
          src={p.avatarUrl}
          alt={`${p.firstName} ${p.lastName}`}
          className={`w-24 h-24 rounded-xl object-cover border-2 ${borderClass}`}
        />
        <div>
          <h1 className="text-2xl font-bold leading-tight">
            {p.firstName} <span style={{ color: accent }}>{p.lastName}</span>
          </h1>
          <p className={`text-xs font-medium mt-1 ${mutedText}`}>{p.headline}</p>
        </div>
        <p className={`text-xs leading-relaxed ${mutedText}`}>{p.bio}</p>

        <div className={`flex flex-col gap-2 text-xs ${mutedText}`}>
          <span className="inline-flex items-center gap-2">
            <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
            <span>{p.location}</span>
          </span>
          <a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 hover:underline">
            <Mail className="w-3.5 h-3.5 shrink-0" style={{ color: accent }} aria-hidden="true" />
            <span className="truncate">{p.email}</span>
          </a>
        </div>

        <div className={`grid grid-cols-3 gap-2 py-3 border-y ${borderClass}`}>
          {p.stats.map((st, idx) => (
            <div key={idx}>
              <p className="text-base font-bold tabular-nums">{st.value}</p>
              <p className={`text-[10px] leading-tight ${mutedText}`}>{st.label}</p>
            </div>
          ))}
        </div>

        <div className={`flex flex-wrap gap-3 text-xs font-medium ${mutedText}`}>
          {[
            { label: 'GitHub', url: p.socials.github },
            { label: 'LinkedIn', url: p.socials.linkedin },
            { label: 'Web', url: p.socials.website },
            { label: 'X', url: p.socials.twitter },
          ].map((item) => {
            const href = sanitizeUrl(item.url);
            if (!href) return null;
            return (
              <a
                key={item.label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:underline"
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <a
          href={`mailto:${p.email}`}
          style={{ backgroundColor: accent }}
          className="mt-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-full text-white text-xs font-medium hover:opacity-90 transition-opacity"
        >
          <span>Hire Me</span>
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </aside>

      {/* Right Scrollable Main Canvas */}
      <div className="md:col-span-8 p-6 sm:p-8 flex flex-col gap-9">
        {visibleSections.map(renderSection)}
      </div>
    </div>
  );
}
