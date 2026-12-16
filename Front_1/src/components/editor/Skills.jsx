import React, { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function Skills() {
  const resume = useResumeStore(
    (s) => s.resumes.find((r) => r.id === s.activeResumeId) ?? s.resumes[0]
  );
  const updateActiveResume = useResumeStore((s) => s.updateActiveResume);

  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillLevel, setNewSkillLevel] = useState('Advanced');

  const addSkill = (e) => {
    e.preventDefault();
    if (!newSkillName.trim()) return;
    const item = {
      id: `sk-${Date.now()}`,
      name: newSkillName.trim(),
      category: 'Core',
      level: newSkillLevel,
    };
    updateActiveResume((prev) => ({
      ...prev,
      skills: [...prev.skills, item],
    }));
    setNewSkillName('');
  };

  const removeSkill = (id) => {
    updateActiveResume((prev) => ({
      ...prev,
      skills: prev.skills.filter((s) => s.id !== id),
    }));
  };

  const updateSkill = (id, patch) => {
    updateActiveResume((prev) => ({
      ...prev,
      skills: prev.skills.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-base font-bold text-slate-900">Skills &amp; Capabilities</h2>
        <p className="mt-0.5 text-xs text-slate-500">
          Add technical, design, or leadership competencies tailored to the job description.
        </p>
      </div>

      <form onSubmit={addSkill} className="flex flex-wrap items-center gap-2">
        <input
          type="text"
          value={newSkillName}
          onChange={(e) => setNewSkillName(e.target.value)}
          placeholder="Add a skill (e.g. Product Strategy)"
          className="flex-1 min-w-[180px] rounded-lg border border-slate-200 px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
        />
        <select
          value={newSkillLevel}
          onChange={(e) => setNewSkillLevel(e.target.value)}
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none"
        >
          <option value="Expert">Expert</option>
          <option value="Advanced">Advanced</option>
          <option value="Intermediate">Intermediate</option>
        </select>
        <Button type="submit" size="md" className="bg-indigo-600 hover:bg-indigo-700">
          <Plus className="h-4 w-4" />
          <span>Add</span>
        </Button>
      </form>

      <div className="space-y-2">
        {resume.skills.map((skill) => (
          <div
            key={skill.id}
            className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2"
          >
            <input
              type="text"
              value={skill.name}
              onChange={(e) => updateSkill(skill.id, { name: e.target.value })}
              className="flex-1 text-sm font-medium text-slate-900 focus:outline-none"
            />
            <select
              value={skill.level}
              onChange={(e) => updateSkill(skill.id, { level: e.target.value })}
              className="rounded border border-slate-200 bg-slate-50 px-2 py-1 text-xs text-slate-700 focus:outline-none"
            >
              <option value="Expert">Expert</option>
              <option value="Advanced">Advanced</option>
              <option value="Intermediate">Intermediate</option>
            </select>
            <button
              type="button"
              onClick={() => removeSkill(skill.id)}
              aria-label={`Remove ${skill.name}`}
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
