import { ArrowRight, Download, Mail, BadgeCheck, Award } from 'lucide-react';
import type { PortfolioData, ProjectItem, SectionId } from '../../types/portfolio';
import { sanitizeUrl } from '../../utils/storage';
import { SafeImage } from '../SafeImage';
import { SkillIcon } from '../SkillIcon';

interface TemplateProps {
  data: PortfolioData;
  onSelectProject: (project: ProjectItem) => void;
  onDownloadCv: () => void;
}

export function GlassModernTemplate({ data, onSelectProject, onDownloadCv }: TemplateProps) {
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
    : 'bg-light-surface-bright/90 backdrop-blur-md border-light-outline-variant/60 text-light-on-surface';
  const mutedText = isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant';
  const softSectionBg = isDark ? 'bg-dark-surface-container-low' : 'bg-light-surface-container-low';
  const borderClass = isDark ? 'border-dark-outline-variant/40' : 'border-light-outline-variant/40';

  const visibleSections = data.sections.filter((s) => s.visible).map((s) => s.id);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(`preview-sec-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const renderSection = (secId: SectionId) => {
    if (secId === 'hero') {
      return (
        <section
          key="hero"
          id="preview-sec-hero"
          className={`px-6 sm:px-8 py-12 ${
            isDark
              ? 'bg-transparent'
              : 'bg-gradient-to-br from-light-surface to-light-surface-container'
          }`}
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-6 flex flex-col gap-4">
              <span className={`text-xs font-semibold uppercase tracking-widest ${mutedText}`}>
                Hello, I&apos;m
              </span>
              <div>
                <h1 className="text-3xl sm:text-5xl font-bold leading-tight tracking-tight text-balance">
                  <span>{p.firstName} </span>
                  <span style={{ color: accent }}>{p.lastName}</span>
                </h1>
                <p className={`text-xl sm:text-2xl font-semibold ${mutedText} mt-1.5`}>
                  {p.headline}
                </p>
              </div>
              <p className={`text-sm leading-relaxed ${mutedText} max-w-prose text-pretty`}>
                {p.bio}
              </p>
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  style={{ backgroundColor: accent }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity cursor-pointer"
                >
                  <span>View My Work</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
                <a
                  href={`mailto:${p.email}`}
                  className={`inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full border text-xs font-medium transition-colors ${
                    isDark
                      ? 'border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container'
                      : 'border-light-outline-variant bg-light-surface-bright text-light-on-surface hover:bg-light-surface-container-low'
                  }`}
                >
                  <span>Hire Me</span>
                  <Mail className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
              <div className={`flex flex-wrap items-center gap-4 pt-1 text-xs font-medium ${mutedText}`}>
                {[
                  { label: 'GitHub', url: p.socials.github },
                  { label: 'LinkedIn', url: p.socials.linkedin },
                  { label: 'Website', url: p.socials.website },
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
                      className="hover:underline transition-colors"
                      style={{ color: undefined }}
                    >
                      {item.label}
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="md:col-span-6 relative flex justify-center items-center py-4">
              <div
                className="w-60 sm:w-64 h-68 sm:h-72 rounded-xl transform -rotate-3"
                style={{ backgroundColor: accent, opacity: 0.92 }}
              />
              <SafeImage
                src={p.avatarUrl}
                alt={`${p.firstName} ${p.lastName}`}
                className={`absolute w-60 sm:w-64 h-68 sm:h-72 rounded-xl object-cover shadow-xl border-4 ${
                  isDark ? 'border-dark-surface' : 'border-light-surface-bright'
                }`}
              />
              <div
                className={`hidden sm:flex items-center gap-1.5 absolute bottom-1 right-4 px-3.5 py-1.5 rounded-full border shadow-md ${cardBg}`}
              >
                <BadgeCheck className="w-4 h-4 shrink-0" style={{ color: accent }} aria-hidden="true" />
                <span className="text-[11px] font-semibold whitespace-nowrap">
                  Designing Better Experiences
                </span>
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'skills') {
      return (
        <section key="skills" id="preview-sec-skills" className="px-6 sm:px-8 py-12">
          <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex flex-col gap-2.5">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                My Skills
              </span>
              <h2 className="text-2xl font-semibold leading-snug text-balance">
                Design &amp; Code Skills That Bring Ideas to Life
              </h2>
              <p className={`text-xs leading-relaxed ${mutedText}`}>
                Combining modern frontend engineering with structured UI craft.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => scrollToSection('projects')}
                  style={{ borderColor: accent, color: accent }}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border text-xs font-medium hover:opacity-80 transition-opacity cursor-pointer"
                >
                  <span>Explore Stack</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-2 xl:grid-cols-4 gap-3.5">
              {data.skills.map((skill) => (
                <article
                  key={skill.id}
                  className={`rounded-lg border p-4 shadow-sm flex flex-col gap-3 ${cardBg}`}
                >
                  <div
                    className={`w-10 h-10 rounded-md flex items-center justify-center ${
                      isDark ? 'bg-dark-secondary-container' : 'bg-light-secondary-container'
                    }`}
                  >
                    <SkillIcon icon={skill.icon} className="w-5 h-5" style={{ color: accent }} />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold leading-snug">{skill.name}</h3>
                    <p className={`text-xs ${mutedText}`}>{skill.category}</p>
                  </div>
                  <div className="flex items-center gap-2 mt-auto pt-1">
                    <div
                      className={`flex-1 h-1.5 rounded-full overflow-hidden ${
                        isDark ? 'bg-dark-surface-container-highest' : 'bg-light-surface-dim'
                      }`}
                    >
                      <div
                        className="h-full rounded-full transition-all duration-300"
                        style={{ width: `${skill.level}%`, backgroundColor: accent }}
                      />
                    </div>
                    <span className={`text-[11px] font-medium tabular-nums ${mutedText}`}>
                      {skill.level}%
                    </span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'about') {
      return (
        <section
          key="about"
          id="preview-sec-about"
          className={`px-6 sm:px-8 py-12 ${softSectionBg}`}
        >
          <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5 relative flex justify-center pb-4">
              <SafeImage
                src={p.aboutImageUrl || p.avatarUrl}
                alt={`${p.firstName} ${p.lastName} workspace`}
                className="w-full max-w-sm h-72 object-cover rounded-xl shadow-md"
              />
              {p.stats[0] && (
                <div
                  className={`absolute bottom-0 left-4 px-4 py-2.5 rounded-lg border shadow-md flex items-center gap-3 ${cardBg}`}
                >
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white shrink-0"
                    style={{ backgroundColor: accent }}
                  >
                    <Award className="w-4 h-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-base font-bold leading-none tabular-nums">
                      {p.stats[0].value}
                    </p>
                    <p className={`text-[11px] mt-0.5 ${mutedText}`}>{p.stats[0].label}</p>
                  </div>
                </div>
              )}
            </div>

            <div className="md:col-span-7 flex flex-col gap-4">
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                About Me
              </span>
              <div>
                <h2 className="text-3xl font-bold leading-tight">
                  I&apos;m {p.firstName} {p.lastName}
                </h2>
                <p className={`text-lg font-semibold ${mutedText} mt-0.5`}>{p.headline}</p>
              </div>
              <p className={`text-sm leading-relaxed ${mutedText} text-pretty`}>{p.aboutBio}</p>
              <div className="grid grid-cols-3 gap-4 py-1">
                {p.stats.map((st, idx) => (
                  <div key={idx}>
                    <p className="text-2xl font-bold tabular-nums">{st.value}</p>
                    <p className={`text-xs ${mutedText}`}>{st.label}</p>
                  </div>
                ))}
              </div>
              <div>
                <a
                  href={`mailto:${p.email}`}
                  style={{ backgroundColor: accent }}
                  className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'projects') {
      return (
        <section key="projects" id="preview-sec-projects" className="px-6 sm:px-8 py-12">
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                  My Portfolio
                </span>
                <h2 className="text-3xl font-bold mt-0.5">Featured Projects</h2>
              </div>
              <span
                className="inline-flex items-center gap-1 text-xs font-medium"
                style={{ color: accent }}
              >
                <span>{data.projects.length} Selected Works</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {data.projects.map((proj) => (
                <article
                  key={proj.id}
                  onClick={() => onSelectProject(proj)}
                  className={`group rounded-lg border overflow-hidden shadow-sm flex flex-col cursor-pointer transition-transform duration-150 hover:-translate-y-0.5 ${cardBg}`}
                >
                  <div className="overflow-hidden">
                    <SafeImage
                      src={proj.imageUrl}
                      alt={proj.title}
                      className="w-full h-44 object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold">{proj.title}</h3>
                      <p className={`text-xs mt-0.5 ${mutedText}`}>{proj.subtitle}</p>
                    </div>
                    <div className="flex items-center justify-between gap-2 pt-1">
                      <span className={`text-[11px] font-medium truncate ${mutedText}`}>
                        {proj.techStack.slice(0, 2).join(' · ')}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5 ${
                          isDark ? 'bg-dark-secondary-container' : 'bg-light-secondary-container'
                        }`}
                        style={{ color: accent }}
                      >
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'experience') {
      return (
        <section
          key="experience"
          id="preview-sec-experience"
          className={`px-6 sm:px-8 py-12 ${softSectionBg}`}
        >
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            <div>
              <span className="text-xs font-semibold uppercase tracking-widest" style={{ color: accent }}>
                Career
              </span>
              <h2 className="text-2xl font-bold mt-0.5">Experience &amp; Education</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {data.experience.map((exp) => (
                <article
                  key={exp.id}
                  className={`p-5 rounded-lg border shadow-sm flex flex-col gap-1.5 ${cardBg}`}
                >
                  <span className="text-xs font-semibold" style={{ color: accent }}>
                    {exp.duration}
                  </span>
                  <h3 className="text-base font-semibold">{exp.role}</h3>
                  <p className={`text-xs font-medium ${mutedText}`}>{exp.company}</p>
                  <p className={`text-xs leading-relaxed mt-1 ${mutedText}`}>{exp.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      );
    }

    if (secId === 'contact') {
      return (
        <section key="contact" id="preview-sec-contact" className="px-6 sm:px-8 py-8">
          <div className="max-w-5xl mx-auto rounded-xl bg-light-inverse-surface text-light-inverse-on-surface p-7 sm:p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex flex-col gap-1">
              <span className="text-xs font-semibold uppercase tracking-widest text-dark-primary">
                Let&apos;s Talk
              </span>
              <h2 className="text-2xl font-bold">Got a Project in Mind?</h2>
              <p className="text-xs text-white/75">
                Always open to new collaborations and exciting product challenges.
              </p>
            </div>
            <a
              href={`mailto:${p.email}`}
              style={{ backgroundColor: accent }}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity"
            >
              <span>Contact Me</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </section>
      );
    }

    return null;
  };

  return (
    <div className={surfaceBg} style={{ fontFamily: `"${font}", sans-serif` }}>
      {/* Portfolio Header */}
      <header
        className={`px-6 sm:px-8 py-4 border-b ${borderClass} flex flex-wrap items-center justify-between gap-4`}
      >
        <div className="flex items-center gap-2.5">
          <span className="text-2xl font-bold tracking-tight" style={{ color: accent }}>
            {initials}
          </span>
          <div className="flex flex-col">
            <span className="text-sm font-semibold leading-tight">
              {p.firstName} {p.lastName}
            </span>
            <span className={`text-[11px] ${mutedText}`}>
              {p.headline.split('&')[0]?.trim() || p.headline}
            </span>
          </div>
        </div>

        <nav className={`hidden md:flex items-center gap-6 text-xs font-medium ${mutedText}`}>
          <button
            type="button"
            onClick={() => scrollToSection('hero')}
            style={{ color: accent, borderColor: accent }}
            className="border-b-2 pb-1 cursor-pointer"
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('about')}
            className="hover:opacity-80 cursor-pointer pb-1"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className="hover:opacity-80 cursor-pointer pb-1"
          >
            Portfolio
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('skills')}
            className="hover:opacity-80 cursor-pointer pb-1"
          >
            Skills
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('contact')}
            className="hover:opacity-80 cursor-pointer pb-1"
          >
            Contact
          </button>
        </nav>

        <button
          type="button"
          onClick={onDownloadCv}
          style={{ backgroundColor: accent }}
          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
        >
          <span>Download CV</span>
          <Download className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </header>

      <div className="flex flex-col">{visibleSections.map(renderSection)}</div>

      <footer
        className={`px-6 sm:px-8 py-4 border-t ${borderClass} flex flex-wrap items-center justify-between gap-2 text-xs ${mutedText}`}
      >
        <span>
          © 2026 {p.firstName} {p.lastName}. Built with protobuild.
        </span>
        <span>{p.location}</span>
      </footer>
    </div>
  );
}
