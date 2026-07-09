import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, X } from 'lucide-react';

const problems = [
  'Hours lost to manual research every week',
  'Contract reviews that slip through with hidden risk',
  'Junior staff bottlenecks slowing every matter',
  'Expensive contract attorneys for routine drafting',
  "Tribal knowledge locked in one senior attorney's head",
  'Admin overhead eating into billable time',
];

const advantages = [
  { label: 'Built without IT teams in mind', sub: 'Setup in days. No months-long onboarding.' },
  { label: 'Predictable pricing', sub: 'No enterprise minimums. No surprise overages.' },
  { label: 'Immediate ROI', sub: 'Most firms see time savings within week one.' },
  { label: 'You stay in control', sub: 'No data training. No black-box outputs. Every response has sources.' },
];

export default function ValueProposition() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              The Problem
            </p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-6">
              Big Firms Have Innovation Teams.
              <br />
              <span className="text-slate-400">You Have Cases to Win.</span>
            </h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              You don't need experimental AI tools or a 6-month implementation project.
              You need faster research, stronger motions, cleaner contracts, and fewer
              billable hours lost to admin work.
            </p>
            <p className="text-slate-300 leading-relaxed mb-10">
              LegalBreeze gives smaller firms the same AI leverage as large firms --
              without the overhead, complexity, or enterprise price tag.
            </p>

            <div className="space-y-3">
              {problems.map((p) => (
                <div key={p} className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                    <X className="w-3 h-3 text-slate-500" strokeWidth={2.5} />
                  </div>
                  <span className="text-sm text-slate-400">{p}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Why Firms Choose LegalBreeze
            </p>
            <h3 className="text-2xl font-bold text-white mb-8">
              Simple. Practical. ROI-driven.
            </h3>

            <div className="space-y-5 mb-10">
              {advantages.map((a) => (
                <div key={a.label} className="flex items-start gap-4 p-5 rounded-xl border border-slate-800 bg-slate-900/30">
                  <CheckCircle2 className="w-5 h-5 text-accent-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-sm font-semibold text-slate-50 mb-1">{a.label}</p>
                    <p className="text-sm text-slate-400">{a.sub}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2 inline-flex">
              Book a Live Demo
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
