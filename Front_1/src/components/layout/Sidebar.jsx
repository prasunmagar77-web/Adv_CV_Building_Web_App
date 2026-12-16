import React from 'react';
import {
  FileText,
  FolderKanban,
  LayoutDashboard,
  LayoutGrid,
  Mail,
  Plus,
  Settings,
  ArrowLeft,
  X,
} from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';

export function Sidebar({ mobileOpen, onCloseMobile }) {
  const dashboardTab = useResumeStore((s) => s.dashboardTab);
  const setDashboardTab = useResumeStore((s) => s.setDashboardTab);
  const createResume = useResumeStore((s) => s.createResume);
  const navigate = useResumeStore((s) => s.navigate);
  const userProfile = useResumeStore((s) => s.userProfile);

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard className="h-4 w-4" /> },
    { id: 'resumes', label: 'My Resumes', icon: <FileText className="h-4 w-4" /> },
    { id: 'templates', label: 'Resume Templates', icon: <LayoutGrid className="h-4 w-4" /> },
    { id: 'cover-letters', label: 'Cover Letters', icon: <Mail className="h-4 w-4" /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings className="h-4 w-4" /> },
  ];

  const content = (
    <div className="flex h-full flex-col justify-between bg-white border-r border-slate-200 w-[260px]">
      <div>
        <div className="flex h-16 items-center justify-between px-5 border-b border-slate-100">
          <button
            type="button"
            onClick={() => navigate('landing')}
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 cursor-pointer"
          >
            <FolderKanban className="h-4 w-4 text-indigo-600" />
            <span>Vellum</span>
          </button>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="lg:hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-4">
          <button
            type="button"
            onClick={() => {
              onCloseMobile();
              createResume(userProfile.defaultTemplate);
            }}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-medium text-white hover:bg-indigo-700 transition-colors shadow-2xs cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Create New Resume</span>
          </button>
        </div>

        <nav className="px-3 space-y-1" aria-label="Dashboard navigation">
          {navItems.map((item) => {
            const active = dashboardTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setDashboardTab(item.id);
                  onCloseMobile();
                }}
                className={`w-full flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-slate-100 text-slate-900 font-semibold'
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={active ? 'text-indigo-600' : 'text-slate-400'}>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="border-t border-slate-100 p-4 space-y-3">
        <div className="flex items-center gap-3">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            referrerPolicy="no-referrer"
            className="h-9 w-9 rounded-full object-cover border border-slate-200 shrink-0"
          />
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold text-slate-900">{userProfile.name}</p>
            <p className="truncate text-xs text-slate-500">{userProfile.plan} Plan</p>
          </div>
        </div>
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="w-full flex items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Landing Page</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:block shrink-0 h-screen sticky top-0">{content}</aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <div
            className="fixed inset-0 bg-slate-950/40"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <div className="relative z-10 h-full">{content}</div>
        </div>
      )}
    </>
  );
}
