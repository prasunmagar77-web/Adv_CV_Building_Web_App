import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ArrowRight, CheckCircle2, FileCheck2, Sparkles } from 'lucide-react';
import { INITIAL_RESUMES } from '../../data/mockData';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';
import { ProgressBar } from '../ui/ProgressBar';
import { ResumeDocumentSheet } from '../editor/ResumeDocumentSheet';
import { Hero3DCanvas } from './Hero3DCanvas';

export function Hero() {
  const createResume = useResumeStore((s) => s.createResume);
  const navigate = useResumeStore((s) => s.navigate);
  const rootRef = useRef(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !rootRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-preview-frame', {
        y: 28,
        opacity: 0,
        scale: 0.97,
        duration: 0.85,
        delay: 0.15,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.from('.hero-float-card', {
        y: 16,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        delay: 0.35,
        ease: 'power2.out',
        clearProps: 'transform',
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  const heroSample = INITIAL_RESUMES[0];

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative overflow-hidden border-b border-slate-200/80 bg-[#FAFAFB]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage: 'radial-gradient(#CBD5E1 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative mx-auto max-w-[1200px] px-5 sm:px-8 pt-12 pb-16 lg:pt-16 lg:pb-24">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-6 space-y-6">
            <p className="hero-stagger text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
              Precision Resume &amp; Cover Letter Studio
            </p>

            <h1
              className="hero-stagger font-display font-bold tracking-tight text-slate-900 leading-[1.08]"
              style={{
                fontSize: 'clamp(2.35rem, 4.2vw, 3.75rem)',
                textWrap: 'balance',
              }}
            >
              Build a Resume That Opens Doors.
            </h1>

            <p className="hero-stagger max-w-xl text-base sm:text-lg leading-relaxed text-slate-600">
              Create professional, ATS-friendly resumes in minutes. Choose a template,
              customize your details, and download your resume.
            </p>

            <div className="hero-stagger flex flex-wrap items-center gap-3.5 pt-1">
              <Button
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 text-sm font-semibold shadow-sm"
                onClick={() => createResume('modern')}
              >
                <span>Create My Resume</span>
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="px-5 py-3 text-sm font-semibold"
                onClick={() => navigate('templates')}
              >
                Explore Templates
              </Button>
            </div>

            <div className="hero-stagger pt-4 border-t border-slate-200/80 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
              <span>5 studio-grade A4 templates</span>
              <span aria-hidden="true">·</span>
              <span>Real-time live preview</span>
              <span aria-hidden="true">·</span>
              <span>Clean PDF export</span>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[440px] sm:min-h-[520px] flex items-center justify-center">
            <Hero3DCanvas />

            <div className="hero-preview-frame relative z-10 w-full max-w-[400px] rounded-xl border border-slate-200/90 bg-white p-2 shadow-[0_24px_60px_-15px_rgba(15,23,42,0.16)]">
              <div className="relative overflow-hidden rounded-lg border border-slate-100 bg-white aspect-[210/270]">
                <div
                  className="origin-top-left pointer-events-none select-none"
                  style={{
                    width: '794px',
                    transform: 'scale(0.483)',
                  }}
                >
                  <ResumeDocumentSheet resume={heroSample} />
                </div>
              </div>
            </div>

            <div className="hero-float-card hidden sm:flex absolute -left-2 top-8 z-20 items-center gap-3 rounded-xl border border-slate-200 bg-white/96 px-4 py-3 shadow-lg">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                <FileCheck2 className="h-4 w-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-900">ATS-Friendly Format</p>
                <p className="text-[11px] text-slate-500">Clean hierarchy · Zero parser traps</p>
              </div>
            </div>

            <div className="hero-float-card hidden sm:block absolute -right-2 bottom-10 z-20 w-56 rounded-xl border border-slate-200 bg-white/96 p-3.5 shadow-lg">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-900 flex items-center gap-1.5">
                  <CheckCircle2 className="h-3.5 w-3.5 text-indigo-600" />
                  Resume Score
                </span>
                <span className="font-bold text-indigo-600 tabular-nums">98 / 100</span>
              </div>
              <ProgressBar value={96} label="Completion" accentColor="#4F46E5" />
            </div>

            <div className="hero-float-card hidden md:flex absolute right-4 top-5 z-20 items-center gap-2 rounded-lg border border-slate-200 bg-white/95 px-3 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-indigo-600" />
              <span>Meridian Modern</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
