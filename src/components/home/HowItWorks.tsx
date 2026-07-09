import { ArrowRight, Zap, DollarSign, Settings, ShieldCheck, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const competitors = [
  { name: 'Harvey', target: 'AmLaw 100', pricing: 'Enterprise', complexity: 'Heavy', forYou: false },
  { name: 'CoCounsel', target: 'Large firms', pricing: 'High', complexity: 'Moderate', forYou: false },
  { name: 'Spellbook', target: 'Transactional', pricing: 'Moderate', complexity: 'Narrow', forYou: false },
  { name: 'LegalBreeze', target: 'Solo & mid-size', pricing: 'Accessible', complexity: 'Plug-and-play', forYou: true },
];

const differentiators = [
  {
    icon: Zap,
    title: 'Plug-and-play setup',
    description: 'No IT team required. No months-long implementation. Most firms are up and running in days.',
  },
  {
    icon: DollarSign,
    title: 'Predictable, accessible pricing',
    description: 'No enterprise minimums. No surprise overages. Per-attorney pricing that scales with your firm.',
  },
  {
    icon: TrendingUp,
    title: 'End-to-end firm platform',
    description: 'Research, drafting, contract review, and knowledge management -- not a single-use tool.',
  },
  {
    icon: ShieldCheck,
    title: 'Built for client confidentiality',
    description: 'Your data never trains any model. Matter-scoped isolation. Full audit trail on every action.',
  },
  {
    icon: Settings,
    title: 'Immediate ROI, not innovation projects',
    description: "We don't sell transformation. We help firms bill more, draft faster, and reduce costs now.",
  },
];

export default function HowItWorks() {
  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              The Competitive Difference
            </p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-6">
              Harvey is AI for elite firms.
              <br />
              <span className="text-brand-400">LegalBreeze is the growth engine for yours.</span>
            </h2>
            <p className="text-slate-300 leading-relaxed mb-10">
              The big-name legal AI platforms are built for AmLaw 100 budgets,
              enterprise procurement cycles, and firms with in-house innovation teams.
              We built LegalBreeze for everyone else.
            </p>

            <div className="space-y-4 mb-10">
              {differentiators.map((d) => (
                <div key={d.title} className="flex items-start gap-4">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                    <d.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-50 mb-1">{d.title}</p>
                    <p className="text-sm text-slate-400 leading-relaxed">{d.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2 inline-flex">
              Start a 14-Day Pilot
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
              How LegalBreeze compares
            </p>
            <div className="rounded-2xl border border-slate-800 overflow-hidden">
              <div className="grid grid-cols-4 bg-slate-900/50 border-b border-slate-800">
                <div className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Platform</div>
                <div className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Target</div>
                <div className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Pricing</div>
                <div className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Setup</div>
              </div>
              {competitors.map((c) => (
                <div
                  key={c.name}
                  className={`grid grid-cols-4 border-b border-slate-800/50 last:border-0 transition-colors ${
                    c.forYou ? 'bg-brand-500/5 border-l-2 border-l-brand-500' : 'hover:bg-slate-900/20'
                  }`}
                >
                  <div className="px-4 py-4">
                    <span className={`text-sm font-semibold ${c.forYou ? 'text-brand-400' : 'text-slate-400'}`}>
                      {c.name}
                    </span>
                    {c.forYou && (
                      <span className="block text-xs text-brand-500/70 mt-0.5">You are here</span>
                    )}
                  </div>
                  <div className="px-4 py-4 text-sm text-slate-400 flex items-center">{c.target}</div>
                  <div className="px-4 py-4 text-sm text-slate-400 flex items-center">{c.pricing}</div>
                  <div className="px-4 py-4 text-sm text-slate-400 flex items-center">{c.complexity}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
