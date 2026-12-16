import React from 'react';
import { useResumeStore } from '../../store/resumeStore';

export function Footer() {
  const navigate = useResumeStore((s) => s.navigate);
  const createResume = useResumeStore((s) => s.createResume);

  const jumpTo = (sectionId) => {
    navigate('landing');
    setTimeout(() => {
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    }, 60);
  };

  return (
    <footer id="about" className="border-t border-slate-200 bg-white no-print">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8 py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <span className="text-lg font-bold tracking-tight text-slate-900">Vellum</span>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600">
              Vellum is a precision CV and cover letter studio designed for candidates who care
              about typographic clarity, ATS compatibility, and fast tailoring across roles.
            </p>
            <p className="mt-4 text-xs text-slate-400">
              Built for modern hiring workflows across engineering, design, finance, and leadership.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 md:col-span-7">
            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Product
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('templates')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    Resume Templates
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => createResume('modern')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    Resume Editor
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard', 'cover-letters')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    Cover Letter Builder
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo('pricing')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    Pricing
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Resources
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo('features')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    ATS Formatting Guide
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo('how-it-works')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    How It Works
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => navigate('dashboard', 'overview')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    Workspace Dashboard
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => jumpTo('testimonials')}
                    className="hover:text-slate-900 cursor-pointer"
                  >
                    Candidate Stories
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-900">
                Connect
              </h4>
              <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                <li>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpTo('hero');
                    }}
                    className="hover:text-slate-900"
                  >
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpTo('hero');
                    }}
                    className="hover:text-slate-900"
                  >
                    X / Twitter
                  </a>
                </li>
                <li>
                  <a
                    href="#hero"
                    onClick={(e) => {
                      e.preventDefault();
                      jumpTo('hero');
                    }}
                    className="hover:text-slate-900"
                  >
                    GitHub
                  </a>
                </li>
                <li>
                  <span className="text-slate-400">hello@vellum.studio</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-100 pt-8 text-xs text-slate-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Vellum Document Systems. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Accessibility</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
