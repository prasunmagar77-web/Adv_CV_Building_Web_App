import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  CheckSquare,
  Download,
  Eye,
  FileText,
  Layers,
  SlidersHorizontal,
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const FEATURES = [
  {
    num: '01',
    title: 'Professional Resume Templates',
    description:
      'Five thoughtfully proportioned layouts spanning Modern, Swiss Minimal, Executive, Creative, and strict ATS-Friendly structures.',
    icon: Layers,
    span: 'lg:col-span-7',
    highlight: 'Switch entire document layouts with one click — zero reformatting.',
  },
  {
    num: '02',
    title: 'ATS-Friendly Formatting',
    description:
      'Clean heading hierarchies, logical reading order, and standard font encoding ensure applicant tracking software parses every role accurately.',
    icon: CheckSquare,
    span: 'lg:col-span-5',
    highlight: 'Verified reading flow across Workday, Greenhouse, and Lever.',
  },
  {
    num: '03',
    title: 'Live Resume Preview',
    description:
      'Watch every edit render instantaneously on a true A4-proportioned canvas with zoom controls and distraction-free full-screen review.',
    icon: Eye,
    span: 'lg:col-span-5',
    highlight: 'Zero guesswork between editing fields and exported output.',
  },
  {
    num: '04',
    title: 'Easy Customization',
    description:
      'Reorder resume sections, adjust accent colors, and switch between geometric sans, neutral sans, serif, and monospace typography.',
    icon: SlidersHorizontal,
    span: 'lg:col-span-7',
    highlight: 'Granular control over sections, spacing, and visual emphasis.',
  },
  {
    num: '05',
    title: 'Multiple Export Options',
    description:
      'Generate crisp, vector-sharp PDFs with preserved margins and clean typography, or print directly from your browser.',
    icon: Download,
    span: 'lg:col-span-6',
    highlight: 'A4 print-calibrated stylesheets built directly into the canvas.',
  },
  {
    num: '06',
    title: 'Cover Letter Builder',
    description:
      'Craft matching cover letters right alongside your resume drafts inside the workspace dashboard so every application feels cohesive.',
    icon: FileText,
    span: 'lg:col-span-6',
    highlight: 'Manage tailored cover letters per company in one place.',
  },
];

export function Features() {
  const sectionRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="features"
      ref={sectionRef}
      className="bg-[#FAFAFB] py-20 border-b border-slate-200/80"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Built for Focused Authoring
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Every Tool Needed to Craft an Exceptional Application
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Designed with the precision of modern productivity software — clean structure on the
            left, live A4 typesetting on the right.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-12">
          {FEATURES.map((feat) => {
            const Icon = feat.icon;
            return (
              <div
                key={feat.num}
                className={`feature-card ${feat.span} flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-7 transition-colors hover:border-slate-300`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold tracking-wider text-slate-400 tabular-nums">
                      {feat.num}.
                    </span>
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600">
                      <Icon className="h-4 w-4" />
                    </div>
                  </div>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-slate-900">
                    {feat.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {feat.description}
                  </p>
                </div>
                <p className="mt-6 pt-4 border-t border-slate-100 text-xs font-medium text-slate-500">
                  {feat.highlight}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
