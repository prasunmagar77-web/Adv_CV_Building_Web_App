import React from 'react';
import { ArrowRight, CheckCircle2, Circle, Plus } from 'lucide-react';
import { TEMPLATES_CATALOG } from '../../data/mockData';
import { computeResumeCompletion, useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { ResumeCard } from './ResumeCard';

export function DashboardOverview() {
  const resumes = useResumeStore((s) => s.resumes);
  const coverLetters = useResumeStore((s) => s.coverLetters);
  const userProfile = useResumeStore((s) => s.userProfile);
  const createResume = useResumeStore((s) => s.createResume);
  const selectResumeForEdit = useResumeStore((s) => s.selectResumeForEdit);
  const setDashboardTab = useResumeStore((s) => s.setDashboardTab);

  const primaryResume = resumes[0];
  const completion = computeResumeCompletion(primaryResume);
  const avgCompletion = Math.round(
    resumes.reduce((acc, r) => acc + computeResumeCompletion(r).percent, 0) / resumes.length
  );

  const stats = [
    { label: 'Active Resumes', value: String(resumes.length), meta: 'Ready to export' },
    { label: 'Average Completion', value: `${avgCompletion}%`, meta: 'Across all drafts' },
    { label: 'Cover Letters', value: String(coverLetters.length), meta: 'Tailored drafts' },
    { label: 'Workspace Plan', value: userProfile.plan, meta: 'All templates unlocked' },
  ];

  const recommendedTemplates = TEMPLATES_CATALOG.slice(0, 3);

  return (
    <div className="space-y-8">
      <div className="flex flex-col justify-between gap-5 rounded-xl border border-slate-200 bg-white p-6 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
            Welcome back, {userProfile.name.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Continue refining your resume drafts or spin up a tailored version for your next role.
          </p>
        </div>
        <Button
          className="bg-indigo-600 hover:bg-indigo-700 text-white"
          onClick={() => createResume(userProfile.defaultTemplate)}
        >
          <Plus className="h-4 w-4" />
          <span>Create New Resume</span>
        </Button>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-xl border border-slate-200 bg-white p-5">
            <p className="text-xs font-medium text-slate-500">{stat.label}</p>
            <p className="mt-2 font-display text-2xl font-bold text-slate-900 tabular-nums">
              {stat.value}
            </p>
            <p className="mt-1 text-xs text-slate-400">{stat.meta}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-12">
        <div className="xl:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-slate-900">Recent Resumes</h2>
            <button
              type="button"
              onClick={() => setDashboardTab('resumes')}
              className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
            >
              View all ({resumes.length})
            </button>
          </div>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {resumes.slice(0, 3).map((res) => (
              <ResumeCard key={res.id} resume={res} />
            ))}
          </div>
        </div>

        <div className="xl:col-span-4 rounded-xl border border-slate-200 bg-white p-6 flex flex-col justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Resume Readiness</h2>
            <p className="mt-1 text-xs text-slate-500 truncate">{primaryResume.title}</p>

            <div className="mt-4">
              <ProgressBar
                value={completion.percent}
                label="Section completeness"
                heightClass="h-2"
              />
            </div>

            <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4">
              {completion.checks.map((item) => (
                <li key={item.label} className="flex items-center gap-2.5 text-sm">
                  {item.done ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600" />
                  ) : (
                    <Circle className="h-4 w-4 shrink-0 text-slate-300" />
                  )}
                  <span className={item.done ? 'text-slate-700' : 'text-slate-400'}>
                    {item.label}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <Button
            variant="secondary"
            className="mt-6 w-full"
            onClick={() => selectResumeForEdit(primaryResume.id)}
          >
            <span>Open in Editor</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-bold text-slate-900">Recommended Templates</h2>
            <p className="text-xs text-slate-500">
              Start a new draft pre-configured with balanced A4 margins.
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDashboardTab('templates')}
            className="text-xs font-semibold text-indigo-600 hover:text-indigo-700 cursor-pointer"
          >
            Browse all 5
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {recommendedTemplates.map((tpl) => (
            <div
              key={tpl.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5"
            >
              <div>
                <div className="flex items-center justify-between text-xs text-slate-500">
                  <span>{tpl.category}</span>
                  <span className="tabular-nums">ATS {tpl.atsScore}%</span>
                </div>
                <h3 className="mt-1.5 text-sm font-bold text-slate-900">{tpl.name}</h3>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">{tpl.description}</p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                className="mt-4 w-full"
                onClick={() => createResume(tpl.id)}
              >
                Use {tpl.name}
              </Button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
