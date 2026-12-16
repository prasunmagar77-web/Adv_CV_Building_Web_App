import React from 'react';
import { AlertCircle } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';

export function PersonalInfo() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const updateField = (field, value) => {
    updateActiveResume((prev) => ({
      ...prev,
      personal: { ...prev.personal, [field]: value },
    }));
  };

  const { personal } = resume;
  const emailInvalid =
    personal.email.trim().length > 0 &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email.trim());
  const nameMissing = personal.fullName.trim().length === 0;

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900">Personal Information</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Contact details displayed in the header of your resume.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Full Name <span className="text-rose-500">*</span>
          </label>
          <input
            type="text"
            value={personal.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="e.g. Maya Linwood"
            className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none ${
              nameMissing
                ? 'border-rose-300 focus:border-rose-500'
                : 'border-slate-200 focus:border-indigo-600'
            }`}
          />
          {nameMissing && (
            <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Full name is required for your resume header.</span>
            </p>
          )}
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Professional Title
          </label>
          <input
            type="text"
            value={personal.jobTitle}
            onChange={(e) => updateField('jobTitle', e.target.value)}
            placeholder="e.g. Senior Product Designer"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Email Address
          </label>
          <input
            type="email"
            value={personal.email}
            onChange={(e) => updateField('email', e.target.value)}
            placeholder="name@example.com"
            className={`w-full rounded-lg border px-3 py-2 text-sm text-slate-900 focus:outline-none ${
              emailInvalid
                ? 'border-rose-300 focus:border-rose-500'
                : 'border-slate-200 focus:border-indigo-600'
            }`}
          />
          {emailInvalid && (
            <p className="mt-1 flex items-center gap-1 text-xs text-rose-600">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>Enter a valid email format.</span>
            </p>
          )}
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Phone Number
          </label>
          <input
            type="tel"
            value={personal.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            placeholder="+1 (415) 555-0140"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">Location</label>
          <input
            type="text"
            value={personal.location}
            onChange={(e) => updateField('location', e.target.value)}
            placeholder="City, State or Country"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1">
            Website / Portfolio
          </label>
          <input
            type="text"
            value={personal.website}
            onChange={(e) => updateField('website', e.target.value)}
            placeholder="yourname.design"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>

        <div className="sm:col-span-2">
          <label className="block text-xs font-medium text-slate-700 mb-1">
            LinkedIn Profile
          </label>
          <input
            type="text"
            value={personal.linkedin}
            onChange={(e) => updateField('linkedin', e.target.value)}
            placeholder="linkedin.com/in/username"
            className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}
