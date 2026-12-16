import React from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function SummarySection() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-base font-bold text-slate-900">Profile Summary</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Write 2–4 concise sentences summarizing your experience, core strengths, and measurable impact.
        </p>
      </div>

      <div>
        <textarea
          rows={6}
          value={resume.summary}
          onChange={(e) =>
            updateActiveResume((prev) => ({ ...prev, summary: e.target.value }))
          }
          placeholder="Summarize your career trajectory and impact..."
          className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm leading-relaxed text-slate-900 focus:border-indigo-600 focus:outline-none"
        />
        <div className="mt-1.5 flex items-center justify-between text-xs text-slate-400 tabular-nums">
          <span>Recommended: 200–420 characters</span>
          <span>{resume.summary.length} characters</span>
        </div>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const addProject = () => {
    updateActiveResume((prev) => ({
      ...prev,
      projects: [
        ...prev.projects,
        {
          id: `proj-${Date.now()}`,
          name: '',
          role: '',
          link: '',
          description: '',
        },
      ],
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Projects</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Highlight shipped products, open-source tools, or case studies.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addProject}>
          <Plus className="h-3.5 w-3.5" />
          <span>Add Project</span>
        </Button>
      </div>

      {resume.projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center">
          <p className="text-sm font-medium text-slate-700">No projects added yet</p>
          <Button
            size="sm"
            className="mt-3 bg-indigo-600 hover:bg-indigo-700"
            onClick={addProject}
          >
            Add First Project
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {resume.projects.map((proj, idx) => (
            <div key={proj.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-500">Project {idx + 1}</span>
                <button
                  type="button"
                  onClick={() =>
                    updateActiveResume((prev) => ({
                      ...prev,
                      projects: prev.projects.filter((p) => p.id !== proj.id),
                    }))
                  }
                  className="text-xs font-medium text-rose-600 hover:underline cursor-pointer"
                >
                  Remove
                </button>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={proj.name}
                  placeholder="Project Name"
                  onChange={(e) =>
                    updateActiveResume((prev) => ({
                      ...prev,
                      projects: prev.projects.map((p) =>
                        p.id === proj.id ? { ...p, name: e.target.value } : p
                      ),
                    }))
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
                <input
                  type="text"
                  value={proj.role}
                  placeholder="Your Role / Stack"
                  onChange={(e) =>
                    updateActiveResume((prev) => ({
                      ...prev,
                      projects: prev.projects.map((p) =>
                        p.id === proj.id ? { ...p, role: e.target.value } : p
                      ),
                    }))
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
              </div>
              <input
                type="text"
                value={proj.link}
                placeholder="Link (e.g. github.com/user/repo)"
                onChange={(e) =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    projects: prev.projects.map((p) =>
                      p.id === proj.id ? { ...p, link: e.target.value } : p
                    ),
                  }))
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
              <textarea
                rows={2}
                value={proj.description}
                placeholder="Brief summary of outcome and architecture..."
                onChange={(e) =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    projects: prev.projects.map((p) =>
                      p.id === proj.id ? { ...p, description: e.target.value } : p
                    ),
                  }))
                }
                className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function CertificationsSection() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const addCert = () => {
    updateActiveResume((prev) => ({
      ...prev,
      certifications: [
        ...prev.certifications,
        { id: `cert-${Date.now()}`, name: '', issuer: '', date: '2025', credentialId: '' },
      ],
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Certifications</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Professional licenses, cloud credentials, or accredited courses.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addCert}>
          <Plus className="h-3.5 w-3.5" />
          <span>Add Certification</span>
        </Button>
      </div>

      {resume.certifications.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-slate-50 p-7 text-center">
          <p className="text-sm font-medium text-slate-700">No certifications added</p>
          <Button size="sm" className="mt-3 bg-indigo-600 hover:bg-indigo-700" onClick={addCert}>
            Add Certification
          </Button>
        </div>
      ) : (
        <div className="space-y-3.5">
          {resume.certifications.map((cert) => (
            <div key={cert.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  value={cert.name}
                  placeholder="Certification Name"
                  onChange={(e) =>
                    updateActiveResume((prev) => ({
                      ...prev,
                      certifications: prev.certifications.map((c) =>
                        c.id === cert.id ? { ...c, name: e.target.value } : c
                      ),
                    }))
                  }
                  className="sm:col-span-2 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
                <input
                  type="text"
                  value={cert.issuer}
                  placeholder="Issuing Organization"
                  onChange={(e) =>
                    updateActiveResume((prev) => ({
                      ...prev,
                      certifications: prev.certifications.map((c) =>
                        c.id === cert.id ? { ...c, issuer: e.target.value } : c
                      ),
                    }))
                  }
                  className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                />
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={cert.date}
                    placeholder="Year"
                    onChange={(e) =>
                      updateActiveResume((prev) => ({
                        ...prev,
                        certifications: prev.certifications.map((c) =>
                          c.id === cert.id ? { ...c, date: e.target.value } : c
                        ),
                      }))
                    }
                    className="w-24 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                  <input
                    type="text"
                    value={cert.credentialId}
                    placeholder="Credential ID"
                    onChange={(e) =>
                      updateActiveResume((prev) => ({
                        ...prev,
                        certifications: prev.certifications.map((c) =>
                          c.id === cert.id ? { ...c, credentialId: e.target.value } : c
                        ),
                      }))
                    }
                    className="flex-1 rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      updateActiveResume((prev) => ({
                        ...prev,
                        certifications: prev.certifications.filter((c) => c.id !== cert.id),
                      }))
                    }
                    aria-label="Remove certification"
                    className="rounded p-2 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export function LanguagesSection() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const addLanguage = () => {
    updateActiveResume((prev) => ({
      ...prev,
      languages: [
        ...prev.languages,
        { id: `lang-${Date.now()}`, name: '', proficiency: 'Professional' },
      ],
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">Languages</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            Specify spoken and written language proficiencies.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addLanguage}>
          <Plus className="h-3.5 w-3.5" />
          <span>Add Language</span>
        </Button>
      </div>

      <div className="space-y-2.5">
        {resume.languages.map((lang) => (
          <div
            key={lang.id}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
          >
            <input
              type="text"
              value={lang.name}
              placeholder="Language (e.g. Spanish)"
              onChange={(e) =>
                updateActiveResume((prev) => ({
                  ...prev,
                  languages: prev.languages.map((l) =>
                    l.id === lang.id ? { ...l, name: e.target.value } : l
                  ),
                }))
              }
              className="flex-1 text-sm font-medium text-slate-900 focus:outline-none"
            />
            <select
              value={lang.proficiency}
              onChange={(e) =>
                updateActiveResume((prev) => ({
                  ...prev,
                  languages: prev.languages.map((l) =>
                    l.id === lang.id ? { ...l, proficiency: e.target.value } : l
                  ),
                }))
              }
              className="rounded border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs text-slate-700 focus:outline-none"
            >
              <option value="Native">Native</option>
              <option value="Fluent">Fluent</option>
              <option value="Professional">Professional</option>
              <option value="Conversational">Conversational</option>
            </select>
            <button
              type="button"
              onClick={() =>
                updateActiveResume((prev) => ({
                  ...prev,
                  languages: prev.languages.filter((l) => l.id !== lang.id),
                }))
              }
              aria-label="Remove language"
              className="rounded p-1 text-slate-400 hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export function ReferencesSection() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const addRef = () => {
    updateActiveResume((prev) => ({
      ...prev,
      references: [
        ...prev.references,
        { id: `ref-${Date.now()}`, name: '', title: '', company: '', email: '', phone: '' },
      ],
    }));
  };

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">References</h2>
          <p className="mt-0.5 text-xs text-slate-500">
            List direct references or display a clean “available upon request” note.
          </p>
        </div>
        <Button size="sm" variant="secondary" onClick={addRef}>
          <Plus className="h-3.5 w-3.5" />
          <span>Add Reference</span>
        </Button>
      </div>

      <label className="flex items-center gap-2.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-medium text-slate-700 cursor-pointer">
        <input
          type="checkbox"
          checked={resume.referencesOnRequest}
          onChange={(e) =>
            updateActiveResume((prev) => ({
              ...prev,
              referencesOnRequest: e.target.checked,
            }))
          }
          className="h-3.5 w-3.5 rounded border-slate-300 text-indigo-600 focus:ring-indigo-600"
        />
        <span>Show “Professional references available upon request” when list is empty</span>
      </label>

      <div className="space-y-3.5">
        {resume.references.map((ref) => (
          <div key={ref.id} className="rounded-xl border border-slate-200 bg-white p-4 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-slate-500">Reference Contact</span>
              <button
                type="button"
                onClick={() =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    references: prev.references.filter((r) => r.id !== ref.id),
                  }))
                }
                className="text-xs font-medium text-rose-600 hover:underline cursor-pointer"
              >
                Remove
              </button>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="text"
                value={ref.name}
                placeholder="Full Name"
                onChange={(e) =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    references: prev.references.map((r) =>
                      r.id === ref.id ? { ...r, name: e.target.value } : r
                    ),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
              <input
                type="text"
                value={ref.title}
                placeholder="Title"
                onChange={(e) =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    references: prev.references.map((r) =>
                      r.id === ref.id ? { ...r, title: e.target.value } : r
                    ),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
              <input
                type="text"
                value={ref.company}
                placeholder="Company"
                onChange={(e) =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    references: prev.references.map((r) =>
                      r.id === ref.id ? { ...r, company: e.target.value } : r
                    ),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
              <input
                type="email"
                value={ref.email}
                placeholder="Email"
                onChange={(e) =>
                  updateActiveResume((prev) => ({
                    ...prev,
                    references: prev.references.map((r) =>
                      r.id === ref.id ? { ...r, email: e.target.value } : r
                    ),
                  }))
                }
                className="rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
