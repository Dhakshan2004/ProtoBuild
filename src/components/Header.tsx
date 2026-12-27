import { useState, useRef, useEffect } from 'react';
import { Palette, RotateCcw, Code2, Rocket, LayoutGrid, ChevronDown, Check } from 'lucide-react';
import { LAYOUT_OPTIONS } from '../data/defaultPortfolio';
import type { TemplateId, ViewMode } from '../types/portfolio';

interface HeaderProps {
  viewMode: ViewMode;
  template: TemplateId;
  onChangeView: (view: ViewMode) => void;
  onChangeTemplate: (template: TemplateId) => void;
  onOpenTheme: () => void;
  onResetDemo: () => void;
  onExportHtml: () => void;
  onPublish: () => void;
}

const VIEW_TABS: { id: ViewMode; label: string }[] = [
  { id: 'editor', label: 'Editor' },
  { id: 'preview', label: 'Preview' },
  { id: 'published', label: 'Published View' },
];

export function Header({
  viewMode,
  template,
  onChangeView,
  onChangeTemplate,
  onOpenTheme,
  onResetDemo,
  onExportHtml,
  onPublish,
}: HeaderProps) {
  const [layoutMenuOpen, setLayoutMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!layoutMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setLayoutMenuOpen(false);
      }
    };
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLayoutMenuOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [layoutMenuOpen]);

  const currentLayout = LAYOUT_OPTIONS.find((l) => l.id === template) ?? LAYOUT_OPTIONS[0];

  return (
    <header className="no-print sticky top-0 z-30 red-gradient-panel backdrop-blur-md border-b border-ui-border px-4 lg:px-6 py-2">
      <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-2.5">
        {/* Brand Logo */}
        <div className="flex items-center gap-2.5 shrink-0">
          <div className="w-9 h-9 rounded-md bg-ui-accent text-white flex items-center justify-center shadow-sm font-bold text-sm tracking-tight">
            PB
          </div>
          <div className="flex flex-col">
            <span className="font-semibold text-[15px] text-ui-text leading-none whitespace-nowrap">
              protobuild
            </span>
            <span className="text-[11px] text-ui-muted leading-tight mt-0.5 whitespace-nowrap">
              Portfolio Builder
            </span>
          </div>
        </div>

        {/* Center View Toggle: Editor | Preview | Published View */}
        <div
          role="tablist"
          aria-label="Workspace views"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-ui-bg border border-ui-border"
        >
          {VIEW_TABS.map((tab) => {
            const active = viewMode === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onChangeView(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer ${
                  active
                    ? 'bg-ui-accent text-white shadow-sm'
                    : 'text-ui-muted hover:text-ui-text'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Right Quick Actions */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Layout Switcher Dropdown */}
          <div className="relative" ref={menuRef}>
            <button
              type="button"
              onClick={() => setLayoutMenuOpen((prev) => !prev)}
              aria-expanded={layoutMenuOpen}
              aria-haspopup="menu"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-ui-elevated text-ui-text border border-ui-border text-xs font-medium hover:bg-ui-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <LayoutGrid className="w-3.5 h-3.5 text-ui-accent-hover" aria-hidden="true" />
              <span>{currentLayout.label}</span>
              <ChevronDown className="w-3.5 h-3.5 text-ui-muted" aria-hidden="true" />
            </button>

            {layoutMenuOpen && (
              <div
                role="menu"
                aria-label="Portfolio layouts"
                className="absolute right-0 mt-2 w-72 rounded-xl bg-ui-surface border border-ui-border shadow-2xl p-1.5 z-50"
              >
                {LAYOUT_OPTIONS.map((option) => {
                  const active = option.id === template;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        onChangeTemplate(option.id);
                        setLayoutMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2 rounded-lg flex items-start justify-between gap-2 transition-colors cursor-pointer ${
                        active
                          ? 'bg-ui-accent-soft text-ui-text'
                          : 'text-ui-text hover:bg-ui-elevated'
                      }`}
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold leading-tight">{option.label}</p>
                        <p className="text-[11px] text-ui-muted mt-0.5 leading-snug">
                          {option.description}
                        </p>
                      </div>
                      {active && (
                        <Check className="w-4 h-4 text-ui-accent-hover shrink-0 mt-0.5" aria-hidden="true" />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={onOpenTheme}
            aria-label="Theme Customizer"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-ui-elevated text-ui-text border border-ui-border text-xs font-medium hover:bg-ui-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Palette className="w-4 h-4 text-ui-accent-hover" aria-hidden="true" />
            <span className="hidden sm:inline">Theme</span>
          </button>

          <button
            type="button"
            onClick={onResetDemo}
            aria-label="Reset Demo"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-ui-elevated text-ui-muted border border-ui-border text-xs font-medium hover:bg-ui-hover hover:text-ui-text transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
            <span className="hidden md:inline">Reset Demo</span>
          </button>

          <button
            type="button"
            onClick={onExportHtml}
            className="inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-full bg-ui-elevated text-ui-text border border-ui-border text-xs font-medium hover:bg-ui-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Code2 className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Export HTML</span>
          </button>

          <button
            type="button"
            onClick={onPublish}
            className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-ui-accent text-white text-xs font-medium shadow-sm hover:bg-ui-accent-hover transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Rocket className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Save &amp; Publish</span>
          </button>
        </div>
      </div>
    </header>
  );
}
