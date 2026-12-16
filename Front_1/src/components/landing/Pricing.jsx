import React, { useState } from 'react';
import { Check } from 'lucide-react';
import { PRICING_TIERS } from '../../data/mockData';
import { useResumeStore } from '../../store/resumeStore';
import { Button } from '../ui/Button';

export function Pricing() {
  const [annual, setAnnual] = useState(true);
  const createResume = useResumeStore((s) => s.createResume);
  const showToast = useResumeStore((s) => s.showToast);

  return (
    <section id="pricing" className="bg-[#FAFAFB] py-20 border-b border-slate-200/80">
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-indigo-600">
              Transparent Pricing
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-900"
              style={{ textWrap: 'balance' }}
            >
              Plans Built for Every Stage of Your Career
            </h2>
            <p className="mt-3 text-base text-slate-600">
              Start building immediately for free. Upgrade when you want unlimited role-specific
              versions and matched cover letters.
            </p>
          </div>

          <div className="inline-flex items-center gap-1 rounded-lg bg-slate-200/70 p-1 self-start">
            <button
              type="button"
              onClick={() => setAnnual(false)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                !annual ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Monthly
            </button>
            <button
              type="button"
              onClick={() => setAnnual(true)}
              className={`px-3.5 py-1.5 text-xs font-medium rounded-md transition-colors cursor-pointer ${
                annual ? 'bg-white text-slate-900 shadow-2xs' : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              Annual · Save 25%
            </button>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {PRICING_TIERS.map((tier) => {
            const price = annual ? tier.annualPrice : tier.monthlyPrice;
            return (
              <div
                key={tier.id}
                className={`flex flex-col justify-between rounded-xl p-7 ${
                  tier.featured
                    ? 'border-2 border-indigo-600 bg-white shadow-md'
                    : 'border border-slate-200 bg-white'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-slate-500">{tier.audience}</span>
                    {tier.featured && (
                      <span className="font-semibold text-indigo-600">Most Popular</span>
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-bold text-slate-900">{tier.name}</h3>
                  <p className="mt-2 text-sm text-slate-600">{tier.description}</p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    <span className="font-display text-4xl font-bold text-slate-900 tabular-nums">
                      ${price}
                    </span>
                    <span className="text-sm text-slate-500">
                      {price === 0 ? 'forever' : '/ month'}
                    </span>
                  </div>

                  <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6">
                    {tier.limits.map((limit) => (
                      <li key={limit} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                        <span>{limit}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8">
                  <Button
                    variant={tier.featured ? 'primary' : 'secondary'}
                    className={`w-full ${
                      tier.featured ? 'bg-indigo-600 hover:bg-indigo-700 text-white' : ''
                    }`}
                    onClick={() => {
                      showToast(`${tier.name} plan selected`, 'Opening your resume editor.');
                      createResume('modern');
                    }}
                  >
                    {tier.cta}
                  </Button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
