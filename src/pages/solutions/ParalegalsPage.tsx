import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ClipboardList, ArrowRight, FileSearch, BookOpen,
  Shield, Check, ChevronRight, Star, Users,
  Lock, Database, Zap, Clock, AlertCircle,
  ChevronDown, ChevronUp
} from 'lucide-react';
import CTABar from '../../components/home/CTABar';

type Practice = 'litigation' | 'transactional';

const heroVariants: Record<Practice, { headline: string; subhead: string }> = {
  litigation: {
    headline: 'Paralegal leverage — without losing control.',
    subhead: 'Prepare attorney-ready first passes: summarize, organize, and flag issues using firm playbooks — then route for approval.',
  },
  transactional: {
    headline: 'Faster deal support for paralegals and ops.',
    subhead: 'Triage inbound paper, generate client-ready summaries, and assemble redline packages — aligned to your firm\'s clause positions.',
  },
};

const objections = [
  {
    q: 'Is this the unauthorized practice of law?',
    a: 'Outputs are drafts. Attorney review is required before anything is sent or relied on. LegalBreeze is a drafting tool, not a decision-making tool.',
  },
  {
    q: 'Will it create more cleanup for attorneys?',
    a: 'Playbooks standardize the first pass so attorneys approve more and rewrite less. The goal is fewer corrections, not more.',
  },
  {
    q: 'Can staff access only what they need?',
    a: 'Role-based permissions control who sees what and who can change playbooks. Paralegals get drafting tools; attorneys get the full platform.',
  },
];

const painPoints = [
  {
    icon: Clock,
    title: 'Too much volume, not enough time',
    text: 'Paralegals are the bandwidth of the firm. Routine drafting, research summarization, and document prep pile up — and attorneys feel the delay downstream.',
  },
  {
    icon: AlertCircle,
    title: 'Working without guardrails',
    text: 'Without a clear system, paralegals rely on memory, old files, and informal templates. Quality varies. Attorneys spend time correcting instead of approving.',
  },
  {
    icon: Users,
    title: 'Limited by access, not ability',
    text: 'Paralegals are often capable of far more than they are given tools for. The bottleneck is not skill — it is access to AI-powered workflows designed for their role.',
  },
];

const capabilities = [
  {
    icon: FileSearch,
    title: 'Document Drafting from Templates',
    text: 'Generate engagement letters, demand letters, discovery requests, and routine filings from approved firm templates — with AI filling in matter-specific details automatically.',
    outcome: 'Cut routine drafting time by 70%',
  },
  {
    icon: BookOpen,
    title: 'Research Summarization',
    text: 'Feed case law, statutes, or uploaded documents to the AI for structured summaries. Get key holdings, relevant facts, and citations ready for attorney review in minutes.',
    outcome: 'Deliver polished research memos, not raw dumps',
  },
  {
    icon: Zap,
    title: 'Contract Prep & Checklist',
    text: 'Run a pre-review checklist on any contract before it reaches an attorney. Flag missing clauses, obvious issues, and required fields — so attorney time is spent on real risk, not admin.',
    outcome: 'Attorney reviews 2x faster with pre-screened docs',
  },
  {
    icon: Database,
    title: 'Firm Knowledge at Your Fingertips',
    text: 'Search the shared firm knowledge base for precedent language, past matter summaries, and approved clause positions — without interrupting an attorney to ask.',
    outcome: 'Self-serve answers from firm work product',
  },
];

const accessControls = [
  { role: 'Attorney', access: 'Full platform — research, drafting, contract review, knowledge base, admin', color: 'text-brand-400' },
  { role: 'Paralegal', access: 'Drafting tools, research summaries, shared knowledge base, template library', color: 'text-slate-200' },
  { role: 'Staff/Admin', access: 'Document management, shared templates, file upload — no AI output tools', color: 'text-slate-400' },
];

const workflowSteps = [
  { step: 'Attorney uploads firm playbooks and approved templates', who: 'Setup (once)' },
  { step: 'Paralegal opens a new matter and pulls the relevant template', who: 'Paralegal' },
  { step: 'AI drafts the document with matter-specific details pre-filled', who: 'AI' },
  { step: 'Paralegal reviews, edits, and flags for attorney approval', who: 'Paralegal' },
  { step: 'Attorney reviews the near-final document, not a raw first draft', who: 'Attorney' },
];

const testimonials = [
  {
    quote: 'I used to spend three hours on discovery requests. Now I spend forty-five minutes because the AI generates the first draft from our approved template and I refine it.',
    name: 'Senior paralegal, litigation firm',
    detail: 'Handles 40% more matter volume',
  },
  {
    quote: 'The firm knowledge base means I can find the right clause language without bothering an attorney. It is faster and I feel more confident in what I deliver.',
    name: 'Paralegal, transactional boutique',
    detail: 'Reduced attorney interruptions by half',
  },
];

const trustItems = [
  { icon: Lock, text: 'Data never used to train AI models' },
  { icon: Shield, text: 'AES-256 encryption at rest & in transit' },
  { icon: Database, text: 'Matter-level data isolation' },
  { icon: Check, text: 'Role-based access controls' },
];

export default function ParalegalsPage() {
  const [practice, setPractice] = useState<Practice>('litigation');
  const [openQ, setOpenQ] = useState<number | null>(null);
  const hero = heroVariants[practice];

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 right-1/3 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/4 w-[400px] h-[400px] bg-accent-500/[0.015] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                <ClipboardList className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-brand-500 tracking-widest uppercase">For Paralegals & Legal Staff</span>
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
              Included on every plan — 2 paralegal/staff seats per attorney seat at no extra cost.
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
              Paralegals are capable of more than their tools allow.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              The work is there. The skill is there. The bottleneck is tooling — not talent.
              AI closes the gap between what paralegals can do and what they are currently
              equipped to deliver.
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
              AI tools designed for the paralegal workflow.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Every feature is built for the specific work paralegals do — with access
              controls that protect the parts they should not touch and empower the parts
              they should.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors duration-200">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <cap.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-base font-semibold text-slate-50 mb-2">{cap.title}</h3>
                    <p className="text-sm text-slate-400 leading-relaxed mb-4">{cap.text}</p>
                    <div className="flex items-center gap-2">
                      <Check className="w-3.5 h-3.5 text-brand-500 shrink-0" strokeWidth={2.5} />
                      <span className="text-sm font-semibold text-brand-500">{cap.outcome}</span>
                    </div>
                  </div>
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
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">How The Workflow Works</p>
              <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
                From raw request to attorney-ready work product.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-10">
                The goal is not to replace paralegal judgment — it is to remove the
                low-leverage steps so paralegals can focus on the work that actually
                requires their expertise.
              </p>
              <div className="space-y-2 mb-12">
                {workflowSteps.map((step, i) => (
                  <div key={i} className="flex gap-5 p-4 rounded-xl hover:bg-slate-800/30 transition-colors duration-150">
                    <div className="w-6 h-6 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brand-500">{i + 1}</span>
                    </div>
                    <div className="flex-1 border-l border-slate-800 pl-5">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xs font-bold text-brand-500/70 uppercase tracking-wider">{step.who}</span>
                      </div>
                      <div className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" strokeWidth={2} />
                        <p className="text-sm text-slate-200 leading-relaxed">{step.step}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
                <p className="text-sm font-semibold text-slate-50 mb-4">Role-Based Access</p>
                <div className="space-y-3">
                  {accessControls.map((row) => (
                    <div key={row.role} className="flex items-start gap-4">
                      <span className={`text-xs font-bold uppercase tracking-wider w-20 shrink-0 pt-0.5 ${row.color}`}>{row.role}</span>
                      <p className="text-xs text-slate-400 leading-relaxed">{row.access}</p>
                    </div>
                  ))}
                </div>
                <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                  Admins configure role assignments. Paralegals cannot access attorney-only workflows or modify firm playbooks.
                </p>
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What paralegals say</p>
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
                <p className="text-sm font-semibold text-slate-50 mb-1">Paralegal seats are included free.</p>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  Every Solo and Team plan includes 2 paralegal/staff seats per attorney seat.
                  No extra cost. No per-user add-ons.
                </p>
                <ul className="space-y-2 mb-4">
                  {[
                    'Drafting tools with firm templates',
                    'Research summarization',
                    'Shared knowledge base access',
                    'Role-based permissions (can\'t modify playbooks)',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="text-xs text-slate-300 leading-snug">{item}</span>
                    </li>
                  ))}
                </ul>
                <Link to="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors">
                  See what's included <ArrowRight className="w-3.5 h-3.5" />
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
              Guardrails that protect the firm (and the paralegal)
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
