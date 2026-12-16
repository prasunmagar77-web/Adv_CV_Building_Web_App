import React from 'react';
import { ArrowLeft } from 'lucide-react';
import { useResumeStore } from '../store/resumeStore';
import { Navbar } from '../components/layout/Navbar';
import { Footer } from '../components/layout/Footer';
import { Templates } from '../components/landing/Templates';

export function TemplatesPage() {
  const navigate = useResumeStore((s) => s.navigate);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFB]">
      <Navbar />
      <div className="mx-auto w-full max-w-[1200px] px-5 sm:px-8 pt-6">
        <button
          type="button"
          onClick={() => navigate('landing')}
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-900 cursor-pointer"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Back to Home</span>
        </button>
      </div>
      <main className="flex-1">
        <Templates />
      </main>
      <Footer />
    </div>
  );
}
