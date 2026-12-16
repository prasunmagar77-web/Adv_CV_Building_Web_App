import React, { useState } from 'react';
import { Menu, Plus, Search } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Sidebar } from '../layout/Sidebar';
import { Button } from '../ui/Button';
import { DashboardOverview } from './DashboardOverview';
import { ResumeCard } from './ResumeCard';
import { CoverLettersView } from './CoverLettersView';
import { AccountSettingsView } from './AccountSettingsView';
import { Templates } from '../landing/Templates';

export function DashboardShell() {
  const dashboardTab = useResumeStore((s) => s.dashboardTab);
  const resumes = useResumeStore((s) => s.resumes);
  const createResume = useResumeStore((s) => s.createResume);
  const userProfile = useResumeStore((s) => s.userProfile);

  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredResumes = resumes.filter(
    (r) =>
      r.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.personal.jobTitle.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const tabTitles = {
    overview: 'Dashboard Overview',
    resumes: 'My Resumes',
    templates: 'Resume Templates',
    'cover-letters': 'Cover Letters',
    settings: 'Account Settings',
  };

  return (
    <div className="min-h-screen bg-[#FAFAFB] flex">
      <Sidebar
        mobileOpen={mobileSidebarOpen}
        onCloseMobile={() => setMobileSidebarOpen(false)}
      />

      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-4 border-b border-slate-200 bg-white/95 backdrop-blur-xs px-5 sm:px-8">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              aria-label="Open sidebar"
              className="lg:hidden rounded-lg p-2 text-slate-600 hover:bg-slate-100 cursor-pointer"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 text-sm">
              <span className="text-slate-400">Workspace</span>
              <span className="text-slate-300">/</span>
              <span className="font-semibold text-slate-900">
                {tabTitles[dashboardTab] ?? 'Dashboard'}
              </span>
            </div>
          </div>

          <Button
            size="sm"
            className="bg-indigo-600 hover:bg-indigo-700"
            onClick={() => createResume(userProfile.defaultTemplate)}
          >
            <Plus className="h-4 w-4" />
            <span>New Resume</span>
          </Button>
        </header>

        <main className="flex-1 p-5 sm:p-8 max-w-[1240px] w-full mx-auto">
          {dashboardTab === 'overview' && <DashboardOverview />}

          {dashboardTab === 'resumes' && (
            <div className="space-y-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
                    My Resumes
                  </h1>
                  <p className="mt-1 text-sm text-slate-600">
                    Manage, duplicate, or open any saved resume draft in the live editor.
                  </p>
                </div>

                <div className="relative w-full sm:w-72">
                  <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search resumes..."
                    className="w-full rounded-lg border border-slate-200 bg-white pl-9 pr-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
                  />
                </div>
              </div>

              {filteredResumes.length === 0 ? (
                <div className="rounded-xl border border-slate-200 bg-white p-12 text-center">
                  <p className="text-sm font-semibold text-slate-900">No matching resumes</p>
                  <p className="mt-1 text-xs text-slate-500">
                    Try a different search term or create a new draft.
                  </p>
                  <Button
                    className="mt-4 bg-indigo-600 hover:bg-indigo-700"
                    onClick={() => createResume(userProfile.defaultTemplate)}
                  >
                    Create New Resume
                  </Button>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filteredResumes.map((res) => (
                    <ResumeCard key={res.id} resume={res} />
                  ))}
                </div>
              )}
            </div>
          )}

          {dashboardTab === 'templates' && (
            <div className="-m-5 sm:-m-8">
              <Templates compactHeading />
            </div>
          )}

          {dashboardTab === 'cover-letters' && <CoverLettersView />}

          {dashboardTab === 'settings' && <AccountSettingsView />}
        </main>
      </div>
    </div>
  );
}
