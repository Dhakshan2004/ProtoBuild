/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useRef, useState } from 'react';
import { Header } from './components/Header';
import { EditorPanel, SKILL_ICON_BY_CAT } from './components/EditorPanel';
import { PreviewCanvas } from './components/PreviewCanvas';
import { ThemeDrawer } from './components/ThemeDrawer';
import { ExportModal } from './components/ExportModal';
import { ProjectModal } from './components/ProjectModal';
import { Toast } from './components/Toast';
import { createCloneDefault, LAYOUT_OPTIONS, PROJECT_WEB_IMG } from './data/defaultPortfolio';
import { buildStandaloneHtml } from './utils/exportHtml';
import { buildPortfolioSlug, loadPortfolioState, savePortfolioState } from './utils/storage';
import type {
  EditorTab,
  ExperienceItem,
  FontOption,
  PortfolioData,
  ProjectItem,
  SkillCategory,
  TemplateId,
  ThemeMode,
  ToastState,
  ToneOption,
  ViewportMode,
  ViewMode,
} from './types/portfolio';

export default function App() {
  const [data, setData] = useState<PortfolioData>(() => loadPortfolioState());
  const [themeOpen, setThemeOpen] = useState(false);
  const [exportOpen, setExportOpen] = useState(false);
  const [exportedHtml, setExportedHtml] = useState('');
  const [mobilePane, setMobilePane] = useState<'editor' | 'preview'>('editor');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [enhancingKey, setEnhancingKey] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastState | null>(null);

  const renderRootRef = useRef<HTMLDivElement | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback(
    (message: string, variant: ToastState['variant'] = 'success') => {
      setToast({ message, variant });
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
      }, 3200);
    },
    []
  );

  useEffect(() => {
    savePortfolioState(data);
  }, [data]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const updateSettings = (patch: Partial<PortfolioData['settings']>) => {
    setData((prev) => ({
      ...prev,
      settings: { ...prev.settings, ...patch },
    }));
  };

  const handleChangeView = (viewMode: ViewMode) => {
    updateSettings({ viewMode });
    if (viewMode !== 'editor') {
      setMobilePane('preview');
    }
  };

  const handleChangeTemplate = (template: TemplateId) => {
    updateSettings({ template });
  };

  const handleChangeViewport = (viewport: ViewportMode) => {
    updateSettings({ viewport });
  };

  const handleChangeEditorTab = (editorTab: EditorTab) => {
    updateSettings({ editorTab });
  };

  const handleUpdateProfile = (patch: Partial<PortfolioData['profile']>) => {
    setData((prev) => ({
      ...prev,
      profile: { ...prev.profile, ...patch },
    }));
  };

  const handleUpdateSocial = (
    field: keyof PortfolioData['profile']['socials'],
    value: string
  ) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        socials: { ...prev.profile.socials, [field]: value },
      },
    }));
  };

  const handleUpdateStat = (index: number, patch: { value?: string; label?: string }) => {
    setData((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        stats: prev.profile.stats.map((st, idx) =>
          idx === index ? { ...st, ...patch } : st
        ),
      },
    }));
  };

  const handleAddSkill = (name: string, category: SkillCategory, level: number) => {
    setData((prev) => ({
      ...prev,
      skills: [
        ...prev.skills,
        {
          id: `s${Date.now()}`,
          name,
          category,
          level,
          icon: SKILL_ICON_BY_CAT[category] || 'code',
        },
      ],
    }));
  };

  const handleUpdateSkill = (
    id: string,
    patch: { level?: number; category?: SkillCategory; name?: string }
  ) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.map((skill) => {
        if (skill.id !== id) return skill;
        const nextCat = patch.category ?? skill.category;
        return {
          ...skill,
          ...patch,
          icon: patch.category ? SKILL_ICON_BY_CAT[nextCat] : skill.icon,
        };
      }),
    }));
  };

  const handleDeleteSkill = (id: string) => {
    setData((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const handleAddProject = () => {
    setData((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `p${Date.now()}`,
          title: 'New Portfolio Project',
          subtitle: 'Web Application',
          description:
            'Describe the problem solved, architecture, and measurable outcomes.',
          techStack: ['React', 'Tailwind CSS'],
          liveUrl: '',
          githubUrl: '',
          imageUrl: PROJECT_WEB_IMG,
        },
      ],
    }));
  };

  const handleUpdateProject = (id: string, patch: Partial<ProjectItem>) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.map((p) => (p.id === id ? { ...p, ...patch } : p)),
    }));
  };

  const handleDeleteProject = (id: string) => {
    setData((prev) => ({
      ...prev,
      projects: prev.projects.filter((p) => p.id !== id),
    }));
  };

  const handleMoveProject = (index: number, dir: -1 | 1) => {
    setData((prev) => {
      const nextIndex = index + dir;
      if (nextIndex < 0 || nextIndex >= prev.projects.length) return prev;
      const updated = [...prev.projects];
      [updated[index], updated[nextIndex]] = [updated[nextIndex], updated[index]];
      return { ...prev, projects: updated };
    });
  };

  const handleAddExperience = () => {
    setData((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        {
          id: `e${Date.now()}`,
          role: 'Software Engineer',
          company: 'Tech Studio',
          duration: '2025 — Present',
          description: 'Built scalable user interfaces and APIs.',
        },
      ],
    }));
  };

  const handleUpdateExperience = (id: string, patch: Partial<ExperienceItem>) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  const handleDeleteExperience = (id: string) => {
    setData((prev) => ({
      ...prev,
      experience: prev.experience.filter((e) => e.id !== id),
    }));
  };

  const handleToggleSection = (id: string) => {
    setData((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, visible: !s.visible } : s)),
    }));
  };

  const reorderArray = <T,>(arr: T[], fromIndex: number, toIndex: number): T[] => {
    if (
      fromIndex === toIndex ||
      fromIndex < 0 ||
      toIndex < 0 ||
      fromIndex >= arr.length ||
      toIndex >= arr.length
    ) {
      return arr;
    }
    const next = [...arr];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    return next;
  };

  const handleReorderSkills = (fromIndex: number, toIndex: number) => {
    setData((prev) => ({ ...prev, skills: reorderArray(prev.skills, fromIndex, toIndex) }));
  };

  const handleReorderProjects = (fromIndex: number, toIndex: number) => {
    setData((prev) => ({ ...prev, projects: reorderArray(prev.projects, fromIndex, toIndex) }));
  };

  const handleReorderExperience = (fromIndex: number, toIndex: number) => {
    setData((prev) => ({
      ...prev,
      experience: reorderArray(prev.experience, fromIndex, toIndex),
    }));
  };

  const handleReorderSections = (fromIndex: number, toIndex: number) => {
    setData((prev) => ({ ...prev, sections: reorderArray(prev.sections, fromIndex, toIndex) }));
  };

  const handleMoveSection = (index: number, dir: -1 | 1) => {
    setData((prev) => {
      const nextIndex = index + dir;
      if (nextIndex < 0 || nextIndex >= prev.sections.length) return prev;
      const updated = [...prev.sections];
      [updated[index], updated[nextIndex]] = [updated[nextIndex], updated[index]];
      return { ...prev, sections: updated };
    });
  };

  const handleEnhanceText = async (
    targetKey: string,
    text: string,
    tone: ToneOption,
    kind: 'bio' | 'aboutBio' | 'project' | 'experience',
    apply: (newText: string) => void
  ) => {
    if (!text.trim()) {
      showToast('Add some text before enhancing.', 'error');
      return;
    }

    setEnhancingKey(targetKey);
    showToast(`Enhancing copy (${tone})...`, 'info');
    try {
      const response = await fetch('/api/enhance', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text, tone, kind }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        enhancedText?: string;
        error?: string;
      };

      if (!response.ok || !payload.enhancedText) {
        showToast(payload.error || 'Could not enhance copy. Please try again.', 'error');
        return;
      }

      apply(payload.enhancedText);
      showToast(`Updated with ${tone} tone`, 'success');
    } catch {
      showToast('Network error while contacting AI enhancer.', 'error');
    } finally {
      setEnhancingKey(null);
    }
  };

  const handleResetDemo = () => {
    setData(createCloneDefault());
    setMobilePane('editor');
    showToast('Demo data restored', 'success');
  };

  const handleExportHtml = () => {
    const markup = renderRootRef.current?.innerHTML ?? '';
    setExportedHtml(buildStandaloneHtml(data, markup));
    setExportOpen(true);
  };

  const handlePublish = () => {
    savePortfolioState(data);
    updateSettings({ viewMode: 'published' });
    setMobilePane('preview');
    showToast('Portfolio saved and published', 'success');
  };

  const handleSavePdf = () => {
    window.print();
  };

  const slug = buildPortfolioSlug(data.profile.firstName, data.profile.lastName);
  const showEditor = data.settings.viewMode === 'editor';

  return (
    <div className="min-h-screen flex flex-col red-gradient-bg text-ui-text font-body">
      <Header
        viewMode={data.settings.viewMode}
        template={data.settings.template}
        onChangeView={handleChangeView}
        onChangeTemplate={handleChangeTemplate}
        onOpenTheme={() => setThemeOpen(true)}
        onResetDemo={handleResetDemo}
        onExportHtml={handleExportHtml}
        onPublish={handlePublish}
      />

      {/* Mobile Editor / Preview Toggle Bar */}
      {showEditor && (
        <div className="no-print lg:hidden red-gradient-panel border-b border-ui-border px-4 py-2 flex items-center justify-between gap-2">
          <div className="inline-flex items-center gap-1 p-1 rounded-full bg-ui-bg border border-ui-border">
            <button
              type="button"
              onClick={() => setMobilePane('editor')}
              className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                mobilePane === 'editor'
                  ? 'bg-ui-accent text-white'
                  : 'text-ui-muted'
              }`}
            >
              Edit Form
            </button>
            <button
              type="button"
              onClick={() => setMobilePane('preview')}
              className={`px-3 py-1 rounded-full text-xs font-medium cursor-pointer transition-colors ${
                mobilePane === 'preview'
                  ? 'bg-ui-accent text-white'
                  : 'text-ui-muted'
              }`}
            >
              Live Canvas
            </button>
          </div>
          <select
            value={data.settings.template}
            aria-label="Select template"
            onChange={(e) => handleChangeTemplate(e.target.value as TemplateId)}
            className="rounded-full border border-ui-border bg-ui-elevated px-3 py-1 text-xs font-medium text-ui-text"
          >
            {LAYOUT_OPTIONS.map((opt) => (
              <option key={opt.id} value={opt.id}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* Main Split Workspace */}
      <main id="workspace-root" className="flex-1 flex flex-col lg:flex-row max-w-[1600px] w-full mx-auto">
        {showEditor && (
          <EditorPanel
            data={data}
            hiddenOnMobile={mobilePane !== 'editor'}
            onChangeTab={handleChangeEditorTab}
            onChangeTemplate={handleChangeTemplate}
            onUpdateProfile={handleUpdateProfile}
            onUpdateSocial={handleUpdateSocial}
            onUpdateStat={handleUpdateStat}
            onAddSkill={handleAddSkill}
            onUpdateSkill={handleUpdateSkill}
            onDeleteSkill={handleDeleteSkill}
            onReorderSkills={handleReorderSkills}
            onAddProject={handleAddProject}
            onUpdateProject={handleUpdateProject}
            onDeleteProject={handleDeleteProject}
            onMoveProject={handleMoveProject}
            onReorderProjects={handleReorderProjects}
            onAddExperience={handleAddExperience}
            onUpdateExperience={handleUpdateExperience}
            onDeleteExperience={handleDeleteExperience}
            onReorderExperience={handleReorderExperience}
            onToggleSection={handleToggleSection}
            onMoveSection={handleMoveSection}
            onReorderSections={handleReorderSections}
            onImageError={(msg) => showToast(msg, 'error')}
            onEnhanceText={handleEnhanceText}
            enhancingKey={enhancingKey}
          />
        )}

        <PreviewCanvas
          data={data}
          hiddenOnMobile={showEditor && mobilePane !== 'preview'}
          renderRootRef={renderRootRef}
          onChangeTemplate={handleChangeTemplate}
          onChangeViewport={handleChangeViewport}
          onBackToEditor={() => handleChangeView('editor')}
          onSavePdf={handleSavePdf}
          onSelectProject={setSelectedProject}
        />
      </main>

      <ThemeDrawer
        open={themeOpen}
        template={data.settings.template}
        accentColor={data.settings.accentColor}
        mode={data.settings.mode}
        font={data.settings.font}
        cardOpacity={data.settings.cardOpacity ?? 100}
        accentOpacity={data.settings.accentOpacity ?? 100}
        imageOpacity={data.settings.imageOpacity ?? 100}
        onClose={() => setThemeOpen(false)}
        onChangeTemplate={handleChangeTemplate}
        onChangeAccent={(accentColor) => updateSettings({ accentColor })}
        onChangeMode={(mode: ThemeMode) => updateSettings({ mode })}
        onChangeFont={(font: FontOption) => updateSettings({ font })}
        onChangeOpacity={(patch) => updateSettings(patch)}
      />

      <ExportModal
        open={exportOpen}
        html={exportedHtml}
        fileName={`${slug}-portfolio.html`}
        onClose={() => setExportOpen(false)}
        onCopied={() => showToast('Standalone HTML copied', 'success')}
      />

      <ProjectModal
        project={selectedProject}
        accentColor={data.settings.accentColor}
        isDark={data.settings.mode === 'dark'}
        onClose={() => setSelectedProject(null)}
      />

      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
