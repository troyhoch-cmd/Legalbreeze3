import { Check, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const tiers = [
  {
    name: 'Solo',
    price: '$49',
    cadence: '/month',
    tagline: 'Independent lawyers and paralegals',
    features: [
      '1 user, unlimited matters',
      '150 documents per month',
      'Research, review, draft, analyze',
      'Source-linked citations',
      'Export to Word & PDF',
    ],
    cta: { label: 'Start free workspace', to: '/signup' },
    highlight: false,
  },
  {
    name: 'Firm',
    price: '$149',
    cadence: '/seat/month',
    tagline: 'Small firms of 2 to 15 attorneys',
    features: [
      'Shared matter workspaces',
      'Firm playbooks & templates',
      '500 documents per seat / month',
      'Audit logs & role-based access',
      'Priority email support',
      'Guided onboarding',
    ],
    cta: { label: 'Start 14-day evaluation', to: '/guided-evaluation' },
    highlight: true,
  },
  {
    name: 'Firm Plus',
    price: 'Custom',
    cadence: '',
    tagline: 'Mid-size firms with admin & compliance needs',
    features: [
      'Everything in Firm',
      'SAML SSO & SCIM',
      'Unlimited document volume',
      'Configurable retention & DLP',
      'Dedicated onboarding manager',
      'SOC 2 report & DPA',
    ],
    cta: { label: 'Talk to sales', to: '/contact' },
    highlight: false,
  },
];

export default function PricingPreview() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="pricing-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-4">
          <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Priced To Own</p>
          <h2 id="pricing-heading" className="text-heading font-bold text-white mb-4">
            Transparent pricing. No enterprise contract required.
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            If LegalBreeze saves your team one billable hour per month, it pays for itself. Cancel anytime. First matter is free.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-10">
          {tiers.map((t) => (
            <article
              key={t.name}
              className={`relative rounded-2xl p-6 flex flex-col ${
                t.highlight
                  ? 'border-2 border-brand-500 bg-gradient-to-b from-brand-500/[0.08] to-slate-900/50 shadow-xl shadow-brand-500/10'
                  : 'border border-slate-800 bg-slate-900/40'
              }`}
            >
              {t.highlight && (
                <span className="absolute -top-3 left-6 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-brand-500 text-white">
                  Most firms
                </span>
              )}
              <h3 className="text-xl font-bold text-white mb-1">{t.name}</h3>
              <p className="text-xs text-slate-400 mb-5">{t.tagline}</p>
              <div className="flex items-baseline gap-1 mb-5">
                <span className="text-4xl font-extrabold text-white">{t.price}</span>
                <span className="text-sm text-slate-400">{t.cadence}</span>
              </div>
              <ul className="space-y-2.5 mb-6 flex-1">
                {t.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-slate-300">
                    <Check className="w-4 h-4 text-accent-400 shrink-0 mt-0.5" strokeWidth={2.5} aria-hidden="true" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                to={t.cta.to}
                className={`inline-flex items-center justify-center gap-1.5 w-full px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-slate-950 ${
                  t.highlight
                    ? 'bg-brand-500 text-white hover:bg-brand-600'
                    : 'bg-slate-800 text-white hover:bg-slate-700 border border-slate-700'
                }`}
              >
                {t.cta.label}
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1.5"><Check className="w-3 h-3 text-accent-500" aria-hidden="true" /> Cancel anytime</span>
            <span className="inline-flex items-center gap-1.5"><Check className="w-3 h-3 text-accent-500" aria-hidden="true" /> First matter free</span>
            <span className="inline-flex items-center gap-1.5"><Check className="w-3 h-3 text-accent-500" aria-hidden="true" /> No enterprise contract</span>
            <span className="inline-flex items-center gap-1.5"><Check className="w-3 h-3 text-accent-500" aria-hidden="true" /> No credit card to try</span>
          </div>
          <Link to="/pricing" className="text-sm font-semibold text-brand-400 hover:text-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 rounded">
            Compare plans in detail
          </Link>
        </div>
      </div>
    </section>
  );
}
