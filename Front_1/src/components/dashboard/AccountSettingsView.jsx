import React, { useState } from 'react';
import { TEMPLATES_CATALOG } from '../../data/mockData';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function AccountSettingsView() {
  const userProfile = useResumeStore((s) => s.userProfile);
  const updateUserProfile = useResumeStore((s) => s.updateUserProfile);
  const signOutDemo = useResumeStore((s) => s.signOutDemo);

  const [name, setName] = useState(userProfile.name);
  const [email, setEmail] = useState(userProfile.email);
  const [role, setRole] = useState(userProfile.role);
  const [defaultTemplate, setDefaultTemplate] = useState(userProfile.defaultTemplate);

  const handleSave = (e) => {
    e.preventDefault();
    updateUserProfile({ name, email, role, defaultTemplate });
  };

  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-900">
          Account Settings
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Manage your profile defaults and preferred resume layout settings.
        </p>
      </div>

      <form
        onSubmit={handleSave}
        className="rounded-xl border border-slate-200 bg-white p-6 space-y-5"
      >
        <div className="flex items-center gap-4 pb-5 border-b border-slate-100">
          <img
            src={userProfile.avatar}
            alt={userProfile.name}
            referrerPolicy="no-referrer"
            className="h-14 w-14 rounded-full object-cover border border-slate-200"
          />
          <div>
            <p className="text-sm font-bold text-slate-900">{userProfile.name}</p>
            <p className="text-xs text-slate-500">
              {userProfile.plan} Subscription · Local workspace session
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">Email Address</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Default Role Title
            </label>
            <input
              type="text"
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-700 mb-1">
              Default Template for New Drafts
            </label>
            <select
              value={defaultTemplate}
              onChange={(e) => setDefaultTemplate(e.target.value)}
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 bg-white focus:border-indigo-600 focus:outline-none"
            >
              {TEMPLATES_CATALOG.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name} ({t.category})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
          <Button type="button" variant="danger" size="sm" onClick={signOutDemo}>
            Sign Out
          </Button>
          <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
            Save Preferences
          </Button>
        </div>
      </form>
    </div>
  );
}
