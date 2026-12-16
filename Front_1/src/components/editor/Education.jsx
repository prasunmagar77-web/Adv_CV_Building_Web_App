import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function Education() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const addEducation = () => {
    const item = {
      id: `edu-${Date.now()}`,
      institution: '',
      degree: '',
      field: '',
      location: '',
      startDate: '2018',
      endDate: '2022',
      gpa: '',
    };
    updateActiveResume((prev) => ({
      ...prev,
      education: [...prev.education, item],
    }));
  };

  const removeEducation = (id) => {
    updateActiveResume((prev) => ({
      ...prev,
      education: prev.education.filter((e) => e.id !== id),
    }));
  };

  const updateItem = (id, patch) => {
    updateActiveResume((prev) => ({
      ...prev,
      education: prev.education.map((e) => (e.id === id ? { ...e, ...patch } : e)),
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Education</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Add degrees, bootcamps, or academic qualifications.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addEducation}>
          <Plus className="h-3.5 w-3.5" />
          <span>Add Qualification</span>
        </Button>
      </div>

      {resume.education.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-8 text-center">
          <p className="text-sm font-medium text-slate-700">No education entries added yet</p>
          <Button
            size="sm"
            className="mt-3 bg-indigo-600 hover:bg-indigo-700"
            onClick={addEducation}
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Education</span>
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {resume.education.map((edu, idx) => (
            <div
              key={edu.id}
              className="rounded-xl border border-slate-200 bg-white p-4 space-y-3.5"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <span className="text-xs font-semibold text-slate-500 tabular-nums">
                  Qualification {idx + 1}
                  {edu.institution ? ` · ${edu.institution}` : ''}
                </span>
                <button
                  type="button"
                  onClick={() => removeEducation(edu.id)}
                  className="inline-flex items-center gap-1 rounded px-2 py-1 text-xs font-medium text-rose-600 hover:bg-rose-50 cursor-pointer"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Remove</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    School / University
                  </label>
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) => updateItem(edu.id, { institution: e.target.value })}
                    placeholder="e.g. University of California, Berkeley"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">Degree</label>
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) => updateItem(edu.id, { degree: e.target.value })}
                    placeholder="B.S. / M.A."
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    Field of Study
                  </label>
                  <input
                    type="text"
                    value={edu.field}
                    onChange={(e) => updateItem(edu.id, { field: e.target.value })}
                    placeholder="Computer Science"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">Start</label>
                    <input
                      type="text"
                      value={edu.startDate}
                      onChange={(e) => updateItem(edu.id, { startDate: e.target.value })}
                      placeholder="2018"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-700 mb-1">End</label>
                    <input
                      type="text"
                      value={edu.endDate}
                      onChange={(e) => updateItem(edu.id, { endDate: e.target.value })}
                      placeholder="2022"
                      className="w-full rounded-lg border border-slate-200 px-2.5 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-700 mb-1">
                    GPA / Honors (optional)
                  </label>
                  <input
                    type="text"
                    value={edu.gpa}
                    onChange={(e) => updateItem(edu.id, { gpa: e.target.value })}
                    placeholder="3.9 / 4.0"
                    className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
