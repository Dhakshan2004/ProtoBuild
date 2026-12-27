import { ArrowUpRight, Mail } from 'lucide-react';
import type { PortfolioData, ProjectItem } from '../../types/portfolio';
import { SafeImage } from '../SafeImage';
import { SkillIcon } from '../SkillIcon';

interface TemplateProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
}

export function BentoDarkroomTemplate({ data, onSelectProject }: TemplateProps) {
  const p = data.profile;
  const accent = data.settings.accentColor || '#DC2626';
  const isDark = data.settings.mode === 'dark';
  const font = data.settings.font || 'Poppins';

  const surfaceBg = isDark
    ? 'red-gradient-canvas text-dark-on-surface'
    : 'bg-light-surface-container-low text-light-on-surface';
  const tileBg = isDark
    ? 'bg-dark-surface-container border-dark-outline-variant/70'
    : 'bg-light-surface-bright border-light-outline-variant/70';
  const mutedText = isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';

  const isVisible = (id: string) => data.sections.some((s) => s.id === id && s.visible);

  return (
    <div className={`${surfaceBg} p-4 sm:p-6`} style={{ fontFamily: `"${font}", sans-serif` }}>
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4">
        {/* Hero Tile */}
        {isVisible('hero') && (
          <>
            <div className={`md:col-span-8 rounded-xl border ${tileBg} p-6 sm:p-8 flex flex-col justify-between gap-6`}>
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                  {p.location}
                </span>
                <a
                  href={`mailto:${p.email}`}
                  style={{ backgroundColor: accent }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-white text-xs font-medium hover:opacity-90 transition-opacity"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Contact</span>
                </a>
              </div>
              <div>
                <h1 className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-balance">
                  {p.firstName} <span style={{ color: accent }}>{p.lastName}</span>
                </h1>
                <p className={`text-base sm:text-lg font-medium mt-1 ${mutedText}`}>{p.headline}</p>
                <p className={`text-xs sm:text-sm leading-relaxed mt-3 max-w-xl ${mutedText}`}>
                  {p.bio}
                </p>
              </div>
            </div>

            <div className={`md:col-span-4 rounded-xl border ${tileBg} overflow-hidden relative min-h-[260px]`}>
              <SafeImage
                src={p.avatarUrl}
                alt={`${p.firstName} ${p.lastName}`}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </>
        )}

        {/* Stats Row Tiles */}
        {isVisible('about') && (
          <>
            {p.stats.map((st, idx) => (
              <div
                key={idx}
                className={`md:col-span-4 rounded-xl border ${tileBg} p-5 flex items-baseline justify-between gap-2`}
              >
                <span className={`text-xs font-medium ${mutedText}`}>{st.label}</span>
                <span className="text-3xl font-bold tabular-nums" style={{ color: idx === 0 ? accent : undefined }}>
                  {st.value}
                </span>
              </div>
            ))}
          </>
        )}

        {/* About Bio + Skills Tile Row */}
        {isVisible('about') && (
          <div className={`md:col-span-6 rounded-xl border ${tileBg} p-6 flex flex-col gap-2`}>
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
              About Me
            </span>
            <p className={`text-sm leading-relaxed ${mutedText}`}>{p.aboutBio}</p>
          </div>
        )}

        {isVisible('skills') && (
          <div className={`${isVisible('about') ? 'md:col-span-6' : 'md:col-span-12'} rounded-xl border ${tileBg} p-6 flex flex-col gap-3`}>
            <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
              Core Stack
            </span>
            <div className="grid grid-cols-2 gap-3">
              {data.skills.slice(0, 4).map((skill) => (
                <div key={skill.id} className="flex items-center gap-2.5">
                  <div
                    className={`w-8 h-8 rounded-md flex items-center justify-center shrink-0 ${
                      isDark ? 'bg-dark-secondary-container' : 'bg-light-secondary-container'
                    }`}
                  >
                    <SkillIcon icon={skill.icon} className="w-4 h-4" style={{ color: accent }} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-semibold truncate">{skill.name}</p>
                    <p className={`text-[11px] tabular-nums ${mutedText}`}>{skill.level}%</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Featured Project Bento Tiles */}
        {isVisible('projects') &&
          data.projects.map((proj, idx) => (
            <article
              key={proj.id}
              onClick={() => onSelectProject(proj)}
              className={`${
                idx === 0 ? 'md:col-span-12 lg:col-span-8' : 'md:col-span-6 lg:col-span-4'
              } group rounded-xl border ${tileBg} overflow-hidden flex flex-col cursor-pointer transition-transform duration-150 hover:-translate-y-0.5`}
            >
              <SafeImage
                src={proj.imageUrl}
                alt={proj.title}
                className={`w-full object-cover transition-transform duration-300 group-hover:scale-[1.03] ${
                  idx === 0 ? 'h-56' : 'h-44'
                }`}
              />
              <div className="p-5 flex items-start justify-between gap-3 flex-1">
                <div>
                  <p className="text-[11px] font-semibold" style={{ color: accent }}>
                    {proj.subtitle}
                  </p>
                  <h3 className="text-base font-semibold mt-0.5">{proj.title}</h3>
                  <p className={`text-xs mt-1 leading-relaxed ${mutedText}`}>{proj.description}</p>
                </div>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 mt-1 opacity-60 group-hover:opacity-100"
                  style={{ color: accent }}
                  aria-hidden="true"
                />
              </div>
            </article>
          ))}

        {/* Experience Bento Tiles */}
        {isVisible('experience') &&
          data.experience.map((exp) => (
            <div key={exp.id} className={`md:col-span-6 rounded-xl border ${tileBg} p-5 flex flex-col gap-1.5`}>
              <span className="text-[11px] font-mono tabular-nums" style={{ color: accent }}>
                {exp.duration}
              </span>
              <h3 className="text-sm font-semibold">
                {exp.role} · <span className={`font-normal ${mutedText}`}>{exp.company}</span>
              </h3>
              <p className={`text-xs leading-relaxed ${mutedText}`}>{exp.description}</p>
            </div>
          ))}

        {/* Contact Footer Tile */}
        {isVisible('contact') && (
          <div
            className="md:col-span-12 rounded-xl p-6 text-white flex flex-wrap items-center justify-between gap-4"
            style={{ backgroundColor: accent }}
          >
            <div>
              <h2 className="text-xl font-bold">Ready to build something remarkable?</h2>
              <p className="text-xs text-white/85 mt-0.5">{p.email}</p>
            </div>
            <a
              href={`mailto:${p.email}`}
              className="px-5 py-2 rounded-full bg-white text-[#991B1B] text-xs font-semibold hover:bg-red-50 transition-colors"
            >
              Get in Touch
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
