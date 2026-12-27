import { useState, type DragEvent } from 'react';
import {
  User,
  Wrench,
  FolderOpen,
  Briefcase,
  Layers,
  Sparkles,
  Trash2,
  Plus,
  ArrowUp,
  ArrowDown,
  Eye,
  EyeOff,
  Loader2,
  Check,
  GripVertical,
  Upload,
} from 'lucide-react';
import { AVATAR_PRESETS, LAYOUT_OPTIONS, PROJECT_IMAGE_PRESETS } from '../data/defaultPortfolio';
import type {
  EditorTab,
  ExperienceItem,
  PortfolioData,
  ProjectItem,
  SkillCategory,
  SkillIconKey,
  TemplateId,
  ToneOption,
} from '../types/portfolio';
import { SafeImage } from './SafeImage';

interface EditorPanelProps {
  data: PortfolioData;
  hiddenOnMobile?: boolean;
  onChangeTab: (tab: EditorTab) => void;
  onChangeTemplate: (template: TemplateId) => void;
  onUpdateProfile: (patch: Partial<PortfolioData['profile']>) => void;
  onUpdateSocial: (field: keyof PortfolioData['profile']['socials'], value: string) => void;
  onUpdateStat: (index: number, patch: { value?: string; label?: string }) => void;
  onAddSkill: (name: string, category: SkillCategory, level: number) => void;
  onUpdateSkill: (id: string, patch: { level?: number; category?: SkillCategory; name?: string }) => void;
  onDeleteSkill: (id: string) => void;
  onReorderSkills: (fromIndex: number, toIndex: number) => void;
  onAddProject: () => void;
  onUpdateProject: (id: string, patch: Partial<ProjectItem>) => void;
  onDeleteProject: (id: string) => void;
  onMoveProject: (index: number, dir: -1 | 1) => void;
  onReorderProjects: (fromIndex: number, toIndex: number) => void;
  onAddExperience: () => void;
  onUpdateExperience: (id: string, patch: Partial<ExperienceItem>) => void;
  onDeleteExperience: (id: string) => void;
  onReorderExperience: (fromIndex: number, toIndex: number) => void;
  onToggleSection: (id: string) => void;
  onMoveSection: (index: number, dir: -1 | 1) => void;
  onReorderSections: (fromIndex: number, toIndex: number) => void;
  onImageError: (msg: string) => void;
  onEnhanceText: (
    targetKey: string,
    text: string,
    tone: ToneOption,
    kind: 'bio' | 'aboutBio' | 'project' | 'experience',
    apply: (newText: string) => void
  ) => Promise<void>;
  enhancingKey: string | null;
}

const EDITOR_TABS: { id: EditorTab; label: string; Icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'profile', label: 'Profile', Icon: User },
  { id: 'skills', label: 'Skills', Icon: Wrench },
  { id: 'projects', label: 'Projects', Icon: FolderOpen },
  { id: 'experience', label: 'Experience', Icon: Briefcase },
  { id: 'sections', label: 'Sections', Icon: Layers },
];

const TONES: ToneOption[] = ['Professional', 'Concise', 'Impact-Focused'];

const SKILL_ICON_BY_CAT: Record<SkillCategory, SkillIconKey> = {
  Frontend: 'code',
  Design: 'design_services',
  Backend: 'dns',
  Tools: 'bolt',
};

const inputCls =
  'rounded-md border border-ui-border bg-ui-bg px-3 py-2 text-sm text-ui-text placeholder:text-ui-muted/60 focus:outline-none focus:ring-2 focus:ring-ui-accent/35 focus:border-ui-accent';
const inputSmCls =
  'rounded-md border border-ui-border bg-ui-bg px-2.5 py-1.5 text-xs text-ui-text placeholder:text-ui-muted/60 focus:outline-none focus:ring-2 focus:ring-ui-accent/35 focus:border-ui-accent';

type DragListKind = 'skills' | 'projects' | 'experience' | 'sections';

export function EditorPanel({
  data,
  hiddenOnMobile = false,
  onChangeTab,
  onChangeTemplate,
  onUpdateProfile,
  onUpdateSocial,
  onUpdateStat,
  onAddSkill,
  onUpdateSkill,
  onDeleteSkill,
  onReorderSkills,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onMoveProject,
  onReorderProjects,
  onAddExperience,
  onUpdateExperience,
  onDeleteExperience,
  onReorderExperience,
  onToggleSection,
  onMoveSection,
  onReorderSections,
  onImageError,
  onEnhanceText,
  enhancingKey,
}: EditorPanelProps) {
  const [openAiKey, setOpenAiKey] = useState<string | null>(null);
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<SkillCategory>('Frontend');

  // Drag & Drop state for list reordering
  const [dragging, setDragging] = useState<{ kind: DragListKind; index: number } | null>(null);
  const [dragOver, setDragOver] = useState<{ kind: DragListKind; index: number } | null>(null);
  const [dropZoneActive, setDropZoneActive] = useState<string | null>(null);

  const tab = data.settings.editorTab;
  const p = data.profile;

  const handleSkillSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newSkillName.trim();
    if (!trimmed) return;
    onAddSkill(trimmed, newSkillCat, 88);
    setNewSkillName('');
  };

  const triggerEnhance = async (
    key: string,
    text: string,
    tone: ToneOption,
    kind: 'bio' | 'aboutBio' | 'project' | 'experience',
    apply: (newText: string) => void
  ) => {
    setOpenAiKey(null);
    await onEnhanceText(key, text, tone, kind, apply);
  };

  const handleListDragStart = (kind: DragListKind, index: number) => (e: DragEvent) => {
    setDragging({ kind, index });
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/plain', `${kind}:${index}`);
  };

  const handleListDragOver = (kind: DragListKind, index: number) => (e: DragEvent) => {
    if (!dragging || dragging.kind !== kind) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    if (dragOver?.kind !== kind || dragOver?.index !== index) {
      setDragOver({ kind, index });
    }
  };

  const handleListDrop = (kind: DragListKind, toIndex: number) => (e: DragEvent) => {
    e.preventDefault();
    if (!dragging || dragging.kind !== kind) {
      setDragging(null);
      setDragOver(null);
      return;
    }
    const fromIndex = dragging.index;
    setDragging(null);
    setDragOver(null);
    if (fromIndex === toIndex) return;
    if (kind === 'skills') onReorderSkills(fromIndex, toIndex);
    else if (kind === 'projects') onReorderProjects(fromIndex, toIndex);
    else if (kind === 'experience') onReorderExperience(fromIndex, toIndex);
    else if (kind === 'sections') onReorderSections(fromIndex, toIndex);
  };

  const handleListDragEnd = () => {
    setDragging(null);
    setDragOver(null);
  };

  const handleImageFile = (file: File | undefined, onLoad: (dataUrl: string) => void) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      onImageError('Please drop or select a valid image file.');
      return;
    }
    if (file.size > 1_800_000) {
      onImageError('Image is larger than 1.8 MB. Please choose a smaller image.');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onLoad(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const dragItemClasses = (kind: DragListKind, index: number) => {
    const isDragged = dragging?.kind === kind && dragging.index === index;
    const isTarget = dragOver?.kind === kind && dragOver.index === index && dragging?.index !== index;
    return `${isDragged ? 'opacity-45 scale-[0.98]' : ''} ${
      isTarget ? 'border-ui-accent ring-2 ring-ui-accent/25' : 'border-ui-border'
    } transition-all duration-150`;
  };

  return (
    <aside
      id="editor-panel"
      className={`no-print w-full lg:w-[430px] xl:w-[460px] shrink-0 red-gradient-panel backdrop-blur-md border-r border-ui-border flex flex-col lg:h-[calc(100vh-57px)] lg:sticky lg:top-[57px] ${
        hiddenOnMobile ? 'hidden lg:flex' : 'flex'
      }`}
    >
      {/* Editor Section Tabs */}
      <nav
        aria-label="Editor sections"
        className="px-4 py-2.5 border-b border-ui-border flex items-center gap-1.5 overflow-x-auto preview-scroll shrink-0"
      >
        {EDITOR_TABS.map(({ id, label, Icon }) => {
          const active = tab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => onChangeTab(id)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium shrink-0 whitespace-nowrap transition-colors cursor-pointer ${
                active
                  ? 'bg-ui-accent text-white'
                  : 'text-ui-muted hover:bg-ui-elevated hover:text-ui-text'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{label}</span>
            </button>
          );
        })}
      </nav>

      {/* Scrollable Editor Body */}
      <div className="p-5 flex-1 overflow-y-auto preview-scroll flex flex-col gap-5">
        {tab === 'profile' && (
          <div className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-ui-text">First Name</span>
                <input
                  type="text"
                  value={p.firstName}
                  onChange={(e) => onUpdateProfile({ firstName: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-ui-text">Last Name</span>
                <input
                  type="text"
                  value={p.lastName}
                  onChange={(e) => onUpdateProfile({ lastName: e.target.value })}
                  className={inputCls}
                />
              </label>
            </div>

            <label className="flex flex-col gap-1">
              <span className="text-xs font-medium text-ui-text">Professional Headline</span>
              <input
                type="text"
                value={p.headline}
                onChange={(e) => onUpdateProfile({ headline: e.target.value })}
                className={inputCls}
              />
            </label>

            {/* Short Bio + Enhance with AI */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ui-text">Short Bio</span>
                <button
                  type="button"
                  disabled={enhancingKey === 'bio'}
                  onClick={() => setOpenAiKey(openAiKey === 'bio' ? null : 'bio')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ui-accent-soft text-ui-accent-text border border-ui-accent/40 text-[11px] font-medium hover:bg-ui-accent hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {enhancingKey === 'bio' ? (
                    <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                  )}
                  <span>{enhancingKey === 'bio' ? 'Enhancing...' : 'Enhance with AI'}</span>
                </button>
              </div>
              <textarea
                rows={3}
                value={p.bio}
                onChange={(e) => onUpdateProfile({ bio: e.target.value })}
                className={`${inputCls} leading-relaxed`}
              />
              {openAiKey === 'bio' && (
                <div className="rounded-md bg-ui-elevated border border-ui-accent/40 shadow-sm p-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-medium text-ui-muted mr-1">Tone:</span>
                  {TONES.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() =>
                        triggerEnhance('bio', p.bio, tone, 'bio', (newText) =>
                          onUpdateProfile({ bio: newText })
                        )
                      }
                      className="px-2.5 py-1 rounded-full bg-ui-bg hover:bg-ui-accent hover:text-white text-[11px] font-medium text-ui-text transition-colors cursor-pointer"
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* About Bio + Enhance with AI */}
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-ui-text">About Summary</span>
                <button
                  type="button"
                  disabled={enhancingKey === 'aboutBio'}
                  onClick={() => setOpenAiKey(openAiKey === 'aboutBio' ? null : 'aboutBio')}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ui-accent-soft text-ui-accent-text border border-ui-accent/40 text-[11px] font-medium hover:bg-ui-accent hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {enhancingKey === 'aboutBio' ? (
                    <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                  ) : (
                    <Sparkles className="w-3 h-3" aria-hidden="true" />
                  )}
                  <span>{enhancingKey === 'aboutBio' ? 'Enhancing...' : 'Enhance with AI'}</span>
                </button>
              </div>
              <textarea
                rows={3}
                value={p.aboutBio}
                onChange={(e) => onUpdateProfile({ aboutBio: e.target.value })}
                className={`${inputCls} leading-relaxed`}
              />
              {openAiKey === 'aboutBio' && (
                <div className="rounded-md bg-ui-elevated border border-ui-accent/40 shadow-sm p-2 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px] font-medium text-ui-muted mr-1">Tone:</span>
                  {TONES.map((tone) => (
                    <button
                      key={tone}
                      type="button"
                      onClick={() =>
                        triggerEnhance('aboutBio', p.aboutBio, tone, 'aboutBio', (newText) =>
                          onUpdateProfile({ aboutBio: newText })
                        )
                      }
                      className="px-2.5 py-1 rounded-full bg-ui-bg hover:bg-ui-accent hover:text-white text-[11px] font-medium text-ui-text transition-colors cursor-pointer"
                    >
                      {tone}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-ui-text">Location</span>
                <input
                  type="text"
                  value={p.location}
                  onChange={(e) => onUpdateProfile({ location: e.target.value })}
                  className={inputCls}
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-xs font-medium text-ui-text">Email</span>
                <input
                  type="email"
                  value={p.email}
                  onChange={(e) => onUpdateProfile({ email: e.target.value })}
                  className={inputCls}
                />
              </label>
            </div>

            {/* Avatar Picker + Drag & Drop Upload */}
            <div className="flex flex-col gap-2">
              <span className="text-xs font-medium text-ui-text">Avatar Picker</span>
              <div className="flex flex-wrap items-center gap-2">
                {AVATAR_PRESETS.map((av) => {
                  const selected = p.avatarUrl === av.url;
                  return (
                    <button
                      key={av.label}
                      type="button"
                      onClick={() => onUpdateProfile({ avatarUrl: av.url, aboutImageUrl: av.url })}
                      className={`flex items-center gap-2 px-2.5 py-1.5 rounded-full border text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'border-ui-accent bg-ui-accent-soft text-ui-text'
                          : 'border-ui-border bg-ui-elevated text-ui-muted hover:text-ui-text'
                      }`}
                    >
                      <SafeImage
                        src={av.url}
                        alt={av.label}
                        className="w-6 h-6 rounded-full object-cover"
                      />
                      <span>{av.label}</span>
                    </button>
                  );
                })}
              </div>

              <label
                onDragOver={(e) => {
                  e.preventDefault();
                  setDropZoneActive('avatar');
                }}
                onDragLeave={() => setDropZoneActive(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDropZoneActive(null);
                  handleImageFile(e.dataTransfer.files?.[0], (url) =>
                    onUpdateProfile({ avatarUrl: url, aboutImageUrl: url })
                  );
                }}
                className={`flex items-center justify-center gap-2 px-3 py-2.5 rounded-md border border-dashed text-xs font-medium cursor-pointer transition-colors ${
                  dropZoneActive === 'avatar'
                    ? 'border-ui-accent bg-ui-accent-soft text-ui-accent-text'
                    : 'border-ui-border bg-ui-bg text-ui-muted hover:border-ui-accent/60 hover:text-ui-text'
                }`}
              >
                <Upload className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Drop avatar image here or click to upload</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    handleImageFile(e.target.files?.[0], (url) =>
                      onUpdateProfile({ avatarUrl: url, aboutImageUrl: url })
                    )
                  }
                />
              </label>

              <input
                type="url"
                value={p.avatarUrl}
                onChange={(e) => onUpdateProfile({ avatarUrl: e.target.value })}
                placeholder="Or paste custom avatar URL"
                aria-label="Custom avatar URL"
                className={inputSmCls}
              />
            </div>

            {/* Highlight Stats */}
            <div className="pt-3 border-t border-ui-border flex flex-col gap-2">
              <span className="text-sm font-semibold text-ui-text">Key Metrics</span>
              <div className="flex flex-col gap-2">
                {p.stats.map((st, idx) => (
                  <div key={idx} className="grid grid-cols-3 gap-2">
                    <input
                      type="text"
                      value={st.value}
                      aria-label={`Metric ${idx + 1} value`}
                      onChange={(e) => onUpdateStat(idx, { value: e.target.value })}
                      className={`${inputSmCls} font-semibold tabular-nums`}
                    />
                    <input
                      type="text"
                      value={st.label}
                      aria-label={`Metric ${idx + 1} label`}
                      onChange={(e) => onUpdateStat(idx, { label: e.target.value })}
                      className={`col-span-2 ${inputSmCls}`}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-3 border-t border-ui-border flex flex-col gap-2">
              <span className="text-sm font-semibold text-ui-text">Social Links</span>
              <input
                type="url"
                placeholder="GitHub URL"
                value={p.socials.github}
                onChange={(e) => onUpdateSocial('github', e.target.value)}
                className={inputSmCls}
              />
              <input
                type="url"
                placeholder="LinkedIn URL"
                value={p.socials.linkedin}
                onChange={(e) => onUpdateSocial('linkedin', e.target.value)}
                className={inputSmCls}
              />
              <input
                type="url"
                placeholder="Website URL"
                value={p.socials.website}
                onChange={(e) => onUpdateSocial('website', e.target.value)}
                className={inputSmCls}
              />
              <input
                type="url"
                placeholder="X / Twitter URL"
                value={p.socials.twitter}
                onChange={(e) => onUpdateSocial('twitter', e.target.value)}
                className={inputSmCls}
              />
            </div>
          </div>
        )}

        {tab === 'skills' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-semibold text-ui-text">Skills &amp; Proficiency</h3>
                <p className="text-[11px] text-ui-muted">Drag handles to reorder skills</p>
              </div>
              <span className="text-xs text-ui-muted tabular-nums">{data.skills.length} skills</span>
            </div>

            <form onSubmit={handleSkillSubmit} className="flex gap-1.5">
              <input
                type="text"
                value={newSkillName}
                onChange={(e) => setNewSkillName(e.target.value)}
                placeholder="Add skill (e.g. GraphQL)"
                className={`flex-1 min-w-0 ${inputSmCls}`}
              />
              <select
                value={newSkillCat}
                onChange={(e) => setNewSkillCat(e.target.value as SkillCategory)}
                aria-label="Skill category"
                className={inputSmCls}
              >
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Design">Design</option>
                <option value="Tools">Tools</option>
              </select>
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-md bg-ui-accent text-white text-xs font-medium hover:bg-ui-accent-hover transition-colors cursor-pointer shrink-0"
              >
                Add
              </button>
            </form>

            <div className="flex flex-col gap-2.5">
              {data.skills.map((skill, idx) => (
                <div
                  key={skill.id}
                  draggable
                  onDragStart={handleListDragStart('skills', idx)}
                  onDragOver={handleListDragOver('skills', idx)}
                  onDrop={handleListDrop('skills', idx)}
                  onDragEnd={handleListDragEnd}
                  className={`p-3 rounded-md bg-ui-elevated border flex flex-col gap-2 cursor-grab active:cursor-grabbing ${dragItemClasses(
                    'skills',
                    idx
                  )}`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <GripVertical className="w-4 h-4 text-ui-muted shrink-0" aria-hidden="true" />
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-semibold text-ui-text truncate">{skill.name}</p>
                      <p className="text-[11px] text-ui-muted">
                        {skill.category} · <span className="tabular-nums">{skill.level}%</span>
                      </p>
                    </div>
                    <select
                      value={skill.category}
                      aria-label={`Category for ${skill.name}`}
                      onChange={(e) =>
                        onUpdateSkill(skill.id, {
                          category: e.target.value as SkillCategory,
                          name: skill.name,
                        })
                      }
                      className="rounded border border-ui-border bg-ui-bg px-1.5 py-1 text-[11px] text-ui-text"
                    >
                      <option value="Frontend">Frontend</option>
                      <option value="Backend">Backend</option>
                      <option value="Design">Design</option>
                      <option value="Tools">Tools</option>
                    </select>
                    <button
                      type="button"
                      onClick={() => onDeleteSkill(skill.id)}
                      aria-label={`Remove ${skill.name}`}
                      className="p-1.5 rounded-full text-ui-muted hover:text-ui-accent-hover hover:bg-ui-bg transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={100}
                    value={skill.level}
                    aria-label={`${skill.name} proficiency`}
                    onChange={(e) => onUpdateSkill(skill.id, { level: Number(e.target.value) })}
                    className="w-full accent-ui-accent cursor-pointer h-1.5"
                  />
                </div>
              ))}
              {data.skills.length === 0 && (
                <p className="text-xs text-ui-muted text-center py-6">
                  No skills added yet. Add your first skill above.
                </p>
              )}
            </div>
          </div>
        )}

        {tab === 'projects' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-ui-text">Featured Projects</h3>
                <p className="text-[11px] text-ui-muted">Drag cards to reorder or drop images</p>
              </div>
              <button
                type="button"
                onClick={onAddProject}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-ui-accent text-white text-xs font-medium hover:bg-ui-accent-hover transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="flex flex-col gap-3.5">
              {data.projects.map((proj, idx) => {
                const key = `proj-${proj.id}`;
                const dropKey = `proj-img-${proj.id}`;
                return (
                  <div
                    key={proj.id}
                    draggable
                    onDragStart={handleListDragStart('projects', idx)}
                    onDragOver={handleListDragOver('projects', idx)}
                    onDrop={handleListDrop('projects', idx)}
                    onDragEnd={handleListDragEnd}
                    className={`p-3.5 rounded-lg bg-ui-elevated border flex flex-col gap-2.5 ${dragItemClasses(
                      'projects',
                      idx
                    )}`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 cursor-grab active:cursor-grabbing">
                        <GripVertical className="w-4 h-4 text-ui-muted shrink-0" aria-hidden="true" />
                        <span className="text-xs font-semibold text-ui-accent-hover">
                          Project #{idx + 1}
                        </span>
                      </div>
                      <div className="flex items-center gap-0.5">
                        <button
                          type="button"
                          disabled={idx === 0}
                          onClick={() => onMoveProject(idx, -1)}
                          aria-label="Move project up"
                          className="p-1.5 rounded-full hover:bg-ui-bg text-ui-muted hover:text-ui-text disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          disabled={idx === data.projects.length - 1}
                          onClick={() => onMoveProject(idx, 1)}
                          aria-label="Move project down"
                          className="p-1.5 rounded-full hover:bg-ui-bg text-ui-muted hover:text-ui-text disabled:opacity-30 cursor-pointer"
                        >
                          <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteProject(proj.id)}
                          aria-label="Delete project"
                          className="p-1.5 rounded-full hover:bg-ui-bg text-ui-accent-hover cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <input
                      type="text"
                      value={proj.title}
                      placeholder="Project Title"
                      onChange={(e) => onUpdateProject(proj.id, { title: e.target.value })}
                      className={`${inputSmCls} text-sm font-medium`}
                    />
                    <input
                      type="text"
                      value={proj.subtitle}
                      placeholder="Subtitle"
                      onChange={(e) => onUpdateProject(proj.id, { subtitle: e.target.value })}
                      className={inputSmCls}
                    />

                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-medium text-ui-muted">Description</span>
                      <button
                        type="button"
                        disabled={enhancingKey === key}
                        onClick={() => setOpenAiKey(openAiKey === key ? null : key)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-ui-accent-soft text-ui-accent-text border border-ui-accent/40 text-[11px] font-medium hover:bg-ui-accent hover:text-white transition-colors disabled:opacity-60 cursor-pointer"
                      >
                        {enhancingKey === key ? (
                          <Loader2 className="w-3 h-3 animate-spin" aria-hidden="true" />
                        ) : (
                          <Sparkles className="w-3 h-3" aria-hidden="true" />
                        )}
                        <span>{enhancingKey === key ? 'Enhancing...' : 'Enhance with AI'}</span>
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={proj.description}
                      onChange={(e) => onUpdateProject(proj.id, { description: e.target.value })}
                      className={`${inputSmCls} leading-relaxed`}
                    />
                    {openAiKey === key && (
                      <div className="rounded-md bg-ui-bg border border-ui-accent/40 p-1.5 flex flex-wrap items-center gap-1.5">
                        {TONES.map((tone) => (
                          <button
                            key={tone}
                            type="button"
                            onClick={() =>
                              triggerEnhance(key, proj.description, tone, 'project', (newText) =>
                                onUpdateProject(proj.id, { description: newText })
                              )
                            }
                            className="px-2.5 py-1 rounded-full bg-ui-elevated hover:bg-ui-accent hover:text-white text-[11px] font-medium text-ui-text cursor-pointer"
                          >
                            {tone}
                          </button>
                        ))}
                      </div>
                    )}

                    <input
                      type="text"
                      value={proj.techStack.join(', ')}
                      placeholder="Tech stack (comma separated)"
                      onChange={(e) =>
                        onUpdateProject(proj.id, {
                          techStack: e.target.value
                            .split(',')
                            .map((s) => s.trim())
                            .filter(Boolean),
                        })
                      }
                      className={inputSmCls}
                    />

                    <div className="grid grid-cols-2 gap-2">
                      <input
                        type="url"
                        value={proj.liveUrl}
                        placeholder="Live Demo URL"
                        onChange={(e) => onUpdateProject(proj.id, { liveUrl: e.target.value })}
                        className={inputSmCls}
                      />
                      <input
                        type="url"
                        value={proj.githubUrl}
                        placeholder="GitHub URL"
                        onChange={(e) => onUpdateProject(proj.id, { githubUrl: e.target.value })}
                        className={inputSmCls}
                      />
                    </div>

                    {/* Drag & Drop Project Cover Upload */}
                    <label
                      onDragOver={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setDropZoneActive(dropKey);
                      }}
                      onDragLeave={() => setDropZoneActive(null)}
                      onDrop={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        setDropZoneActive(null);
                        handleImageFile(e.dataTransfer.files?.[0], (url) =>
                          onUpdateProject(proj.id, { imageUrl: url })
                        );
                      }}
                      className={`flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-md border border-dashed text-[11px] font-medium cursor-pointer transition-colors ${
                        dropZoneActive === dropKey
                          ? 'border-ui-accent bg-ui-accent-soft text-ui-accent-text'
                          : 'border-ui-border bg-ui-bg text-ui-muted hover:border-ui-accent/60 hover:text-ui-text'
                      }`}
                    >
                      <Upload className="w-3 h-3 shrink-0" aria-hidden="true" />
                      <span>Drop project image or click to upload</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          handleImageFile(e.target.files?.[0], (url) =>
                            onUpdateProject(proj.id, { imageUrl: url })
                          )
                        }
                      />
                    </label>

                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {PROJECT_IMAGE_PRESETS.map((preset) => (
                        <button
                          key={preset.label}
                          type="button"
                          onClick={() => onUpdateProject(proj.id, { imageUrl: preset.url })}
                          className={`px-2 py-0.5 rounded text-[11px] font-medium border transition-colors cursor-pointer ${
                            proj.imageUrl === preset.url
                              ? 'border-ui-accent bg-ui-accent-soft text-ui-text'
                              : 'border-ui-border bg-ui-bg text-ui-muted hover:text-ui-text'
                          }`}
                        >
                          {preset.label}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {tab === 'experience' && (
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h3 className="text-sm font-semibold text-ui-text">Experience &amp; Education</h3>
                <p className="text-[11px] text-ui-muted">Drag cards to reorder entries</p>
              </div>
              <button
                type="button"
                onClick={onAddExperience}
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full bg-ui-accent text-white text-xs font-medium hover:bg-ui-accent-hover transition-colors cursor-pointer shrink-0"
              >
                <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Add Entry</span>
              </button>
            </div>

            <div className="flex flex-col gap-3">
              {data.experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  draggable
                  onDragStart={handleListDragStart('experience', idx)}
                  onDragOver={handleListDragOver('experience', idx)}
                  onDrop={handleListDrop('experience', idx)}
                  onDragEnd={handleListDragEnd}
                  className={`p-3.5 rounded-lg bg-ui-elevated border flex flex-col gap-2 ${dragItemClasses(
                    'experience',
                    idx
                  )}`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1.5 cursor-grab active:cursor-grabbing">
                      <GripVertical className="w-4 h-4 text-ui-muted shrink-0" aria-hidden="true" />
                      <span className="text-xs font-semibold text-ui-accent-hover">{exp.duration}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteExperience(exp.id)}
                      aria-label="Delete entry"
                      className="p-1.5 rounded-full hover:bg-ui-bg text-ui-accent-hover cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                  <input
                    type="text"
                    value={exp.role}
                    placeholder="Role / Degree"
                    onChange={(e) => onUpdateExperience(exp.id, { role: e.target.value })}
                    className={`${inputSmCls} text-sm font-medium`}
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      value={exp.company}
                      placeholder="Company"
                      onChange={(e) => onUpdateExperience(exp.id, { company: e.target.value })}
                      className={inputSmCls}
                    />
                    <input
                      type="text"
                      value={exp.duration}
                      placeholder="Duration"
                      onChange={(e) => onUpdateExperience(exp.id, { duration: e.target.value })}
                      className={inputSmCls}
                    />
                  </div>
                  <textarea
                    rows={2}
                    value={exp.description}
                    onChange={(e) => onUpdateExperience(exp.id, { description: e.target.value })}
                    className={`${inputSmCls} leading-relaxed`}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

        {tab === 'sections' && (
          <div className="flex flex-col gap-5">
            {/* Quick Layout Picker inside Sections Tab */}
            <div className="flex flex-col gap-2.5">
              <div>
                <h3 className="text-sm font-semibold text-ui-text">Portfolio Layout</h3>
                <p className="text-xs text-ui-muted mt-0.5">
                  Switch between 6 distinct structural layouts instantly.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {LAYOUT_OPTIONS.map((option) => {
                  const active = data.settings.template === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => onChangeTemplate(option.id)}
                      className={`text-left p-3 rounded-lg border transition-colors cursor-pointer flex flex-col gap-0.5 ${
                        active
                          ? 'bg-ui-accent-soft border-ui-accent text-ui-text'
                          : 'bg-ui-elevated border-ui-border text-ui-text hover:bg-ui-hover'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-semibold truncate">{option.label}</span>
                        {active && <Check className="w-3.5 h-3.5 text-ui-accent-hover shrink-0" aria-hidden="true" />}
                      </div>
                      <span className="text-[11px] text-ui-muted leading-snug">
                        {option.description}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-4 border-t border-ui-border flex flex-col gap-3">
              <div>
                <h3 className="text-sm font-semibold text-ui-text">Section Order &amp; Visibility</h3>
                <p className="text-xs text-ui-muted mt-0.5 leading-relaxed">
                  Drag &amp; drop sections or use arrows to reorder your live portfolio layout.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {data.sections.map((sec, idx) => (
                  <div
                    key={sec.id}
                    draggable
                    onDragStart={handleListDragStart('sections', idx)}
                    onDragOver={handleListDragOver('sections', idx)}
                    onDrop={handleListDrop('sections', idx)}
                    onDragEnd={handleListDragEnd}
                    className={`flex items-center justify-between p-3 rounded-md bg-ui-elevated border cursor-grab active:cursor-grabbing ${dragItemClasses(
                      'sections',
                      idx
                    )}`}
                  >
                    <div className="flex items-center gap-2">
                      <GripVertical className="w-4 h-4 text-ui-muted shrink-0" aria-hidden="true" />
                      <button
                        type="button"
                        onClick={() => onToggleSection(sec.id)}
                        aria-label={`Toggle ${sec.label}`}
                        className={`p-1 rounded-full transition-colors cursor-pointer ${
                          sec.visible
                            ? 'text-ui-accent-hover hover:bg-ui-accent-soft'
                            : 'text-ui-muted/50 hover:bg-ui-bg'
                        }`}
                      >
                        {sec.visible ? (
                          <Eye className="w-4 h-4" aria-hidden="true" />
                        ) : (
                          <EyeOff className="w-4 h-4" aria-hidden="true" />
                        )}
                      </button>
                      <span
                        className={`text-sm font-medium ${
                          sec.visible ? 'text-ui-text' : 'text-ui-muted/60 line-through'
                        }`}
                      >
                        {sec.label}
                      </span>
                    </div>
                    <div className="flex items-center gap-0.5">
                      <button
                        type="button"
                        disabled={idx === 0}
                        onClick={() => onMoveSection(idx, -1)}
                        aria-label={`Move ${sec.label} up`}
                        className="p-1.5 rounded-full hover:bg-ui-bg text-ui-muted hover:text-ui-text disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                      <button
                        type="button"
                        disabled={idx === data.sections.length - 1}
                        onClick={() => onMoveSection(idx, 1)}
                        aria-label={`Move ${sec.label} down`}
                        className="p-1.5 rounded-full hover:bg-ui-bg text-ui-muted hover:text-ui-text disabled:opacity-30 cursor-pointer"
                      >
                        <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}

export { SKILL_ICON_BY_CAT };
