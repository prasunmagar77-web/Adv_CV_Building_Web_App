import React from 'react';
import { TESTIMONIALS } from '../../data/mockData';

export function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-20 border-b border-slate-200/80">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
            Candidate Outcomes
          </p>
          <h2
            className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
            style={{ textWrap: 'balance' }}
          >
            Trusted by Professionals Landing High-Bar Roles
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item) => (
            <article
              key={item.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-[#FAFAFB] p-6"
            >
              <div>
                <p className="text-xs font-semibold text-indigo-600">{item.metric}</p>
                <blockquote className="mt-3 text-sm leading-relaxed text-slate-700">
                  “{item.quote}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3.5 border-t border-slate-200/80 pt-5">
                <img
                  src={item.avatar}
                  alt={item.name}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-full object-cover border border-slate-200 shrink-0"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">{item.name}</p>
                  <p className="truncate text-xs text-slate-500">
                    {item.role} · {item.company}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
