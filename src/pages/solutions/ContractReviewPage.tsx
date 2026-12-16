import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileSearch, ArrowRight, Check, Shield, Lock, Database,
  ChevronDown, ChevronUp, Star, AlertTriangle, Zap,
  BookOpen, BarChart2, GitBranch
} from 'lucide-react';
import CTABar from '../../components/home/CTABar';

type Practice = 'litigation' | 'transactional';

const heroVariants: Record<Practice, {
  headline: string; subhead: string; proofLine: string;
}> = {
  litigation: {
    headline: 'Review agreements faster — without sacrificing defensibility.',
    subhead: 'Identify non-standard clauses, generate redlines aligned to your firm\'s positions, and produce client-ready summaries — then route for attorney approval.',
    proofLine: 'Best for: settlement agreements, vendor contracts, engagement letters, protective-order language, and recurring deal paper.',
  },
  transactional: {
    headline: 'First-pass contract review in minutes — using your playbook.',
    subhead: 'Clause-by-clause issue spotting, risk scoring, redline suggestions, and plain-English summaries for NDAs, MSAs, SaaS, vendor, and commercial contracts.',
    proofLine: 'Best for: high-volume review, consistent positions, and partner-controlled playbooks.',
  },
};

const objections = [
  {
    q: 'We already have templates — why do we need this?',
    a: 'Templates help at drafting. LegalBreeze helps when the other side\'s paper arrives — spotting deviations and proposing playbook-aligned redlines automatically.',
  },
  {
    q: 'Will juniors rely on it too much?',
    a: 'Set clear guardrails: outputs are drafts, routed for attorney review; playbook edits can be restricted to partners. Juniors get leverage; partners stay in control.',
  },
  {
    q: 'How do we make it match our positions?',
    a: 'Start with your top 5–10 clauses. LegalBreeze turns them into a reusable playbook and applies them consistently on every contract going forward.',
  },
  {
    q: 'Can it handle our contract types?',
    a: 'In the guided evaluation, you\'ll test 3–5 real contracts and validate outputs before rollout. No commitment until you see it work on your actual documents.',
  },
  {
    q: 'Will it slow us down to set up?',
    a: 'Guided evaluation includes kickoff and clause playbook setup in the first session — so you see value immediately, not after weeks of configuration.',
  },
];

const howItWorks = [
  { step: 'Upload the contract', detail: 'Drop in any PDF, DOCX, or paste the text — any format works' },
  { step: 'Select your playbook', detail: 'Choose the relevant playbook (NDA, vendor, MSA) or let AI auto-detect' },
  { step: 'AI runs clause-by-clause review', detail: 'Every clause is scored against your positions — deviations flagged in order of risk' },
  { step: 'Receive issue report + redlines', detail: 'Plain-English summary, risk scores, and suggested redline language, all in one output' },
  { step: 'Attorney approves before anything leaves', detail: 'Output is a draft — attorney reviews, edits, and approves before client delivery' },
];

const contractTypes = [
  { type: 'NDAs', time: '< 10 min', detail: 'Mutual vs. one-way, term, scope, remedies — against your standard positions' },
  { type: 'MSAs & SaaS Agreements', time: '< 20 min', detail: 'Liability caps, IP ownership, data handling, SLA terms' },
  { type: 'Vendor & Supplier Paper', time: '< 20 min', detail: 'Indemnification, warranties, payment, termination provisions' },
  { type: 'Settlement Agreements', time: '< 25 min', detail: 'Release scope, payment terms, confidentiality, non-disparagement' },
  { type: 'Engagement Letters', time: '< 15 min', detail: 'Scope, fee arrangements, conflict waiver, limitation of liability' },
  { type: 'Employment Agreements', time: '< 25 min', detail: 'Non-competes, IP assignment, severance, restrictive covenants' },
];

const features = [
  { icon: AlertTriangle, title: 'Clause-by-Clause Risk Scoring', text: 'Every clause gets a risk tier: standard, non-standard, or high risk. High risk items surface first.' },
  { icon: GitBranch, title: 'Playbook-Aligned Redlines', text: 'Suggested redline language is generated from your clause positions — not generic AI.' },
  { icon: BarChart2, title: 'Plain-English Issue Summary', text: 'One-page client-ready summary of the top issues, suitable for business stakeholder delivery.' },
  { icon: BookOpen, title: 'Firm Playbook Library', text: 'Build once, apply forever. Every new contract benefits from every prior playbook update.' },
  { icon: Zap, title: 'Multi-Format Support', text: 'Upload PDFs, Word docs, or paste text. AI extracts and structures the clauses automatically.' },
  { icon: Shield, title: 'Attorney Approval Required', text: 'Nothing leaves without attorney review. Output is always a draft, never a final deliverable.' },
];

const testimonials = [
  {
    quote: 'We run every vendor agreement through the playbook first. What used to take two hours now takes twenty minutes and I spend my time on the two issues that actually need judgment.',
    name: 'Partner, 12-attorney transactional firm',
    detail: 'Review time cut from 2 hours to 20 minutes',
  },
  {
    quote: 'The issue report alone changed how we work with clients. They get a plain-English summary and we have a defensible record of what we flagged. That\'s the deliverable.',
    name: 'Managing partner, litigation boutique',
    detail: 'Added client-facing summary deliverable to every review',
  },
];

const trustItems = [
  { icon: Lock, text: 'Data never used to train AI models' },
  { icon: Shield, text: 'AES-256 encryption' },
  { icon: Database, text: 'Matter-level isolation' },
  { icon: Check, text: 'Attorney approval required' },
];

export default function ContractReviewPage() {
  const [practice, setPractice] = useState<Practice>('litigation');
  const [openQ, setOpenQ] = useState<number | null>(null);
  const hero = heroVariants[practice];

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-accent-500/[0.015] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                <FileSearch className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-brand-500 tracking-widest uppercase">Contract Review</span>
            </div>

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

            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6 leading-[1.08]">
              {hero.headline}
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-4">
              {hero.subhead}
            </p>
            <p className="text-sm text-slate-400 mb-10 max-w-2xl">
              {hero.proofLine}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to={demoBookingHref} className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/guided-evaluation" className="btn-outline text-sm px-8 py-3.5">
                See Sample Outputs
              </Link>
            </div>
            <p className="text-xs text-slate-500 mb-10">
              Built for 5–25 attorney firms. Kickoff call included. No obligation.{' '}
              <Link to="/guided-evaluation" className="text-brand-400 hover:text-brand-300 underline underline-offset-2 transition-colors">
                Start guided evaluation
              </Link>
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
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">How It Works</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              From upload to attorney-reviewed output in minutes.
            </h2>
            <p className="text-slate-400 leading-relaxed mb-6">
              Five steps. Every review follows the same workflow. Every output requires attorney approval before delivery.
            </p>
            <div className="inline-flex items-center gap-2 bg-accent-500/5 border border-accent-500/15 rounded-full px-4 py-2">
              <div className="w-1.5 h-1.5 rounded-full bg-accent-500 shrink-0" />
              <span className="text-xs font-semibold text-accent-400">Your contracts stay your contracts. LegalBreeze never trains on customer documents, prompts, or outputs.</span>
            </div>
          </div>
          <div className="grid md:grid-cols-5 gap-0 max-w-5xl">
            {howItWorks.map((s, i) => (
              <div key={i} className="relative flex flex-col items-start md:items-center text-left md:text-center p-4">
                {i < howItWorks.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-1/2 w-full h-px bg-slate-800" />
                )}
                <div className="relative w-8 h-8 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-3 z-10">
                  <span className="text-xs font-bold text-brand-500">{i + 1}</span>
                </div>
                <p className="text-sm font-semibold text-slate-50 mb-1 leading-snug">{s.step}</p>
                <p className="text-xs text-slate-500 leading-relaxed">{s.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Review Speed</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Average review times with a loaded playbook.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Representative benchmarks from teams using LegalBreeze with pre-loaded clause positions. Actual results vary by contract complexity.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {contractTypes.map((ct) => (
              <div key={ct.type} className="p-5 rounded-xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors duration-150">
                <div className="flex items-start justify-between gap-3 mb-2">
                  <p className="text-sm font-semibold text-slate-50">{ct.type}</p>
                  <span className="text-sm font-bold text-brand-400 shrink-0">{ct.time}</span>
                </div>
                <p className="text-xs text-slate-400 leading-relaxed">{ct.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">What You Get</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Every output is defensible, documented, and attorney-approved.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((f) => (
              <div key={f.title} className="p-7 rounded-2xl border border-slate-800 bg-slate-950/50 hover:border-slate-700 transition-colors duration-200">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mb-5">
                  <f.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-sm font-semibold text-slate-50 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Designed for how firms actually review contracts
            </h2>
            <div className="space-y-2 mb-14">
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

            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What attorneys say</p>
            <div className="grid md:grid-cols-2 gap-5">
              {testimonials.map((t, i) => (
                <div key={i} className="p-7 rounded-2xl border border-slate-800 bg-slate-900/30">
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
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
