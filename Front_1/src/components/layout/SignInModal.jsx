import React, { useState } from 'react';
import { useResumeStore } from '../../store/resumeStore';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { useForm } from "react-hook-form"

export function SignInModal() {

  const {register, handleSubmit} = useForm();
  const open = useResumeStore((s) => s.signInModalOpen);
  const setOpen = useResumeStore((s) => s.setSignInModalOpen);
  const signInDemo = useResumeStore((s) => s.signInDemo);
  const navigate = useResumeStore((s) => s.navigate);

  const [email, setEmail] = useState('maya.linwood@example.com');
  const [password, setPassword] = useState('••••••••••••');
  const [error, setError] = useState('');


  const submitForm = (data) => {
    console.log(data);
  }
 
  return (
    <Modal
      open={open}
      onClose={() => setOpen(false)}
      title="Sign in to Vellum"
      subtitle="Access your saved resumes, cover letters, and template presets."
      maxWidth="max-w-md"
    >
      <form onSubmit={handleSubmit(submitForm)} className="p-6 space-y-4">
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">
            Work or Personal Email
          </label>
          <input
            type="email"
            value={email} 
            {...register("email")}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/15"
            placeholder="name@company.com"
          />
        </div>
        <div>
          <label className="block text-xs font-medium text-slate-700 mb-1.5">Password</label>
          <input
            type="password"
            {...register("password")}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full rounded-lg border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 focus:border-indigo-600 focus:outline-none focus:ring-2 focus:ring-indigo-600/15"
          />
        </div>
        {error && <p className="text-xs font-medium text-rose-600">{error}</p>}

        <div className="pt-2 flex items-center justify-end gap-2.5">
          <Button type="button" variant="ghost" onClick={() => setOpen(false)}>
            Cancel
          </Button>
          <Button type="submit" className="bg-indigo-600 hover:bg-indigo-700">
            Continue to Workspace
          </Button>
        </div>
      </form>
    </Modal>
  );
}
