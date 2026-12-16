import React, { useState } from 'react';
import { ArrowRight, Eye } from 'lucide-react';
import { INITIAL_RESUMES, TEMPLATES_CATALOG } from '../../data/mockData';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { ResumeDocumentSheet } from '../editor/ResumeDocumentSheet';

const CATEGORIES = ['All', 'Modern', 'Minimal', 'Executive', 'Creative', 'ATS-Friendly'];

export function Templates({ compactHeading = false }) {
  const createResume = useResumeStore((s) => s.createResume);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [previewTemplate, setPreviewTemplate] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? TEMPLATES_CATALOG
      : TEMPLATES_CATALOG.filter((t) => t.category === selectedCategory);

  const buildSampleForTemplate = (meta) => ({
    ...INITIAL_RESUMES[0],
    templateId: meta.id,
    accentColor: meta.defaultAccent,
    fontId: meta.defaultFont,
  });

  return (
    <section id="templates" className="bg-white py-20 border-b border-slate-200/80">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
              Curated A4 Layouts
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              {compactHeading
                ? 'Resume Templates Built for Hiring Clarity'
                : 'Templates Engineered for Readability'}
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Every template balances typographic hierarchy, clean margins, and ATS parser
              compatibility. Switch templates anytime without re-typing your content.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Template categories"
            className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1"
          >
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-white text-slate-900 shadow-2xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((tpl) => {
            const sample = buildSampleForTemplate(tpl);
            return (
              <article
                key={tpl.id}
                className="group flex flex-col rounded-xl border border-slate-200 bg-[#FAFAFB] transition-all duration-200 hover:border-slate-300 hover:shadow-md overflow-hidden"
              >
                <div className="relative bg-slate-100/80 px-6 pt-6 pb-4 overflow-hidden">
                  <div className="mx-auto w-full max-w-[270px] overflow-hidden rounded-t-md border border-slate-200/80 bg-white shadow-sm transition-transform duration-300 group-hover:scale-[1.02] aspect-[210/250]">
                    <div
                      className="origin-top-left pointer-events-none select-none"
                      style={{
                        width: '794px',
                        transform: 'scale(0.34)',
                      }}
                    >
                      <ResumeDocumentSheet resume={sample} />
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between bg-white p-5 border-t border-slate-100">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span>{tpl.category}</span>
                      <span className="tabular-nums">ATS Score {tpl.atsScore}%</span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-slate-900">{tpl.name}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {tpl.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-2.5 pt-4 border-t border-slate-100">
                    <Button
                      variant="secondary"
                      size="sm"
                      className="flex-1"
                      onClick={() => setPreviewTemplate(tpl)}
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Preview</span>
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-indigo-600 hover:bg-indigo-700"
                      onClick={() => createResume(tpl.id)}
                    >
                      <span>Use Template</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <Modal
        open={Boolean(previewTemplate)}
        onClose={() => setPreviewTemplate(null)}
        title={previewTemplate?.name}
        subtitle={
          previewTemplate
            ? `${previewTemplate.category} · Recommended for ${previewTemplate.bestFor}`
            : undefined
        }
        maxWidth="max-w-4xl"
      >
        {previewTemplate && (
          <div className="bg-slate-100 p-6 flex flex-col items-center gap-5">
            <div className="w-full max-w-[640px] overflow-hidden rounded-lg border border-slate-200 bg-white shadow-md">
              <div
                className="origin-top-left"
                style={{
                  width: '794px',
                  transform: 'scale(0.805)',
                  marginBottom: '-218px',
                }}
              >
                <ResumeDocumentSheet resume={buildSampleForTemplate(previewTemplate)} />
              </div>
            </div>
            <div className="flex w-full items-center justify-between border-t border-slate-200 bg-white px-5 py-4 rounded-lg">
              <div className="text-xs text-slate-500">
                <span>ATS Compatibility: </span>
                <strong className="text-slate-900 tabular-nums">{previewTemplate.atsScore}%</strong>
              </div>
              <div className="flex items-center gap-2.5">
                <Button variant="ghost" onClick={() => setPreviewTemplate(null)}>
                  Close
                </Button>
                <Button
                  className="bg-indigo-600 hover:bg-indigo-700"
                  onClick={() => {
                    const id = previewTemplate.id;
                    setPreviewTemplate(null);
                    createResume(id);
                  }}
                >
                  Use This Template
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </section>
  );
}
