import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    step: '01',
    title: 'Choose Your Template',
    description:
      'Select from five recruiter-tested A4 layouts tailored for modern product teams, executive leadership, or strict ATS pipelines.',
    detail: 'Instant layout switching with preserved content',
  },
  {
    step: '02',
    title: 'Add Your Information',
    description:
      'Fill in structured sections for experience, education, skills, projects, and certifications while watching your resume update live.',
    detail: 'Reorder sections, customize accent colors & fonts',
  },
  {
    step: '03',
    title: 'Download Your Resume',
    description:
      'Review in full-screen preview mode, run a final completion check, and export a clean print-ready PDF ready for applications.',
    detail: 'Crisp typography and exact A4 proportions',
  },
];

export function HowItWorks() {
  const ref = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !ref.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.how-step', {
        y: 20,
        opacity: 0,
        duration: 0.6,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 80%',
          once: true,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={ref}
      className="bg-white py-20 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Simple Workflow
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            From Blank Draft to Application-Ready in Three Steps
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
          {STEPS.map((item, idx) => (
            <div
              key={item.step}
              className="how-step relative flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFB] p-7"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-slate-900 text-sm font-bold text-white tabular-nums">
                    {item.step}
                  </span>
                  {idx < STEPS.length - 1 && (
                    <span className="hidden md:block h-px w-12 bg-slate-200" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-6 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
              <p className="mt-6 pt-4 border-t border-slate-200/80 text-xs font-medium text-indigo-600">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
