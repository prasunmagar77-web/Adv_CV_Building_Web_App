import React from 'react';
import { Copy, Edit3, Trash2 } from 'lucide-react';
import { TEMPLATES_CATALOG } from '../../data/mockData';
import { computeResumeCompletion, useResumeStore } from '../../store/resumeStore';
import { ProgressBar } from '../ui/ProgressBar';
import { ResumeDocumentSheet } from '../editor/ResumeDocumentSheet';

export function ResumeCard({ resume }) {
  const selectResumeForEdit = useResumeStore((s) => s.selectResumeForEdit);
  const duplicateResume = useResumeStore((s) => s.duplicateResume);
  const deleteResume = useResumeStore((s) => s.deleteResume);

  const tpl = TEMPLATES_CATALOG.find((t) => t.id === resume.templateId);
  const { percent } = computeResumeCompletion(resume);

  return (
    <article className="group flex flex-col rounded-xl border border-slate-200 bg-white overflow-hidden transition-all duration-150 hover:border-slate-300 hover:shadow-sm">
      <button
        type="button"
        onClick={() => selectResumeForEdit(resume.id)}
        className="relative w-full bg-slate-100/80 px-5 pt-5 pb-3 text-left overflow-hidden cursor-pointer"
      >
        <div className="mx-auto w-full max-w-[230px] overflow-hidden rounded-t border border-slate-200 bg-white shadow-2xs aspect-[210/220] transition-transform duration-200 group-hover:scale-[1.02]">
          <div
            className="origin-top-left pointer-events-none select-none"
            style={{
              width: '794px',
              transform: 'scale(0.29)',
            }}
          >
            <ResumeDocumentSheet resume={resume} />
          </div>
        </div>
      </button>

      <div className="flex flex-1 flex-col justify-between p-4 border-t border-slate-100">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-500">
            <span>{tpl?.name ?? 'Modern'}</span>
            <span>Edited {resume.updatedAt}</span>
          </div>
          <h3 className="mt-1 truncate text-sm font-bold text-slate-900">{resume.title}</h3>
          <div className="mt-3">
            <ProgressBar
              value={percent}
              label="Completion"
              accentColor={resume.accentColor}
            />
          </div>
        </div>

        <div className="mt-4 flex items-center gap-2 pt-3 border-t border-slate-100">
          <button
            type="button"
            onClick={() => selectResumeForEdit(resume.id)}
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-medium text-white hover:bg-slate-800 transition-colors cursor-pointer"
          >
            <Edit3 className="h-3.5 w-3.5" />
            <span>Edit</span>
          </button>
          <button
            type="button"
            onClick={() => duplicateResume(resume.id)}
            title="Duplicate resume"
            aria-label={`Duplicate ${resume.title}`}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
          >
            <Copy className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => deleteResume(resume.id)}
            title="Delete resume"
            aria-label={`Delete ${resume.title}`}
            className="rounded-lg border border-slate-200 p-1.5 text-slate-500 hover:bg-rose-50 hover:border-rose-200 hover:text-rose-700 transition-colors cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </article>
  );
}
