import React from 'react';
import { Copy, Plus, Printer, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function CoverLettersView() {
  const coverLetters = useResumeStore((s) => s.coverLetters);
  const activeCoverLetterId = useResumeStore((s) => s.activeCoverLetterId);
  const selectCoverLetter = useResumeStore((s) => s.selectCoverLetter);
  const createCoverLetter = useResumeStore((s) => s.createCoverLetter);
  const updateCoverLetter = useResumeStore((s) => s.updateCoverLetter);
  const deleteCoverLetter = useResumeStore((s) => s.deleteCoverLetter);
  const showToast = useResumeStore((s) => s.showToast);

  const active =
    coverLetters.find((c) => c.id === activeCoverLetterId) ?? coverLetters[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(active.body);
      showToast('Copied to clipboard', 'Cover letter text is ready to paste.');
    } catch {
      showToast('Ready to copy', 'Select the text area to copy manually.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Cover Letters
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Draft tailored cover letters paired with your active resume applications.
          </p>
        </div>
        <Button className="bg-indigo-600 hover:bg-indigo-700" onClick={createCoverLetter}>
          <Plus className="h-4 w-4" />
          <span>New Cover Letter</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="lg:col-span-4 space-y-2.5">
          {coverLetters.map((letter) => {
            const isSelected = letter.id === active.id;
            return (
              <div
                key={letter.id}
                onClick={() => selectCoverLetter(letter.id)}
                className={`rounded-xl border p-4 transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-indigo-600 bg-white shadow-2xs'
                    : 'border-slate-200 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold text-slate-900">{letter.title}</h3>
                    <p className="mt-0.5 truncate text-xs text-slate-500">
                      {letter.company} · Edited {letter.updatedAt}
                    </p>
                  </div>
                  {coverLetters.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCoverLetter(letter.id);
                      }}
                      aria-label={`Delete ${letter.title}`}
                      className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-8 rounded-xl border border-slate-200 bg-white p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
            <h2 className="text-base font-bold text-slate-900">Edit Letter</h2>
            <div className="flex items-center gap-2">
              <Button variant="secondary" size="sm" onClick={handleCopy}>
                <Copy className="h-3.5 w-3.5" />
                <span>Copy Text</span>
              </Button>
              <Button
                size="sm"
                className="bg-slate-900 hover:bg-slate-800"
                onClick={() =>
                  showToast('Exported Cover Letter PDF', `${active.title}.pdf prepared.`)
                }
              >
                <Printer className="h-3.5 w-3.5" />
                <span>Export PDF</span>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Document Title
              </label>
              <input
                type="text"
                value={active.title}
                onChange={(e) => updateCoverLetter(active.id, { title: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Company Name
              </label>
              <input
                type="text"
                value={active.company}
                onChange={(e) => updateCoverLetter(active.id, { company: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">Target Role</label>
              <input
                type="text"
                value={active.role}
                onChange={(e) => updateCoverLetter(active.id, { role: e.target.value })}
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-700 mb-1">
                Recipient Name
              </label>
              <input
                type="text"
                value={active.recipientName}
                onChange={(e) =>
                  updateCoverLetter(active.id, { recipientName: e.target.value })
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Letter Content
            </label>
            <textarea
              rows={12}
              value={active.body}
              onChange={(e) => updateCoverLetter(active.id, { body: e.target.value })}
              className="w-full rounded-lg border border-slate-200 px-3.5 py-3 text-sm leading-relaxed text-slate-800 focus:border-indigo-600 focus:outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
