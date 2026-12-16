import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function Experience() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const addExperience = () => {
    const newItem = {
      id: `exp-${Date.now()}`,
      company: '',
      role: '',
      location: '',
      startDate: 'Jan 2024',
      endDate: 'Present',
      current: true,
      highlights: [''],
    };
    updateActiveResume((prev) => ({
      ...prev,
      experience: [...prev.experience, newItem],
    }));
  };

  const removeExperience = (id) => {
    updateActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.filter((item) => item.id !== id),
    }));
  };

  const updateItem = (id, patch) => {
    updateActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === id ? { ...item, ...patch } : item
      ),
    }));
  };

  const updateHighlight = (expId, idx, value) => {
    updateActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => {
        if (item.id !== expId) return item;
        const next = [...item.highlights];
        next[idx] = value;
        return { ...item, highlights: next };
      }),
    }));
  };

  const addHighlight = (expId) => {
    updateActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) =>
        item.id === expId ? { ...item, highlights: [...item.highlights, ''] } : item
      ),
    }));
  };

  const removeHighlight = (expId, idx) => {
    updateActiveResume((prev) => ({
      ...prev,
      experience: prev.experience.map((item) => {
        if (item.id !== expId) return item;
        const next = item.highlights.filter((_, i) => i !== idx);
        return { ...item, highlights: next.length ? next : [''] };
      }),
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Work Experience</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Add roles in reverse chronological order with measurable bullet highlights.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addExperience}>
          <Plus className="h-3.5 w-3.5" />
          <span>Add Role</span>
        </Button>
      </div>

      {resume.experience.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-medium text-slate-700">No work experience added yet</p>
          <Button
            size="sm"
            className="mt-3 bg-indigo-600 hover:bg-indigo-700"
            onClick={addExperience}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add First Position</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-5">
          {resume.experience.map((exp, index) => (
            <div
              key={exp.id}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-4"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  Position {index + 1}
                  {exp.company ? ` · ${exp.company}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => removeExperience(exp.id)}
                  aria-label="Remove role"
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Job Title
                  </label>
                  <input
                    type="text"
                    value={exp.role}
                    onChange={(e) => updateItem(exp.id, { role: e.target.value })}
                    placeholder="e.g. Staff Engineer"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Company
                  </label>
                  <input
                    type="text"
                    value={exp.company}
                    onChange={(e) => updateItem(exp.id, { company: e.target.value })}
                    placeholder="e.g. Acme Corp"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Location
                  </label>
                  <input
                    type="text"
                    value={exp.location}
                    onChange={(e) => updateItem(exp.id, { location: e.target.value })}
                    placeholder="San Francisco, CA"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      Start Date
                    </label>
                    <input
                      type="text"
                      value={exp.startDate}
                      onChange={(e) => updateItem(exp.id, { startDate: e.target.value })}
                      placeholder="Mar 2023"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">
                      End Date
                    </label>
                    <input
                      type="text"
                      disabled={exp.current}
                      value={exp.current ? 'Present' : exp.endDate}
                      onChange={(e) => updateItem(exp.id, { endDate: e.target.value })}
                      placeholder="Feb 2025"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-900 disabled:bg-slate-50 disabled:text-slate-400 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={exp.current}
                  onChange={(e) => updateItem(exp.id, { current: e.target.checked })}
                  className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
                />
                <span>I currently work in this role</span>
              </label>

              <div className="space-y-2 pt-1">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-medium text-slate-700">
                    Key Responsibilities &amp; Impact
                  </label>
                  <button
                    type="button"
                    onClick={() => addHighlight(exp.id)}
                    className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
                  >
                    + Add Bullet
                  </button>
                </div>
                {exp.highlights.map((bullet, bIdx) => (
                  <div key={bIdx} className="flex items-start gap-2">
                    <textarea
                      rows={2}
                      value={bullet}
                      onChange={(e) => updateHighlight(exp.id, bIdx, e.target.value)}
                      placeholder="Quantify an achievement (e.g. Reduced checkout latency by 34%...)"
                      className="flex-1 rounded-lg border border-slate-200 px-3 py-1.5 text-sm text-slate-800 focus:border-indigo-600 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => removeHighlight(exp.id, bIdx)}
                      aria-label="Remove bullet"
                      className="mt-1 rounded p-1.5 text-slate-400 hover:bg-slate-100 hover:text-rose-600 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
