import { demoBookingHref } from '../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase, Users, FileCheck, ArrowRight, Landmark,
  FileSearch, ChevronDown, ChevronUp
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

type Practice = 'litigation' | 'transactional';

const heroVariants: Record<Practice, { headline: string; subhead: string }> = {
  litigation: {
    headline: 'AI workflows built for litigation teams.',
    subhead: 'Standardize contract and agreement review, accelerate drafting, and keep outputs attorney-reviewed — with guardrails your firm can defend.',
  },
  transactional: {
    headline: 'AI workflows built for transactional practice.',
    subhead: 'Faster first-pass review, cleaner redlines, and consistent positions across the team — driven by your clause library and playbooks.',
  },
};

const objections = [
  {
    q: 'We need something the whole team will adopt.',
    a: 'Start with one workflow: triage → redlines → summary → approval. When attorneys see faster turnaround with consistent quality, adoption follows.',
  },
  {
    q: 'We don\'t have time to implement.',
    a: 'The guided evaluation includes a kickoff call and playbook setup — you see value on your real contracts in the first session.',
  },
  {
    q: 'We\'re not replacing our current tools.',
    a: 'You don\'t have to. LegalBreeze runs alongside your existing stack as the AI workflow layer. No rip and replace required.',
  },
];

const personas = [
  {
    icon: Briefcase,
    label: 'Solo Attorneys',
    title: 'Practice like a firm of fifty',
    description: 'AI-powered research, contract analysis, document drafting — all built for practices of one that need to move at firm speed.',
    href: '/solutions/solo-attorneys',
  },
  {
    icon: Users,
    label: 'Small & Mid-Size Firms (3–25)',
    title: 'Standardize quality. Scale without hiring.',
    description: 'Give every attorney in your firm access to shared playbooks, consistent clause positions, and a growing institutional knowledge base.',
    href: '/solutions/small-firms',
  },
  {
    icon: FileCheck,
    label: 'Paralegals & Staff',
    title: 'Do more of the work that matters.',
    description: 'Prepare attorney-ready first passes using firm playbooks — draft, summarize, and flag issues — then route for approval.',
    href: '/solutions/paralegals',
  },
  {
    icon: Landmark,
    label: 'In-House Counsel',
    title: 'Legal as a business accelerator.',
    description: 'Stop being the bottleneck. Playbook-driven AI for contract review, drafting, and research at business speed.',
    href: '/solutions/in-house',
  },
];

export default function SolutionsPage() {
  const [practice, setPractice] = useState<Practice>('litigation');
  const [openQ, setOpenQ] = useState<number | null>(null);
  const hero = heroVariants[practice];

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-1 p-1 rounded-full border border-slate-700 bg-slate-900/50 mb-8">
              {(['litigation', 'transactional'] as Practice[]).map((p) => (
                <button
                  key={p}
                  onClick={() => setPractice(p)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    practice === p ? 'bg-brand-500 text-white' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  {p === 'litigation' ? 'Litigation' : 'Transactional'}
                </button>
              ))}
            </div>
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Solutions</p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6 leading-[1.08]">
              {hero.headline}
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              {hero.subhead}
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to={demoBookingHref} className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/solutions/contract-review" className="btn-outline text-sm px-8 py-3.5">
                See Sample Outputs
              </Link>
            </div>
            <p className="text-xs text-slate-500">
              Built for 5–25 attorney firms. Kickoff call included. No obligation.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="mb-10">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-3">Start Here</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-2">
              The highest-ROI workflow: contract review.
            </h2>
            <p className="text-slate-400 mb-8">The wedge for most firms. Measurable value in 14 days.</p>
          </div>
          <div className="max-w-xl">
            <Link
              to="/solutions/contract-review"
              className="group block p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5 hover:border-brand-500/40 transition-all duration-300"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                  <FileSearch className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="text-base font-bold text-white">Contract Review</h3>
                    <span className="text-xs font-semibold text-brand-500 bg-brand-500/10 px-2 py-0.5 rounded-full">Wedge Workflow</span>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-3">
                    Clause-by-clause issue spotting, risk scoring, redline suggestions, and plain-English summaries — aligned to your playbook.
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 group-hover:gap-3 transition-all duration-300">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-3">By Role</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white">
              Every role in your firm, purpose-built.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {personas.map((persona) => (
              <Link
                key={persona.label}
                to={persona.href}
                className="group p-6 rounded-2xl border border-slate-800 bg-slate-950/50 hover:border-slate-600 hover:bg-slate-900/50 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 transition-colors duration-300">
                    <persona.icon className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <span className="text-xs font-semibold text-brand-500 uppercase tracking-wide">
                      {persona.label}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1 mb-2">{persona.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-3">{persona.description}</p>
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 group-hover:gap-3 transition-all duration-300">
                      Learn more <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Not sure where to start? Start with contract review.
            </h2>
            <div className="space-y-2">
              {objections.map((obj, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden hover:border-slate-700 transition-colors duration-200"
                >
                  <button
                    onClick={() => setOpenQ(openQ === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-sm font-semibold text-slate-100 leading-snug">"{obj.q}"</span>
                    {openQ === i
                      ? <ChevronUp className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={2} />
                      : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" strokeWidth={2} />
                    }
                  </button>
                  {openQ === i && (
                    <div className="px-6 pb-5">
                      <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
