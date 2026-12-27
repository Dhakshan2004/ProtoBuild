import type { RefObject } from 'react';
import { Monitor, Tablet, Smartphone, Globe, FileDown, Pencil } from 'lucide-react';
import { LAYOUT_OPTIONS } from '../data/defaultPortfolio';
import type { PortfolioData, ProjectItem, TemplateId, ViewportMode } from '../types/portfolio';
import { buildPortfolioSlug } from '../utils/storage';
import { GlassModernTemplate } from './templates/GlassModernTemplate';
import { MinimalDevTemplate } from './templates/MinimalDevTemplate';
import { CreativeGridTemplate } from './templates/CreativeGridTemplate';
import { EditorialSerifTemplate } from './templates/EditorialSerifTemplate';
import { SidebarSplitTemplate } from './templates/SidebarSplitTemplate';
import { BentoDarkroomTemplate } from './templates/BentoDarkroomTemplate';

interface PreviewCanvasProps {
  data: PortfolioData;
  hiddenOnMobile?: boolean;
  renderRootRef: RefObject<HTMLDivElement | null>;
  onChangeTemplate: (template: TemplateId) => void;
  onChangeViewport: (viewport: ViewportMode) => void;
  onBackToEditor: () => void;
  onSavePdf: () => void;
  onSelectProject: (project: ProjectItem) => void;
}

export function PreviewCanvas({
  data,
  hiddenOnMobile = false,
  renderRootRef,
  onChangeTemplate,
  onChangeViewport,
  onBackToEditor,
  onSavePdf,
  onSelectProject,
}: PreviewCanvasProps) {
  const vm = data.settings.viewMode;
  const vp = data.settings.viewport;
  const slug = buildPortfolioSlug(data.profile.firstName, data.profile.lastName);

  const frameWidthClass =
    vm === 'published' || vp === 'desktop'
      ? 'max-w-full'
      : vp === 'tablet'
        ? 'max-w-[768px]'
        : 'max-w-[390px]';

  const renderActiveTemplate = () => {
    switch (data.settings.template) {
      case 'minimal':
        return <MinimalDevTemplate data={data} onSelectProject={onSelectProject} />;
      case 'creative':
        return <CreativeGridTemplate data={data} onSelectProject={onSelectProject} />;
      case 'editorial':
        return <EditorialSerifTemplate data={data} onSelectProject={onSelectProject} />;
      case 'sidebar':
        return <SidebarSplitTemplate data={data} onSelectProject={onSelectProject} />;
      case 'bento':
        return <BentoDarkroomTemplate data={data} onSelectProject={onSelectProject} />;
      case 'glass':
      default:
        return (
          <GlassModernTemplate
            data={data}
            onSelectProject={onSelectProject}
            onDownloadCv={onSavePdf}
          />
        );
    }
  };

  return (
    <section
      id="preview-panel"
      className={`flex-1 bg-transparent p-4 lg:p-6 flex flex-col gap-4 min-w-0 ${
        hiddenOnMobile ? 'hidden lg:flex' : 'flex'
      }`}
    >
      {/* Preview Frame Toolbar (hidden in Published View) */}
      {vm !== 'published' && (
        <div className="no-print flex flex-wrap items-center justify-between gap-2.5 red-gradient-panel backdrop-blur-md border border-ui-border rounded-full px-4 py-1.5 shadow-sm">
          <div className="flex items-center gap-3 min-w-0">
            <div className="hidden sm:flex items-center gap-1.5" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-ui-accent" />
              <span className="w-2.5 h-2.5 rounded-full bg-ui-border" />
              <span className="w-2.5 h-2.5 rounded-full bg-ui-border" />
            </div>
            <span className="font-mono text-xs text-ui-muted bg-ui-bg border border-ui-border px-3 py-1 rounded-full truncate">
              protobuild.app/u/{slug}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Compact Layout Select */}
            <select
              value={data.settings.template}
              aria-label="Choose portfolio layout"
              onChange={(e) => onChangeTemplate(e.target.value as TemplateId)}
              className="rounded-full bg-ui-elevated border border-ui-border text-xs font-medium text-ui-text px-3 py-1 cursor-pointer focus:outline-none focus:border-ui-accent"
            >
              {LAYOUT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  {opt.label}
                </option>
              ))}
            </select>

            {/* Viewport Toggle: Desktop / Tablet / Mobile */}
            <div
              className="inline-flex items-center gap-1 p-1 rounded-full bg-ui-bg border border-ui-border"
              aria-label="Viewport size"
            >
              {(
                [
                  { id: 'desktop', label: 'Desktop viewport', Icon: Monitor },
                  { id: 'tablet', label: 'Tablet viewport', Icon: Tablet },
                  { id: 'mobile', label: 'Mobile viewport', Icon: Smartphone },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = vp === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => onChangeViewport(id)}
                    aria-label={label}
                    className={`p-1.5 rounded-full transition-colors cursor-pointer ${
                      active
                        ? 'bg-ui-accent text-white shadow-sm'
                        : 'text-ui-muted hover:text-ui-text'
                    }`}
                  >
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {/* Published View Banner (visible only in Published View) */}
      {vm === 'published' && (
        <div className="no-print flex flex-wrap items-center justify-between gap-3 bg-ui-surface border border-ui-border rounded-lg px-5 py-3 shadow-sm">
          <div className="flex items-center gap-3">
            <Globe className="w-5 h-5 text-ui-accent-hover shrink-0" aria-hidden="true" />
            <div>
              <p className="text-sm font-semibold text-ui-text">
                Public Portfolio Preview (/u/{slug})
              </p>
              <p className="text-xs text-ui-muted">
                Live shareable view with your current layout, colors, and typography.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onSavePdf}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-ui-elevated text-ui-text border border-ui-border text-xs font-medium hover:bg-ui-hover transition-colors cursor-pointer"
            >
              <FileDown className="w-4 h-4" aria-hidden="true" />
              <span>Save as PDF</span>
            </button>
            <button
              type="button"
              onClick={onBackToEditor}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-ui-accent text-white text-xs font-medium hover:bg-ui-accent-hover transition-colors cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Back to Editor</span>
            </button>
          </div>
        </div>
      )}

      {/* Live Portfolio Canvas Frame */}
      <div className="flex-1 flex justify-center items-start overflow-y-auto preview-scroll">
        <div
          id="portfolio-frame"
          className={`w-full ${frameWidthClass} rounded-xl border border-ui-border shadow-2xl overflow-hidden transition-all duration-200`}
        >
          <div
            id="portfolio-render-root"
            ref={renderRootRef}
            style={
              {
                '--pf-card-opacity': String((data.settings.cardOpacity ?? 100) / 100),
                '--pf-accent-opacity': String((data.settings.accentOpacity ?? 100) / 100),
                '--pf-image-opacity': String((data.settings.imageOpacity ?? 100) / 100),
              } as React.CSSProperties
            }
          >
            {renderActiveTemplate()}
          </div>
        </div>
      </div>
    </section>
  );
}
