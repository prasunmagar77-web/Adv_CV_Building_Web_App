import React from 'react';
import { ArrowRight } from 'lucide-react';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function FinalCTA() {
  const createResume = useResumeStore((s) => s.createResume);
  const navigate = useResumeStore((s) => s.navigate);

  return (
    <section className="bg-slate-900 py-20 text-white">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <h2
              className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Your Next Opportunity Starts Here.
            </h2>
            <p className="mt-3 text-base text-slate-300">
              Launch the interactive resume editor in seconds. No sign-up required to start
              customizing your layout and previewing your A4 document.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <Button
              size="lg"
              className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-3 font-semibold"
              onClick={() => createResume('modern')}
            >
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button
              size="lg"
              variant="secondary"
              className="bg-white/10 text-white border-white/20 hover:bg-white/15 px-5 py-3"
              onClick={() => navigate('dashboard', 'overview')}
            >
              Open Dashboard
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
