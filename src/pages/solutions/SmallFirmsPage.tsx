import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, ArrowRight, FileSearch, BookOpen, Brain,
  Clock, Shield, Check, ChevronRight, Star, Users,
  TrendingUp, Lock, Database, GitBranch, BarChart2,
  ChevronDown, ChevronUp
} from 'lucide-react';
import CTABar from '../../components/home/CTABar';

type Practice = 'litigation' | 'transactional';

const heroVariants: Record<Practice, { headline: string; subhead: string }> = {
  litigation: {
    headline: 'Standardize quality across your litigation team — fast.',
    subhead: 'Give partners confidence in first-pass review and drafting support across associates and staff, with playbooks, permissions, and attorney review built in.',
  },
  transactional: {
    headline: 'Close faster with consistent positions — without adding headcount.',
    subhead: 'Turn contract review into a repeatable workflow across the firm: issue spotting, redlines, summaries, and playbooks with governance.',
  },
};

const objections = [
  {
    q: 'We can\'t afford a long rollout.',
    a: 'The guided evaluation is designed to deliver measurable outcomes in 14 days — on your real contracts, with your clause positions, with your team.',
  },
  {
    q: 'We need partner oversight and governance.',
    a: 'Permissions, playbooks, and attorney review keep control where it belongs. Partners own the playbooks; staff works within them.',
  },
  {
    q: 'We worry about inconsistent work product.',
    a: 'Standardize outputs through shared clause positions and reusable firm playbooks. Every associate runs the same first pass.',
  },
  {
    q: 'Will staff actually get value?',
    a: 'Staff can prepare summaries and first-pass review packages. Attorneys approve. That division of labor is the whole point.',
  },
];

const painPoints = [
  {
    icon: GitBranch,
    title: 'Quality is inconsistent across attorneys',
    text: 'Every attorney has their own research style, drafting voice, and contract positions. Without a shared system, client outcomes vary — and institutional knowledge walks out the door when someone leaves.',
  },
  {
    icon: Clock,
    title: 'Overhead eats revenue',
    text: 'Attorneys in small firms spend 30–40% of their time on work that could be automated or accelerated. That is not a staffing problem — it is a tooling problem.',
  },
  {
    icon: TrendingUp,
    title: 'Scaling means hiring, not leveling up',
    text: 'When caseload grows, the reflex is to hire. But each new hire brings onboarding cost, ramp time, and inconsistency risk. AI lets your existing team do more first.',
  },
];

const capabilities = [
  {
    icon: Brain,
    title: 'Shared AI Research',
    text: 'Every attorney on the team gets the same high-quality, source-linked research engine. Jurisdiction filtering, citation verification, and Shepardizing — all in one place.',
    outcome: 'Standardize research quality across the team',
  },
  {
    icon: BookOpen,
    title: 'Shared Template & Drafting Library',
    text: 'Build a firm-wide library of documents, templates, and approved language. New attorneys get up to speed in days, not months. Senior partners set the standard once.',
    outcome: 'Cut drafting time by 60% for repeat work',
  },
  {
    icon: FileSearch,
    title: 'Playbook-Based Contract Review',
    text: 'Upload your standard positions, fallback language, and clause library. Every attorney reviews contracts against the same playbook — consistently, every time.',
    outcome: 'Eliminate position drift on standard agreements',
  },
  {
    icon: Users,
    title: 'Roles & Permissions',
    text: 'Attorneys, paralegals, and staff each see the tools appropriate for their role. Shared templates and playbooks are protected. Individual workspaces stay private.',
    outcome: 'Staff gets leverage without access risk',
  },
  {
    icon: Database,
    title: 'Firm Knowledge Base',
    text: 'Every brief, memo, and research output your team produces becomes searchable institutional memory. New matters benefit from every prior matter — automatically.',
    outcome: 'Preserve institutional knowledge permanently',
  },
  {
    icon: BarChart2,
    title: 'Admin Analytics',
    text: 'See which workflows are generating the most value, where adoption is strong, and where to focus next. Built for managing partners who want signal, not noise.',
    outcome: 'Make platform investment decisions with data',
  },
];

const workflowSteps = [
  { actor: 'Managing Partner', action: 'Uploads firm contracts, templates, and playbooks', result: 'Shared knowledge base is live for the whole team' },
  { actor: 'Senior Attorney', action: 'Reviews new agreement against firm playbook', result: 'Issue report in 8 minutes with position-matched redlines' },
  { actor: 'Junior Attorney', action: 'Runs research on novel issue', result: 'Source-linked memo draft, grounded in firm precedent' },
  { actor: 'Paralegal', action: 'Drafts routine engagement letter', result: 'Generated from approved template, reviewed in 2 minutes' },
  { actor: 'Managing Partner', action: 'Reviews analytics dashboard', result: 'Sees adoption, hours saved, and highest-value workflows' },
];

const testimonials = [
  {
    quote: 'We cut the time to first draft in half across the entire firm. Every attorney is pulling from the same playbook now — it reduced our QC burden significantly.',
    name: 'Managing partner, 8-attorney litigation firm',
    detail: 'Reduced QC cycles by 40%',
  },
  {
    quote: 'Onboarding a new associate used to take six weeks before they were independently productive. With shared templates and the knowledge base, it took ten days.',
    name: 'Partner, transactional boutique',
    detail: 'Associate ramp time cut from 6 weeks to 10 days',
  },
];

const trustItems = [
  { icon: Lock, text: 'Data never used to train AI models' },
  { icon: Shield, text: 'AES-256 encryption at rest & in transit' },
  { icon: Database, text: 'Matter-level data isolation' },
  { icon: Check, text: 'GDPR & CCPA-aligned processes' },
];

export default function SmallFirmsPage() {
  const [practice, setPractice] = useState<Practice>('litigation');
  const [openQ, setOpenQ] = useState<number | null>(null);
  const hero = heroVariants[practice];

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-accent-500/[0.015] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                <Building2 className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-brand-500 tracking-widest uppercase">For Small & Mid-Size Firms</span>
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
              Built for 5–25 attorney firms. Kickoff call included. No obligation.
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
              Growth creates inconsistency. Inconsistency creates risk.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              The challenges that define small firm growth are not about talent — they are
              about systems. AI-powered shared systems solve the consistency problem without
              adding headcount.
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
              A shared AI platform that makes your whole team more capable.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Not just individual productivity tools — a shared system for research, drafting,
              and contract review that compounds as your knowledge base grows.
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
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">How It Works</p>
              <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
                One platform. Every role. Better output at every level.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-10">
                LegalBreeze is designed so every role in the firm gets value — managing
                partners, senior attorneys, junior associates, and paralegals — with
                appropriate access and the right tools for each.
              </p>
              <div className="space-y-2">
                {workflowSteps.map((step, i) => (
                  <div key={i} className="flex gap-5 p-4 rounded-xl hover:bg-slate-800/30 transition-colors duration-150">
                    <div className="w-6 h-6 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brand-500">{i + 1}</span>
                    </div>
                    <div className="flex-1 border-l border-slate-800 pl-5">
                      <div className="mb-1">
                        <span className="text-xs font-bold text-brand-500 uppercase tracking-wider">{step.actor}</span>
                      </div>
                      <p className="text-sm text-slate-200 mb-1">{step.action}</p>
                      <div className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" strokeWidth={2} />
                        <p className="text-xs text-slate-400 leading-relaxed">{step.result}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What firm leaders say</p>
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
                <p className="text-sm font-semibold text-slate-50 mb-2">Team plan includes:</p>
                <ul className="space-y-2">
                  {[
                    { label: 'Everything in Solo, plus:', isHeader: true },
                    { label: 'Shared firm knowledge base', isHeader: false },
                    { label: 'Playbooks + clause library for consistent review', isHeader: false },
                    { label: 'Roles & permissions (staff vs. attorney)', isHeader: false },
                    { label: '2 staff/paralegal seats per attorney seat', isHeader: false },
                    { label: 'Priority support', isHeader: false },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      {item.isHeader
                        ? <span className="text-xs font-semibold text-brand-500 leading-snug">{item.label}</span>
                        : <>
                            <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span className="text-xs text-slate-300 leading-snug">{item.label}</span>
                          </>
                      }
                    </li>
                  ))}
                </ul>
                <Link to="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors mt-5">
                  See full pricing <ArrowRight className="w-3.5 h-3.5" />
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
              Built for growing firms (5–25 attorneys)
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
