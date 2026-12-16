import React, { useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowUp,
  Award,
  Briefcase,
  Check,
  Download,
  Eye,
  FileText,
  FolderGit2,
  GraduationCap,
  Languages,
  Palette,
  Printer,
  Redo2,
  SlidersHorizontal,
  Undo2,
  User,
  Users,
  Wrench,
} from 'lucide-react';
import { ACCENT_COLORS, RESUME_FONTS } from '../../data/mockData';
import { computeResumeCompletion, useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { ProgressBar } from '../ui/ProgressBar';
import { PersonalInfo } from './PersonalInfo';
import { Experience } from './Experience';
import { Education } from './Education';
import { Skills } from './Skills';
import {
  CertificationsSection,
  LanguagesSection,
  ProjectsSection,
  ReferencesSection,
  SummarySection,
} from './AdditionalSections';
import { TemplateSelector } from './TemplateSelector';
import { ResumePreview } from './ResumePreview';

const STATIC_TABS = [
  { key: 'personal', label: 'Personal', icon: <User className="h-3.5 w-3.5" /> },
  { key: 'summary', label: 'Summary', icon: <FileText className="h-3.5 w-3.5" /> },
];

const REORDERABLE_META = {
  experience: { label: 'Experience', icon: <Briefcase className="h-3.5 w-3.5" /> },
  education: { label: 'Education', icon: <GraduationCap className="h-3.5 w-3.5" /> },
  skills: { label: 'Skills', icon: <Wrench className="h-3.5 w-3.5" /> },
  projects: { label: 'Projects', icon: <FolderGit2 className="h-3.5 w-3.5" /> },
  certifications: { label: 'Certifications', icon: <Award className="h-3.5 w-3.5" /> },
  languages: { label: 'Languages', icon: <Languages className="h-3.5 w-3.5" /> },
  references: { label: 'References', icon: <Users className="h-3.5 w-3.5" /> },
};

export function ResumeEditor() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const activeEditorTab = useResumeStore((s) => s.activeEditorTab);
  const setActiveEditorTab = useResumeStore((s) => s.setActiveEditorTab);
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);
  const moveSection = useResumeStore((s) => s.moveSection);
  const setAccentColor = useResumeStore((s) => s.setAccentColor);
  const setFontId = useResumeStore((s) => s.setFontId);
  const undo = useResumeStore((s) => s.undo);
  const redo = useResumeStore((s) => s.redo);
  const canUndo = useResumeStore((s) => s.past.length > 0);
  const canRedo = useResumeStore((s) => s.future.length > 0);
  const saveStatus = useResumeStore((s) => s.saveStatus);
  const navigate = useResumeStore((s) => s.navigate);
  const showToast = useResumeStore((s) => s.showToast);

  const [previewMode, setPreviewMode] = useState(false);
  const [mobilePane, setMobilePane] = useState('edit');
  const [colorPopoverOpen, setColorPopoverOpen] = useState(false);
  const [exportModalOpen, setExportModalOpen] = useState(false);

  const completion = computeResumeCompletion(resume);

  const handleSimulatedPdfDownload = () => {
    setExportModalOpen(false);
    showToast('PDF downloaded', `${resume.title || 'Resume'}.pdf saved cleanly.`);
  };

  const handlePrintPdf = () => {
    setExportModalOpen(false);
    setTimeout(() => window.print(), 150);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB]">
      <header className="sticky top-0 z-30 border-b border-slate-200 bg-white px-4 py-2.5 no-print">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => navigate('dashboard', 'overview')}
              className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer shrink-0"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Dashboard</span>
            </button>

            <input
              type="text"
              value={resume.title}
              onChange={(e) =>
                updateActiveResume((prev) => ({ ...prev, title: e.target.value }))
              }
              aria-label="Resume document title"
              className="w-44 sm:w-64 truncate rounded-md border border-transparent px-2 py-1 text-sm font-bold text-slate-900 hover:border-slate-200 focus:border-indigo-600 focus:bg-slate-50/50 focus:outline-none"
            />

            <span className="hidden md:inline-flex items-center gap-1.5 text-xs text-slate-400 whitespace-nowrap">
              {saveStatus === 'saving' ? (
                <span>Saving...</span>
              ) : (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-600" />
                  <span>Saved</span>
                </>
              )}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TemplateSelector />

            <div className="relative">
              <button
                type="button"
                onClick={() => setColorPopoverOpen((v) => !v)}
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <span
                  className="h-3.5 w-3.5 rounded-full border border-black/10"
                  style={{ backgroundColor: resume.accentColor }}
                />
                <Palette className="h-3.5 w-3.5 text-slate-500 hidden sm:block" />
              </button>

              {colorPopoverOpen && (
                <div className="absolute right-0 top-full mt-2 z-40 w-56 rounded-xl border border-slate-200 bg-white p-3 shadow-xl">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400 mb-2">
                    Accent Color
                  </p>
                  <div className="grid grid-cols-6 gap-2">
                    {ACCENT_COLORS.map((c) => (
                      <button
                        key={c.hex}
                        type="button"
                        title={c.name}
                        onClick={() => {
                          setAccentColor(c.hex);
                          setColorPopoverOpen(false);
                        }}
                        className={`h-7 w-7 rounded-full border transition-transform hover:scale-110 cursor-pointer ${
                          resume.accentColor === c.hex
                            ? 'ring-2 ring-indigo-600 ring-offset-2 border-white'
                            : 'border-black/10'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                    ))}
                  </div>
                  <div className="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">Custom</span>
                    <input
                      type="color"
                      value={resume.accentColor}
                      onChange={(e) => setAccentColor(e.target.value)}
                      className="h-7 w-12 cursor-pointer rounded border border-slate-200 bg-white p-0.5"
                    />
                  </div>
                </div>
              )}
            </div>

            <select
              value={resume.fontId}
              onChange={(e) => setFontId(e.target.value)}
              aria-label="Resume font"
              className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 focus:border-indigo-600 focus:outline-none cursor-pointer"
            >
              {RESUME_FONTS.map((f) => (
                <option key={f.id} value={f.id}>
                  {f.label}
                </option>
              ))}
            </select>

            <div className="hidden sm:flex items-center rounded-lg border border-slate-200 bg-white">
              <button
                type="button"
                onClick={undo}
                disabled={!canUndo}
                title="Undo"
                aria-label="Undo change"
                className="p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35 cursor-pointer"
              >
                <Undo2 className="h-3.5 w-3.5" />
              </button>
              <div className="h-4 w-px bg-slate-200" />
              <button
                type="button"
                onClick={redo}
                disabled={!canRedo}
                title="Redo"
                aria-label="Redo change"
                className="p-1.5 text-slate-600 hover:bg-slate-50 disabled:opacity-35 cursor-pointer"
              >
                <Redo2 className="h-3.5 w-3.5" />
              </button>
            </div>

            <Button
              variant={previewMode ? 'primary' : 'secondary'}
              size="sm"
              className="hidden lg:inline-flex"
              onClick={() => setPreviewMode((v) => !v)}
            >
              <Eye className="h-3.5 w-3.5" />
              <span>{previewMode ? 'Exit Preview' : 'Preview'}</span>
            </Button>

            <Button
              size="sm"
              className="bg-indigo-600 hover:bg-indigo-700 text-white"
              onClick={() => setExportModalOpen(true)}
            >
              <Download className="h-3.5 w-3.5" />
              <span>Download PDF</span>
            </Button>
          </div>
        </div>

        <div className="mt-2.5 flex lg:hidden rounded-lg bg-slate-100 p-1">
          <button
            type="button"
            onClick={() => setMobilePane('edit')}
            className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
              mobilePane === 'edit' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
            }`}
          >
            Edit Details
          </button>
          <button
            type="button"
            onClick={() => setMobilePane('preview')}
            className={`flex-1 rounded-md py-1.5 text-xs font-semibold transition-colors ${
              mobilePane === 'preview' ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600'
            }`}
          >
            Live A4 Preview
          </button>
        </div>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row lg:h-[calc(100vh-58px)] lg:overflow-hidden">
        {!previewMode && (
          <div
            className={`w-full lg:w-[50%] xl:w-[46%] border-r border-slate-200 bg-[#FAFAFB] flex flex-col md:flex-row lg:h-full no-print ${
              mobilePane === 'preview' ? 'hidden lg:flex' : 'flex'
            }`}
          >
            <aside className="w-full md:w-52 shrink-0 border-b md:border-b-0 md:border-r border-slate-200 bg-white p-3 flex flex-col justify-between overflow-y-auto panel-scroll">
              <div className="space-y-4">
                <div>
                  <p className="px-2 mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                    Header &amp; Intro
                  </p>
                  <div className="flex md:flex-col gap-1 overflow-x-auto">
                    {STATIC_TABS.map((tab) => {
                      const active = activeEditorTab === tab.key;
                      return (
                        <button
                          key={tab.key}
                          type="button"
                          onClick={() => setActiveEditorTab(tab.key)}
                          className={`flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium whitespace-nowrap transition-colors cursor-pointer ${
                            active
                              ? 'bg-indigo-50 text-indigo-700 font-semibold'
                              : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                          }`}
                        >
                          {tab.icon}
                          <span>{tab.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <div className="px-2 mb-1.5 flex items-center justify-between">
                    <p className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                      Sections
                    </p>
                    <span className="text-[10px] text-slate-400 flex items-center gap-0.5">
                      <SlidersHorizontal className="h-2.5 w-2.5" />
                      Order
                    </span>
                  </div>

                  <div className="flex md:flex-col gap-1 overflow-x-auto">
                    {resume.sectionOrder.map((secKey, idx) => {
                      const meta = REORDERABLE_META[secKey];
                      const active = activeEditorTab === secKey;
                      return (
                        <div
                          key={secKey}
                          className={`group flex items-center justify-between rounded-lg px-2 py-1.5 transition-colors ${
                            active
                              ? 'bg-indigo-50 text-indigo-700'
                              : 'text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          <button
                            type="button"
                            onClick={() => setActiveEditorTab(secKey)}
                            className="flex flex-1 items-center gap-2 text-xs font-medium whitespace-nowrap text-left cursor-pointer"
                          >
                            {meta.icon}
                            <span>{meta.label}</span>
                          </button>
                          <div className="hidden md:flex items-center gap-0.5 opacity-60 group-hover:opacity-100">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveSection(secKey, 'up')}
                              aria-label={`Move ${meta.label} up`}
                              className="rounded p-0.5 hover:bg-slate-200 disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === resume.sectionOrder.length - 1}
                              onClick={() => moveSection(secKey, 'down')}
                              aria-label={`Move ${meta.label} down`}
                              className="rounded p-0.5 hover:bg-slate-200 disabled:opacity-25 cursor-pointer"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div className="hidden md:block pt-4 mt-4 border-t border-slate-100 px-1">
                <ProgressBar
                  value={completion.percent}
                  label="Resume Readiness"
                  accentColor={resume.accentColor}
                />
              </div>
            </aside>

            <div className="flex-1 overflow-y-auto panel-scroll p-5 sm:p-6">
              {activeEditorTab === 'personal' && <PersonalInfo />}
              {activeEditorTab === 'summary' && <SummarySection />}
              {activeEditorTab === 'experience' && <Experience />}
              {activeEditorTab === 'education' && <Education />}
              {activeEditorTab === 'skills' && <Skills />}
              {activeEditorTab === 'projects' && <ProjectsSection />}
              {activeEditorTab === 'certifications' && <CertificationsSection />}
              {activeEditorTab === 'languages' && <LanguagesSection />}
              {activeEditorTab === 'references' && <ReferencesSection />}
            </div>
          </div>
        )}

        <div
          className={`flex-1 lg:h-full overflow-hidden ${
            mobilePane === 'edit' && !previewMode ? 'hidden lg:block' : 'block'
          }`}
        >
          <ResumePreview resume={resume} previewMode={previewMode} />
        </div>
      </div>

      <Modal
        open={exportModalOpen}
        onClose={() => setExportModalOpen(false)}
        title="Export Resume PDF"
        subtitle="Your A4 document is calibrated for sharp typography and ATS parsing."
        maxWidth="max-w-md"
      >
        <div className="p-6 space-y-5">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 space-y-2 text-xs">
            <div className="flex justify-between">
              <span className="text-slate-500">Document</span>
              <span className="font-semibold text-slate-900">{resume.title}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Paper Format</span>
              <span className="font-semibold text-slate-900">A4 (210 × 297 mm)</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Completeness</span>
              <span className="font-semibold text-indigo-600 tabular-nums">
                {completion.percent}%
              </span>
            </div>
          </div>

          <div className="space-y-2.5">
            <Button
              className="w-full bg-indigo-600 hover:bg-indigo-700"
              onClick={handleSimulatedPdfDownload}
            >
              <Download className="h-4 w-4" />
              <span>Download PDF ({resume.title || 'Resume'}.pdf)</span>
            </Button>
            <Button variant="secondary" className="w-full" onClick={handlePrintPdf}>
              <Printer className="h-4 w-4" />
              <span>Print / Save via Browser PDF</span>
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
