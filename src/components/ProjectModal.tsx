import { useEffect } from 'react';
import { X, ExternalLink, Github } from 'lucide-react';
import type { ProjectItem } from '../types/portfolio';
import { sanitizeUrl } from '../utils/storage';
import { SafeImage } from './SafeImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  accentColor: string;
  isDark: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, accentColor, isDark, onClose }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose]);

  if (!project) return null;

  const liveHref = sanitizeUrl(project.liveUrl);
  const githubHref = sanitizeUrl(project.githubUrl);

  return (
    <div
      className="no-print fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-900/45 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
        onClick={(e) => e.stopPropagation()}
        className={`w-full max-w-2xl rounded-xl border overflow-hidden shadow-2xl ${
          isDark
            ? 'bg-dark-surface-container border-dark-outline-variant text-dark-on-surface'
            : 'bg-light-surface-bright border-light-outline-variant text-light-on-surface'
        }`}
      >
        <div className="relative">
          <SafeImage
            src={project.imageUrl}
            alt={project.title}
            className="w-full h-64 sm:h-72 object-cover"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 text-zinc-900 hover:bg-white shadow flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 flex flex-col gap-4">
          <div>
            <p className="text-xs font-medium mb-1" style={{ color: accentColor }}>
              {project.subtitle}
            </p>
            <h3 className="text-xl font-semibold leading-tight">{project.title}</h3>
          </div>

          <p
            className={`text-sm leading-relaxed ${
              isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
            }`}
          >
            {project.description}
          </p>

          {project.techStack.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span
                className={`font-medium ${
                  isDark ? 'text-dark-on-surface-variant' : 'text-light-on-surface-variant'
                }`}
              >
                Stack:
              </span>
              {project.techStack.map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className={isDark ? 'text-dark-on-surface' : 'text-light-on-surface'}
                >
                  {tech}
                  {idx < project.techStack.length - 1 ? (
                    <span className="mx-1.5 opacity-40" aria-hidden="true">
                      ·
                    </span>
                  ) : null}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-2 border-t border-light-outline-variant/40">
            {liveHref && (
              <a
                href={liveHref}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: accentColor }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-white text-xs font-medium shadow-sm hover:opacity-95 transition-opacity"
              >
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Live Preview</span>
              </a>
            )}
            {githubHref && (
              <a
                href={githubHref}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full border text-xs font-medium transition-colors ${
                  isDark
                    ? 'border-dark-outline-variant text-dark-on-surface hover:bg-dark-surface-container-high'
                    : 'border-light-outline-variant text-light-on-surface hover:bg-light-surface-container-low'
                }`}
              >
                <Github className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
