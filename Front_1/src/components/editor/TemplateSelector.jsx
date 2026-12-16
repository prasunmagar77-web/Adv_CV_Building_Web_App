import React, { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, LayoutTemplate } from 'lucide-react';
import { TEMPLATES_CATALOG } from '../../data/mockData';
import { useResumeStore } from '../../store/resumeStore';

export function TemplateSelector() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const applyTemplateToActive = useResumeStore((s) => s.applyTemplateToActive);
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const onClickOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onClickOutside);
    return () => document.removeEventListener('mousedown', onClickOutside);
  }, []);

  const currentMeta =
    TEMPLATES_CATALOG.find((t) => t.id === resume.templateId) ?? TEMPLATES_CATALOG[0];

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-800 hover:bg-slate-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
      >
        <LayoutTemplate className="h-3.5 w-3.5 text-indigo-600" />
        <span>{currentMeta.name}</span>
        <ChevronDown className="h-3.5 w-3.5 text-slate-400" />
      </button>

      {open && (
        <div className="absolute left-0 top-full mt-2 z-40 w-72 rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
          <p className="px-2.5 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Select Resume Layout
          </p>
          <div className="space-y-1">
            {TEMPLATES_CATALOG.map((tpl) => {
              const selected = tpl.id === resume.templateId;
              return (
                <button
                  key={tpl.id}
                  type="button"
                  onClick={() => {
                    applyTemplateToActive(tpl.id);
                    setOpen(false);
                  }}
                  className={`w-full flex items-start justify-between gap-2 rounded-lg px-2.5 py-2 text-left transition-colors cursor-pointer ${
                    selected ? 'bg-indigo-50/80 text-indigo-950' : 'hover:bg-slate-50 text-slate-800'
                  }`}
                >
                  <div>
                    <p className="text-xs font-semibold">{tpl.name}</p>
                    <p className="text-[11px] text-slate-500">
                      {tpl.category} · ATS {tpl.atsScore}%
                    </p>
                  </div>
                  {selected && <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
