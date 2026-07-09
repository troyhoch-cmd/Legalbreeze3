import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ShieldCheck, Lock, ChevronDown, ChevronUp, Play, Sparkles, CheckCircle2, Info, Clock, Calendar, ScrollText, KeyRound, FileCheck2 } from 'lucide-react';
import RoleTaskRouter from './RoleTaskRouter';
import Button from '../shared/Button';

type Practice = 'all' | 'litigation' | 'transactional';

const HERO_EYEBROW = 'FOR SOLO + SMALL-FIRM LEGAL TEAMS';

const heroVariants: Record<Practice, { headline: string; sub: string; valueProps: string[] }> = {
  all: {
    headline: 'Draft, research, and review legal work in minutes \u2014 without a Big Law software contract.',
    sub: 'LegalBreeze helps solo lawyers, small firms, paralegals, and paraprofessionals turn matter files into review-ready drafts, issue lists, timelines, and source-linked legal research.',
    valueProps: [
      'Review-ready first drafts, redlines, and summaries',
      'Source-linked research with jurisdiction filters',
      'Matter-level workspaces \u2014 no cross-client leakage',
      'Attorney control on every output',
    ],
  },
  litigation: {
    headline: 'Turn case files into timelines, issues, and first drafts.',
    sub: 'Upload pleadings, discovery, transcripts, and correspondence. LegalBreeze surfaces facts, gaps, arguments, and attorney-review-ready drafts.',
    valueProps: [
      'Auto-built chronologies with missing-evidence flags',
      'Elements-of-claim analysis against your facts',
      'Deposition and discovery summaries in one pass',
      'Source-linked legal research with jurisdiction filters',
    ],
  },
  transactional: {
    headline: 'Review, redline, and summarize agreements without slowing the deal.',
    sub: 'Spot risky clauses, compare terms, draft revisions, and generate client-ready summaries with source-linked support.',
    valueProps: [
      'Clause-by-clause redlines from your firm playbook',
      'Risk tables with severity, section, and rationale',
      'Client-ready plain-English summaries',
      'Matter-level workspaces \u2014 no cross-client leakage',
    ],
  },
};

const practiceTabs: { key: Practice; label: string }[] = [
  { key: 'all', label: 'All Legal Work' },
  { key: 'litigation', label: 'Litigation' },
  { key: 'transactional', label: 'Transactional' },
];

const objections = [
  {
    q: 'Will this create risk or hallucinate?',
    a: 'Outputs are delivered as draft work product with source-linked citations where applicable. Attorney review is required before anything is sent or filed — the AI assists, you decide.',
  },
  {
    q: 'Can we standardize quality across the team?',
    a: 'Yes — LegalBreeze uses your firm playbooks and clause positions so first-pass review is consistent. Partners stay in control of every output.',
  },
  {
    q: 'How do permissions work?',
    a: 'Role-based access lets staff prepare drafts, attorneys approve outputs, and partners control playbook edits. Everyone sees the tools they need.',
  },
  {
    q: 'What is the fastest path to ROI?',
    a: 'Book a 15-minute demo, then run a guided evaluation on your real documents. Most firms see measurable time savings within 2 weeks.',
  },
  {
    q: 'Is my data used to train AI?',
    a: 'No. Client data never trains shared models. We use OpenAI business-tier APIs with data processing agreements and matter-level workspace isolation. See our Trust Center for full details.',
  },
];

const trustItems = [
  { icon: ShieldCheck, text: 'Client data never trains shared models' },
  { icon: Lock, text: 'Matter-level data isolation' },
  { icon: KeyRound, text: 'AES-256 at rest; TLS in transit' },
  { icon: FileCheck2, text: 'Attorney review before use' },
  { icon: Clock, text: 'Configurable retention' },
  { icon: ScrollText, text: 'Audit-ready activity logs' },
];

const stats = [
  {
    value: '2–5 hrs',
    label: 'Saved per attorney per week',
    source: 'Pilot firm reports (n=12)',
    methodology: 'Self-reported time savings from founding firms during 14-day evaluations, comparing AI-assisted vs. manual workflows for contract review and research tasks.'
  },
  {
    value: '90%',
    label: 'Faster first-pass review',
    source: 'Internal benchmarks',
    methodology: 'Measured reduction in time-to-first-draft for standard NDA review comparing AI-assisted workflow against manual baseline (n=50 documents).'
  },
  {
    value: '15 min',
    label: 'To first AI output',
    source: 'Median onboarding time',
    methodology: 'Median time from account creation to first completed AI task, measured across all pilot firm onboarding sessions.'
  },
];

export default function HeroSection() {
  const [practice, setPractice] = useState<Practice>('all');
  const [openQ, setOpenQ] = useState<number | null>(null);
  const [openMethodology, setOpenMethodology] = useState<number | null>(null);
  const hero = heroVariants[practice];

  return (
    <>
      <section className="relative min-h-screen flex flex-col justify-center bg-legal-bg overflow-hidden" aria-labelledby="hero-heading">
        <div className="absolute inset-0">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-1/4 right-1/3 w-[400px] h-[400px] bg-brand-500/[0.015] rounded-full blur-[100px]" />
        </div>

        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-16 md:pt-36 md:pb-20 relative z-10">
          <div className="max-w-4xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10">
                <Sparkles className="w-3.5 h-3.5 text-accent-500" aria-hidden="true" />
                <span className="text-xs font-semibold text-accent-400">Founding Firm Program Open</span>
              </div>
              <div className="inline-flex items-center gap-1 p-1 rounded-full border border-slate-700 bg-slate-900/50" role="tablist" aria-label="Select your practice area">
                {practiceTabs.map((tab) => (
                  <button
                    key={tab.key}
                    onClick={() => setPractice(tab.key)}
                    role="tab"
                    aria-selected={practice === tab.key}
                    aria-controls="hero-content"
                    className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                      practice === tab.key
                        ? 'bg-breeze-blue text-white'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div id="hero-content" role="tabpanel">
              <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-brand-400 mb-4">
                {HERO_EYEBROW}
              </p>

              <h1
                id="hero-heading"
                className="font-extrabold text-white mb-6 max-w-[980px]"
                style={{ fontSize: 'clamp(2.5rem, 6.5vw, 5.5rem)', lineHeight: 0.98, letterSpacing: '-0.045em' }}
              >
                {hero.headline}
              </h1>

              <p className="text-slate-300 mb-8 max-w-2xl" style={{ fontSize: 'clamp(1rem, 1.6vw, 1.25rem)', lineHeight: 1.5 }}>
                {hero.sub}
              </p>

              <div className="grid sm:grid-cols-2 gap-3 max-w-2xl mb-8">
                {hero.valueProps.map((prop) => (
                  <div key={prop} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-breeze-trust shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                    <span className="text-sm text-slate-300">{prop}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mb-3">
                <Button
                  as="link"
                  to="/contact"
                  className="gap-2 group"
                  size="lg"
                  aria-describedby="demo-detail"
                >
                  <Calendar className="w-4 h-4" aria-hidden="true" />
                  Book a 15-Min Demo
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
                </Button>
                <Button
                  as="link"
                  to="/demo/contract"
                  variant="outline"
                  size="lg"
                  className="gap-2"
                  cta={false}
                  aria-describedby="samples-detail"
                >
                  <Play className="w-4 h-4" aria-hidden="true" />
                  See Sample Outputs
                </Button>
              </div>

              <p id="demo-detail" className="text-xs text-slate-400 mb-2 max-w-xl">
                Bring one anonymized document. We&rsquo;ll show the workflow in 15 minutes.
              </p>
              <p id="samples-detail" className="text-xs text-slate-500 mb-6 max-w-xl">
                Built for solo lawyers and 2&ndash;25 person legal teams. First sample matter included. No obligation.
              </p>

              <p className="text-xs text-slate-500 mb-6">
                Or{' '}
                <Link to="/guided-evaluation" className="text-brand-400 hover:text-brand-300 underline underline-offset-2 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-slate-950 rounded">
                  start a 14-day guided evaluation
                </Link>
                {' '}to prove ROI on your real documents.
              </p>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 pt-2 border-t border-slate-800/60">
                {trustItems.map((item) => (
                  <div key={item.text} className="flex items-center gap-1.5 mt-3">
                    <item.icon className="w-3.5 h-3.5 text-breeze-trust shrink-0" strokeWidth={2} aria-hidden="true" />
                    <span className="text-xs text-slate-400">{item.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 border-t border-slate-800/50">
          <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-10">
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
                  Measurable Results
                </p>
                <div className="grid grid-cols-3 gap-4">
                  {stats.map((s, idx) => (
                    <div key={s.label} className="relative">
                      <div className="rounded-xl border border-slate-800 bg-slate-900/30 px-4 py-4">
                        <p className="text-xl sm:text-2xl font-extrabold text-white mb-1">{s.value}</p>
                        <p className="text-xs text-slate-300 leading-snug mb-1">{s.label}</p>
                        <button
                          onClick={() => setOpenMethodology(openMethodology === idx ? null : idx)}
                          className="flex items-center gap-1 text-[10px] text-slate-500 hover:text-slate-400 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400 rounded"
                          aria-expanded={openMethodology === idx}
                          aria-controls={`methodology-${idx}`}
                        >
                          <Info className="w-3 h-3" aria-hidden="true" />
                          {s.source}
                        </button>
                      </div>
                      {openMethodology === idx && (
                        <div
                          id={`methodology-${idx}`}
                          className="absolute top-full left-0 right-0 mt-2 p-3 rounded-lg bg-slate-900 border border-slate-700 shadow-xl z-20 animate-fade-in"
                        >
                          <p className="text-xs text-slate-300 leading-relaxed">{s.methodology}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                <p className="text-xs font-semibold text-brand-500 uppercase tracking-widest mb-4">
                  Why Legal Teams Trust LegalBreeze
                </p>
                <div className="space-y-3">
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50">
                    <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-200">Source-linked citations</p>
                      <p className="text-xs text-slate-500">Verify every AI suggestion before using</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50">
                    <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-200">Your data stays private</p>
                      <p className="text-xs text-slate-500">Never used for AI training or improvement</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50">
                    <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-200">Attorney review required</p>
                      <p className="text-xs text-slate-500">AI assists, you decide what goes to clients</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 p-3 rounded-lg bg-slate-950/50">
                    <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-medium text-slate-200">Firm playbooks enforced</p>
                      <p className="text-xs text-slate-500">Consistent quality across your entire team</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <RoleTaskRouter />

      <section className="section-padding bg-slate-900/20 border-t border-slate-800/50" aria-labelledby="faq-heading">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 id="faq-heading" className="text-heading-sm font-bold text-white mb-10">
              Questions firm leaders ask before rolling out AI
            </h2>
            <div className="space-y-2" role="list">
              {objections.map((obj, i) => (
                <div
                  key={i}
                  className="rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden hover:border-slate-700 transition-colors duration-200"
                  role="listitem"
                >
                  <button
                    onClick={() => setOpenQ(openQ === i ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-inset rounded-xl"
                    aria-expanded={openQ === i}
                    aria-controls={`answer-${i}`}
                  >
                    <span className="text-sm font-semibold text-slate-100 leading-snug">"{obj.q}"</span>
                    {openQ === i
                      ? <ChevronUp className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={2} aria-hidden="true" />
                      : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" strokeWidth={2} aria-hidden="true" />
                    }
                  </button>
                  {openQ === i && (
                    <div id={`answer-${i}`} className="px-6 pb-5">
                      <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
