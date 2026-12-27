import { Palette, X, Sun, Moon, Check, LayoutGrid, Sliders, RotateCcw } from 'lucide-react';
import { ACCENT_PRESETS, FONT_OPTIONS, LAYOUT_OPTIONS } from '../data/defaultPortfolio';
import type { FontOption, TemplateId, ThemeMode } from '../types/portfolio';

interface ThemeDrawerProps {
  open: boolean;
  template: TemplateId;
  accentColor: string;
  mode: ThemeMode;
  font: FontOption;
  cardOpacity: number;
  accentOpacity: number;
  imageOpacity: number;
  onClose: () => void;
  onChangeTemplate: (template: TemplateId) => void;
  onChangeAccent: (color: string) => void;
  onChangeMode: (mode: ThemeMode) => void;
  onChangeFont: (font: FontOption) => void;
  onChangeOpacity: (patch: {
    cardOpacity?: number;
    accentOpacity?: number;
    imageOpacity?: number;
  }) => void;
}

export function ThemeDrawer({
  open,
  template,
  accentColor,
  mode,
  font,
  cardOpacity,
  accentOpacity,
  imageOpacity,
  onClose,
  onChangeTemplate,
  onChangeAccent,
  onChangeMode,
  onChangeFont,
  onChangeOpacity,
}: ThemeDrawerProps) {
  if (!open) return null;

  const hasCustomOpacity =
    cardOpacity !== 100 || accentOpacity !== 100 || imageOpacity !== 100;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end">
      <div
        onClick={onClose}
        aria-hidden="true"
        className="fixed inset-0 bg-zinc-900/35 backdrop-blur-sm"
      />
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Theme Customizer"
        className="relative z-10 w-full max-w-sm h-full red-gradient-panel backdrop-blur-md border-l border-ui-border shadow-2xl p-6 flex flex-col gap-6 overflow-y-auto preview-scroll text-ui-text"
      >
        <div className="flex items-center justify-between border-b border-ui-border pb-4">
          <div className="flex items-center gap-2">
            <Palette className="w-5 h-5 text-ui-accent-hover" aria-hidden="true" />
            <h2 className="font-semibold text-lg">Theme Customizer</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close theme customizer"
            className="p-1.5 rounded-full hover:bg-ui-elevated text-ui-muted hover:text-ui-text cursor-pointer transition-colors"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        {/* Portfolio Layout Selector */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center gap-1.5">
            <LayoutGrid className="w-4 h-4 text-ui-accent-hover" aria-hidden="true" />
            <span className="text-sm font-medium">Portfolio Layout</span>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {LAYOUT_OPTIONS.map((option) => {
              const active = template === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeTemplate(option.id)}
                  className={`text-left px-3 py-2 rounded-lg border text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-ui-accent-soft text-ui-text border-ui-accent'
                      : 'bg-ui-elevated text-ui-muted border-ui-border hover:text-ui-text hover:bg-ui-hover'
                  }`}
                >
                  <p className="font-semibold truncate">{option.label}</p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Opacity Controls */}
        <div className="flex flex-col gap-3 p-3.5 rounded-lg bg-ui-elevated border border-ui-border">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Sliders className="w-4 h-4 text-ui-accent-hover" aria-hidden="true" />
              <span className="text-sm font-medium">Opacity Controls</span>
            </div>
            {hasCustomOpacity && (
              <button
                type="button"
                onClick={() =>
                  onChangeOpacity({
                    cardOpacity: 100,
                    accentOpacity: 100,
                    imageOpacity: 100,
                  })
                }
                className="inline-flex items-center gap-1 text-[11px] font-medium text-ui-accent-text hover:underline cursor-pointer"
              >
                <RotateCcw className="w-3 h-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          <label className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ui-muted font-medium">Card Opacity</span>
              <span className="font-mono tabular-nums text-ui-text">{cardOpacity}%</span>
            </div>
            <input
              type="range"
              min={30}
              max={100}
              value={cardOpacity}
              onChange={(e) => onChangeOpacity({ cardOpacity: Number(e.target.value) })}
              className="w-full accent-ui-accent cursor-pointer h-1.5"
            />
          </label>

          <label className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ui-muted font-medium">Accent &amp; Button Opacity</span>
              <span className="font-mono tabular-nums text-ui-text">{accentOpacity}%</span>
            </div>
            <input
              type="range"
              min={25}
              max={100}
              value={accentOpacity}
              onChange={(e) => onChangeOpacity({ accentOpacity: Number(e.target.value) })}
              className="w-full accent-ui-accent cursor-pointer h-1.5"
            />
          </label>

          <label className="flex flex-col gap-1">
            <div className="flex items-center justify-between text-xs">
              <span className="text-ui-muted font-medium">Image Opacity</span>
              <span className="font-mono tabular-nums text-ui-text">{imageOpacity}%</span>
            </div>
            <input
              type="range"
              min={25}
              max={100}
              value={imageOpacity}
              onChange={(e) => onChangeOpacity({ imageOpacity: Number(e.target.value) })}
              className="w-full accent-ui-accent cursor-pointer h-1.5"
            />
          </label>
        </div>

        {/* Accent Color Picker (15 Colors) */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Accent Color</span>
            <span className="text-[11px] font-mono text-ui-muted uppercase">{accentColor}</span>
          </div>
          <div className="grid grid-cols-5 gap-2">
            {ACCENT_PRESETS.map((preset) => {
              const selected = accentColor.toLowerCase() === preset.hex.toLowerCase();
              return (
                <button
                  key={preset.hex}
                  type="button"
                  onClick={() => onChangeAccent(preset.hex)}
                  aria-label={preset.label}
                  title={preset.label}
                  style={{ backgroundColor: preset.hex }}
                  className={`h-9 rounded-md transition-transform cursor-pointer flex items-center justify-center ${
                    selected
                      ? 'ring-2 ring-offset-2 ring-offset-ui-surface ring-ui-text scale-[1.05]'
                      : 'border border-white/10 hover:scale-[1.04]'
                  }`}
                >
                  {selected && <Check className="w-4 h-4 text-white drop-shadow" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
          <label className="flex items-center gap-2.5 mt-1">
            <span className="text-xs text-ui-muted whitespace-nowrap">Custom Hex:</span>
            <input
              type="color"
              value={/^#[0-9A-Fa-f]{6}$/.test(accentColor) ? accentColor : '#DC2626'}
              onChange={(e) => onChangeAccent(e.target.value)}
              aria-label="Pick custom accent color"
              className="w-9 h-9 rounded-md border border-ui-border bg-transparent cursor-pointer shrink-0 p-0.5"
            />
            <input
              type="text"
              value={accentColor}
              onChange={(e) => onChangeAccent(e.target.value)}
              placeholder="#DC2626"
              className="flex-1 rounded-md border border-ui-border bg-ui-bg px-2.5 py-1.5 font-mono text-xs text-ui-text"
            />
          </label>
        </div>

        {/* Preview Mode: Light / Dark */}
        <div className="flex flex-col gap-2.5">
          <span className="text-sm font-medium">Preview Mode</span>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => onChangeMode('light')}
              className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                mode === 'light'
                  ? 'bg-ui-accent-soft text-ui-text border-ui-accent'
                  : 'bg-ui-elevated text-ui-muted border-ui-border hover:text-ui-text'
              }`}
            >
              <Sun className="w-4 h-4" aria-hidden="true" />
              <span>Light</span>
            </button>
            <button
              type="button"
              onClick={() => onChangeMode('dark')}
              className={`flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md text-xs font-medium border transition-colors cursor-pointer ${
                mode === 'dark'
                  ? 'bg-ui-accent-soft text-ui-text border-ui-accent'
                  : 'bg-ui-elevated text-ui-muted border-ui-border hover:text-ui-text'
              }`}
            >
              <Moon className="w-4 h-4" aria-hidden="true" />
              <span>Dark</span>
            </button>
          </div>
        </div>

        {/* Typography (10 Fonts) */}
        <div className="flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Typography</span>
            <span className="text-[11px] text-ui-muted">{FONT_OPTIONS.length} fonts</span>
          </div>
          <div className="flex flex-col gap-1.5">
            {FONT_OPTIONS.map((option) => {
              const active = font === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  onClick={() => onChangeFont(option.value)}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-md text-xs border transition-colors cursor-pointer ${
                    active
                      ? 'bg-ui-accent-soft text-ui-text border-ui-accent'
                      : 'bg-ui-elevated text-ui-muted border-ui-border hover:text-ui-text hover:bg-ui-hover'
                  }`}
                >
                  <div className="flex flex-col items-start gap-0.5">
                    <span
                      style={{ fontFamily: `"${option.value}", sans-serif` }}
                      className="text-sm font-semibold text-ui-text leading-tight"
                    >
                      {option.label}
                    </span>
                    <span className="text-[11px] text-ui-muted">{option.tag}</span>
                  </div>
                  {active && <Check className="w-4 h-4 text-ui-accent-hover shrink-0" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto pt-4 border-t border-ui-border">
          <button
            type="button"
            onClick={onClose}
            className="w-full py-2.5 rounded-full bg-ui-accent text-white text-xs font-medium hover:bg-ui-accent-hover transition-colors cursor-pointer"
          >
            Done
          </button>
        </div>
      </aside>
    </div>
  );
}
