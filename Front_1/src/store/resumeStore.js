import { create } from 'zustand';
import {
  INITIAL_COVER_LETTERS,
  INITIAL_RESUMES,
  TEMPLATES_CATALOG,
  AVATAR_ASSETS,
} from '../data/mockData';

let saveTimeout = null;
let toastTimeout = null;

export const useResumeStore = create((set, get) => ({
  route: 'landing',
  dashboardTab: 'overview',
  activeEditorTab: 'personal',
  resumes: INITIAL_RESUMES,
  activeResumeId: INITIAL_RESUMES[0].id,
  past: [],
  future: [],
  coverLetters: INITIAL_COVER_LETTERS,
  activeCoverLetterId: INITIAL_COVER_LETTERS[0].id,
  saveStatus: 'saved',
  lastSavedTime: 'Just now',
  toast: null,
  signInModalOpen: false,
  isSignedIn: true,
  userProfile: {
    name: 'Maya Linwood',
    email: 'maya.linwood@example.com',
    role: 'Senior Product Designer',
    avatar: AVATAR_ASSETS.user,
    plan: 'Pro',
    defaultTemplate: 'modern',
    showPageNumbers: false,
  },

  navigate: (route, dashboardTab) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    set((state) => ({
      route,
      dashboardTab: dashboardTab ?? state.dashboardTab,
    }));
  },

  setDashboardTab: (tab) => set({ dashboardTab: tab }),

  setActiveEditorTab: (tab) => set({ activeEditorTab: tab }),

  setSignInModalOpen: (open) => set({ signInModalOpen: open }),

  signInDemo: (email) => {
    set((state) => ({
      isSignedIn: true,
      signInModalOpen: false,
      userProfile: {
        ...state.userProfile,
        email: email && email.trim() ? email.trim() : state.userProfile.email,
      },
    }));
    get().showToast('Signed in to workspace', 'Your resume drafts are ready.');
  },

  signOutDemo: () => {
    set({ isSignedIn: false, route: 'landing' });
    get().showToast('Signed out', 'You can continue exploring templates anytime.');
  },

  showToast: (title, description) => {
    if (toastTimeout) clearTimeout(toastTimeout);
    const id = String(Date.now());
    set({ toast: { id, title, description } });
    toastTimeout = setTimeout(() => {
      set((state) => (state.toast?.id === id ? { toast: null } : state));
    }, 3600);
  },

  clearToast: () => set({ toast: null }),

  getActiveResume: () => {
    const { resumes, activeResumeId } = get();
    return resumes.find((r) => r.id === activeResumeId) ?? resumes[0];
  },

  selectResumeForEdit: (id) => {
    set({
      activeResumeId: id,
      past: [],
      future: [],
      route: 'editor',
      activeEditorTab: 'personal',
    });
    window.scrollTo({ top: 0 });
  },

  createResume: (templateId = 'modern', title) => {
    const templateMeta =
      TEMPLATES_CATALOG.find((t) => t.id === templateId) ?? TEMPLATES_CATALOG[0];
    const base = get().resumes[0];
    const newId = `res-${Date.now()}`;
    const newResume = {
      ...JSON.parse(JSON.stringify(base)),
      id: newId,
      title: title || `${templateMeta.name} Draft`,
      updatedAt: 'Just now',
      templateId: templateMeta.id,
      accentColor: templateMeta.defaultAccent,
      fontId: templateMeta.defaultFont,
    };

    set((state) => ({
      resumes: [newResume, ...state.resumes],
      activeResumeId: newId,
      past: [],
      future: [],
      route: 'editor',
      activeEditorTab: 'personal',
    }));
    window.scrollTo({ top: 0 });
    get().showToast('Created new resume', `Loaded ${templateMeta.name} template.`);
    return newId;
  },

  duplicateResume: (id) => {
    const target = get().resumes.find((r) => r.id === id);
    if (!target) return;
    const copyId = `res-${Date.now()}`;
    const copy = {
      ...JSON.parse(JSON.stringify(target)),
      id: copyId,
      title: `${target.title} (Copy)`,
      updatedAt: 'Just now',
    };
    set((state) => ({
      resumes: [copy, ...state.resumes],
    }));
    get().showToast('Resume duplicated', `"${copy.title}" added to your workspace.`);
  },

  deleteResume: (id) => {
    const { resumes, activeResumeId } = get();
    if (resumes.length <= 1) {
      get().showToast(
        'Cannot delete last resume',
        'Keep at least one resume in your workspace.'
      );
      return;
    }
    const nextResumes = resumes.filter((r) => r.id !== id);
    set({
      resumes: nextResumes,
      activeResumeId: activeResumeId === id ? nextResumes[0].id : activeResumeId,
    });
    get().showToast('Resume deleted', 'Removed from your drafts.');
  },

  applyTemplateToActive: (templateId) => {
    const meta = TEMPLATES_CATALOG.find((t) => t.id === templateId);
    get().updateActiveResume((prev) => ({
      ...prev,
      templateId,
      accentColor: meta ? meta.defaultAccent : prev.accentColor,
      fontId: meta ? meta.defaultFont : prev.fontId,
    }));
    if (meta) {
      get().showToast(`Switched to ${meta.name}`, 'Layout and typography updated.');
    }
  },

  updateActiveResume: (updater, recordHistory = true) => {
    const current = get().getActiveResume();
    const updated = {
      ...updater(current),
      updatedAt: 'Just now',
    };

    if (saveTimeout) clearTimeout(saveTimeout);

    set((state) => ({
      resumes: state.resumes.map((r) => (r.id === current.id ? updated : r)),
      past: recordHistory ? [...state.past.slice(-24), current] : state.past,
      future: recordHistory ? [] : state.future,
      saveStatus: 'saving',
    }));

    saveTimeout = setTimeout(() => {
      set({ saveStatus: 'saved', lastSavedTime: 'Just now' });
    }, 450);
  },

  moveSection: (section, direction) => {
    get().updateActiveResume((prev) => {
      const idx = prev.sectionOrder.indexOf(section);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.sectionOrder.length) return prev;
      const nextOrder = [...prev.sectionOrder];
      const [item] = nextOrder.splice(idx, 1);
      nextOrder.splice(targetIdx, 0, item);
      return { ...prev, sectionOrder: nextOrder };
    });
  },

  setAccentColor: (color) => {
    get().updateActiveResume((prev) => ({ ...prev, accentColor: color }));
  },

  setFontId: (fontId) => {
    get().updateActiveResume((prev) => ({ ...prev, fontId }));
  },

  undo: () => {
    const { past, future } = get();
    if (past.length === 0) return;
    const current = get().getActiveResume();
    const previous = past[past.length - 1];
    set((state) => ({
      resumes: state.resumes.map((r) => (r.id === current.id ? previous : r)),
      past: state.past.slice(0, -1),
      future: [current, ...future],
      saveStatus: 'saved',
    }));
  },

  redo: () => {
    const { future } = get();
    if (future.length === 0) return;
    const current = get().getActiveResume();
    const next = future[0];
    set((state) => ({
      resumes: state.resumes.map((r) => (r.id === current.id ? next : r)),
      past: [...state.past, current],
      future: state.future.slice(1),
      saveStatus: 'saved',
    }));
  },

  selectCoverLetter: (id) => set({ activeCoverLetterId: id }),

  createCoverLetter: () => {
    const newId = `cl-${Date.now()}`;
    const newDoc = {
      id: newId,
      title: 'Untitled Cover Letter',
      company: 'Target Company',
      role: 'Role Title',
      recipientName: 'Hiring Manager',
      updatedAt: 'Just now',
      body: `Dear Hiring Manager,\n\nI am excited to apply for the open position at your organization. With proven impact delivering measurable product and engineering outcomes, I look forward to contributing to your team.\n\nSincerely,\n${get().userProfile.name}`,
    };
    set((state) => ({
      coverLetters: [newDoc, ...state.coverLetters],
      activeCoverLetterId: newId,
    }));
    get().showToast('Cover letter created', 'Ready to customize.');
  },

  updateCoverLetter: (id, patch) => {
    set((state) => ({
      coverLetters: state.coverLetters.map((c) =>
        c.id === id ? { ...c, ...patch, updatedAt: 'Just now' } : c
      ),
    }));
  },

  deleteCoverLetter: (id) => {
    const { coverLetters, activeCoverLetterId } = get();
    if (coverLetters.length <= 1) return;
    const next = coverLetters.filter((c) => c.id !== id);
    set({
      coverLetters: next,
      activeCoverLetterId: activeCoverLetterId === id ? next[0].id : activeCoverLetterId,
    });
    get().showToast('Cover letter deleted');
  },

  updateUserProfile: (patch) => {
    set((state) => ({
      userProfile: { ...state.userProfile, ...patch },
    }));
    get().showToast('Settings updated', 'Your workspace preferences have been saved.');
  },
}));

export function computeResumeCompletion(resume) {
  const checks = [
    {
      label: 'Contact details',
      done: Boolean(
        resume.personal.fullName.trim() &&
          resume.personal.email.trim() &&
          resume.personal.jobTitle.trim()
      ),
    },
    { label: 'Profile summary', done: resume.summary.trim().length >= 40 },
    {
      label: 'Work experience',
      done: resume.experience.length > 0 && Boolean(resume.experience[0].company),
    },
    {
      label: 'Education history',
      done: resume.education.length > 0 && Boolean(resume.education[0].institution),
    },
    { label: 'Core skills (3+)', done: resume.skills.length >= 3 },
    {
      label: 'Projects or certifications',
      done: resume.projects.length > 0 || resume.certifications.length > 0,
    },
  ];
  const completed = checks.filter((c) => c.done).length;
  return {
    percent: Math.round((completed / checks.length) * 100),
    checks,
  };
}
