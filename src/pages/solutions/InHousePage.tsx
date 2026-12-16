import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Landmark, ArrowRight, FileSearch, BookOpen, Brain,
  Clock, Shield, Check, ChevronRight, Star, Users,
  TrendingUp, Lock, Database, Zap, AlertTriangle,
  ChevronDown, ChevronUp
} from 'lucide-react';
import CTABar from '../../components/home/CTABar';

type Practice = 'litigation' | 'transactional';

const heroVariants: Record<Practice, { headline: string; subhead: string }> = {
  litigation: {
    headline: 'Faster, consistent review — without creating legal risk.',
    subhead: 'Standardize positions, route approvals, and produce business-ready summaries with governance and auditability.',
  },
  transactional: {
    headline: 'Review and redline at business speed — on your standards.',
    subhead: 'Clause-by-clause analysis, playbook-aligned redlines, and workflow visibility for high-volume commercial contracts.',
  },
};

const objections = [
  {
    q: 'We need auditability.',
    a: 'Permissions, audit trail, and approval workflow are built in. Every review is logged — who ran it, what positions were applied, and what was approved.',
  },
  {
    q: 'We need consistent positions.',
    a: 'Clause playbooks standardize review across the team. Everyone reviews against the same positions — no drift, no guessing.',
  },
];

const painPoints = [
  {
    icon: AlertTriangle,
    title: 'Legal is a bottleneck, not a partner',
    text: 'The business brings contracts, NDAs, and vendor agreements expecting fast turnaround. Legal gets pulled in every direction with limited bandwidth — and becomes the team that slows things down.',
  },
  {
    icon: Clock,
    title: 'Contract review never gets faster',
    text: 'Manual clause-by-clause review on every agreement is unsustainable at volume. One counsel handling 50+ contracts per month cannot maintain quality without tools built for speed.',
  },
  {
    icon: TrendingUp,
    title: 'No institutional memory between matters',
    text: 'Standard positions, past negotiations, and approved fallback language live in email threads and individual files. Every new agreement starts from zero instead of from precedent.',
  },
];

const capabilities = [
  {
    icon: FileSearch,
    title: 'Playbook-Based Contract Review',
    text: 'Upload your standard positions, fallback language, and approved clause library. Every contract is reviewed against your playbook — with risk scoring, non-standard detection, and redline suggestions in minutes.',
    outcome: 'Review standard agreements 3x faster',
  },
  {
    icon: Brain,
    title: 'Legal Research & Regulatory Tracking',
    text: 'Ask plain-English questions about regulatory requirements, recent case law, or contract law changes. Get source-linked answers grounded in the statutes and cases that actually apply.',
    outcome: 'No outside counsel for routine research questions',
  },
  {
    icon: BookOpen,
    title: 'Drafting for Business Stakeholders',
    text: 'Draft NDAs, vendor agreements, SOWs, and internal policies from approved templates. AI fills in the specifics — you review and approve in a fraction of the time.',
    outcome: 'Cut average draft turnaround from days to hours',
  },
  {
    icon: Database,
    title: 'Legal Knowledge Base',
    text: 'Every memo, past negotiation position, approved clause, and policy lives in one searchable place. New agreements benefit from every prior agreement — automatically grounded in your own precedent.',
    outcome: 'Stop re-litigating settled positions',
  },
  {
    icon: Zap,
    title: 'Business Stakeholder Self-Service',
    text: 'Give business teams a controlled intake path: they submit requests, AI pre-populates the template, and legal reviews the near-final version. Less back-and-forth, faster cycle times.',
    outcome: 'Reduce legal turnaround requests by 50%',
  },
  {
    icon: Users,
    title: 'Counsel + Staff Collaboration',
    text: 'Counsel sets the playbooks and approves final output. Staff and legal ops handle routine requests, document prep, and initial review — with role-based access that keeps control with legal.',
    outcome: 'Legal ops handles volume; counsel handles strategy',
  },
];

const contractTypes = [
  { type: 'NDAs', speed: '< 10 min review', detail: 'Pre-screened against mutual/one-way playbook' },
  { type: 'Vendor agreements', speed: '< 20 min review', detail: 'Risk-scored clause-by-clause with redlines' },
  { type: 'SOWs & MSAs', speed: '< 30 min review', detail: 'Reviewed against approved position library' },
  { type: 'Employment agreements', speed: '< 25 min review', detail: 'Jurisdiction-aware with standard deviations flagged' },
  { type: 'SaaS / license agreements', speed: '< 20 min review', detail: 'Data, liability, and IP clauses highlighted' },
];

const testimonials = [
  {
    quote: 'We handle 60+ vendor contracts per quarter. With LegalBreeze, we cut average review time from 3 hours to 45 minutes. Legal stopped being the bottleneck.',
    name: 'General Counsel, Series B SaaS company',
    detail: 'Handles 4x the contract volume with same headcount',
  },
  {
    quote: 'The playbook feature was the unlock. I set our standard positions once, and every new agreement gets reviewed against them automatically. The business gets answers same-day now.',
    name: 'Deputy General Counsel, mid-market company',
    detail: 'Turnaround time cut from 3 days to same-day',
  },
];

const trustItems = [
  { icon: Lock, text: 'Data never used to train AI models' },
  { icon: Shield, text: 'AES-256 encryption at rest & in transit' },
  { icon: Database, text: 'Department-level data isolation' },
  { icon: Check, text: 'GDPR & CCPA-aligned processes' },
];

const useCases = [
  'Vendor & supplier contract review',
  'Customer-facing agreement drafting',
  'NDA processing at scale',
  'Employment & offer letter generation',
  'Regulatory research & tracking',
  'SaaS & licensing agreement review',
  'Internal policy drafting',
  'Acquisition due diligence support',
];

export default function InHousePage() {
  const [practice, setPractice] = useState<Practice>('litigation');
  const [openQ, setOpenQ] = useState<number | null>(null);
  const hero = heroVariants[practice];

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/3 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-accent-500/[0.015] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                <Landmark className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-brand-500 tracking-widest uppercase">For In-House Counsel</span>
            </div>
            <div className="inline-flex items-center gap-1 p-1 rounded-full border border-slate-700 bg-slate-900/50 mb-8">
              {(['litigation', 'transactional'] as Practice[]).map((p) => (
                <button key={p} onClick={() => setPractice(p)} className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${practice === p ? 'bg-brand-500 text-white' : 'text-slate-400 hover:text-slate-200'}`}>
                  {p === 'litigation' ? 'Litigation' : 'Transactional'}
                </button>
              ))}
            </div>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6 leading-[1.08]">
              {hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-4">
              {hero.subhead}
            </p>
            <p className="text-sm text-slate-400 mb-10">
              Built for SMB legal teams: 1–2 counsel handling the full stack of vendor,
              customer, and employment agreements at company speed.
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
            <p className="text-xs text-slate-500 mb-10">
              Built for 5–25 attorney firms. Kickoff call included. No obligation.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {trustItems.map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <item.icon className="w-3.5 h-3.5 text-slate-500 shrink-0" strokeWidth={2} />
                  <span className="text-xs text-slate-500">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">The Problem</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              One counsel. Company speed. Impossible without AI.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              In-house legal is asked to move at business speed with law firm rigor —
              on a fraction of the resources. That math only works with AI that is
              purpose-built for the in-house workflow.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {painPoints.map((item) => (
              <div key={item.title} className="p-8 rounded-2xl border border-slate-800 bg-slate-950/50">
                <div className="w-10 h-10 rounded-xl bg-slate-800/80 flex items-center justify-center mb-5">
                  <item.icon className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-slate-50 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">What You Get</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Playbook-driven AI for the full in-house stack.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Built around the contracts, research, and stakeholder requests that define
              in-house legal work — with your positions, your precedents, and your
              approval in every output.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="p-7 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors duration-200">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mb-5">
                  <cap.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-slate-50 mb-2">{cap.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{cap.text}</p>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-brand-500 shrink-0" strokeWidth={2.5} />
                  <span className="text-xs font-semibold text-brand-500">{cap.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Contract Review Speed</p>
              <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
                Average review times when your playbook is loaded.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-10">
                These are representative benchmarks from in-house legal teams using
                LegalBreeze with a pre-loaded playbook. Actual results vary by contract
                complexity and the specificity of your positions.
              </p>

              <div className="space-y-3 mb-10">
                {contractTypes.map((ct) => (
                  <div key={ct.type} className="flex items-start gap-5 p-5 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700 transition-colors duration-150">
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-slate-50 mb-1">{ct.type}</p>
                      <div className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" strokeWidth={2} />
                        <p className="text-xs text-slate-400 leading-relaxed">{ct.detail}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="text-sm font-bold text-brand-400">{ct.speed}</span>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-3">Common use cases</p>
                <div className="grid grid-cols-2 gap-2">
                  {useCases.map((uc) => (
                    <div key={uc} className="flex items-start gap-2">
                      <Check className="w-3 h-3 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="text-xs text-slate-400 leading-snug">{uc}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What in-house counsel say</p>
              {testimonials.map((t, i) => (
                <div key={i} className="p-7 rounded-2xl border border-slate-800 bg-slate-950/50">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-brand-500 text-brand-500" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-slate-200 leading-relaxed mb-5 italic">
                    "{t.quote}"
                  </blockquote>
                  <div>
                    <p className="text-xs font-semibold text-slate-300">{t.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{t.detail}</p>
                  </div>
                </div>
              ))}

              <div className="p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5">
                <p className="text-sm font-semibold text-slate-50 mb-1">In-house pricing note:</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  All plans are priced per counsel seat. The pricing page includes an
                  In-House toggle that swaps to counsel-specific terminology and use
                  cases — same platform, same pricing.
                </p>
                <ul className="space-y-2 mb-4">
                  {[
                    'Solo: 1–2 counsel, $149/counsel/mo annual',
                    'Team: growing legal team, $199/counsel/mo annual',
                    '2 legal ops/staff seats included per counsel seat',
                    '14-day free trial, no credit card required',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="text-xs text-slate-300 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors">
                  View pricing with In-House toggle <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Designed for governance, not "generic AI"
            </h2>
            <div className="space-y-2">
              {objections.map((obj, i) => (
                <div key={i} className="rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden hover:border-slate-700 transition-colors duration-200">
                  <button onClick={() => setOpenQ(openQ === i ? null : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                    <span className="text-sm font-semibold text-slate-100 leading-snug">"{obj.q}"</span>
                    {openQ === i ? <ChevronUp className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={2} /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" strokeWidth={2} />}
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
