import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Briefcase, ArrowRight, FileSearch, BookOpen, Brain,
  Clock, Shield, Check, ChevronRight, Star, Users,
  TrendingUp, Lock, Database, ChevronDown, ChevronUp
} from 'lucide-react';
import CTABar from '../../components/home/CTABar';

type Practice = 'litigation' | 'transactional';

const heroVariants: Record<Practice, { headline: string; subhead: string }> = {
  litigation: {
    headline: 'Move faster on the agreements that slow you down.',
    subhead: 'Issue-spot, redline, and summarize recurring documents with an attorney-led workflow — without hiring.',
  },
  transactional: {
    headline: 'Faster review, cleaner redlines, better client communication.',
    subhead: 'Turn first-pass contract review into a repeatable workflow you can scale when you add staff.',
  },
};

const objections = [
  {
    q: 'I don\'t have time to set this up.',
    a: 'The guided evaluation includes a 15-minute kickoff and playbook starter set. You\'re reviewing real contracts in the first session.',
  },
  {
    q: 'Will this work when I hire a paralegal?',
    a: 'Yes — permissions and shared playbooks support growth. Add staff seats and they work within your approved positions from day one.',
  },
];

const painPoints = [
  {
    icon: Clock,
    title: 'Every hour is your hour',
    text: 'There is no associate to hand off to. Research, drafting, contract review, and client communication all land on your desk — leaving precious little time for actual legal strategy.',
  },
  {
    icon: Users,
    title: 'Competing against bigger benches',
    text: 'Mid-size firms have dedicated paralegals, research staff, and template libraries built over decades. You are expected to match their output with a fraction of the resources.',
  },
  {
    icon: TrendingUp,
    title: 'Revenue capped by capacity',
    text: 'You can only bill so many hours. Every hour spent on low-leverage tasks like citation checking or boilerplate drafting is an hour you could not spend on higher-value client work.',
  },
];

const capabilities = [
  {
    icon: Brain,
    title: 'AI Legal Research',
    text: 'Ask any question in plain English. Get source-linked, jurisdiction-aware answers grounded in case law, statutes, and your own uploaded work product — with every citation you can verify.',
    outcome: '2–4 hours saved per research task',
  },
  {
    icon: BookOpen,
    title: 'Brief & Motion Drafting',
    text: 'AI-assisted drafting that pulls from your precedent library and cites real, verified authorities. First draft ready in minutes — yours to edit and file.',
    outcome: 'Draft first versions 5x faster',
  },
  {
    icon: FileSearch,
    title: 'Contract Review',
    text: 'Upload any agreement and receive clause-by-clause risk scoring, non-standard provision detection, and suggested redlines — all grounded in your preferred positions.',
    outcome: 'Review contracts in minutes, not hours',
  },
  {
    icon: Shield,
    title: 'Personal Knowledge Base',
    text: 'Upload your briefs, motions, memos, and research. Every future output is grounded in your actual work product — not generic AI. Your institutional memory, always accessible.',
    outcome: 'Stop re-researching the same issues',
  },
];

const dayInLife = [
  { time: '8:00 AM', task: 'Morning research sprint', ai: 'Pull 5 on-point cases with verified citations in under 10 minutes' },
  { time: '9:30 AM', task: 'Draft motion to compel', ai: 'First draft generated from your template library, pre-cited' },
  { time: '11:00 AM', task: 'New client contract review', ai: 'Issue report with 4 flagged clauses and redline suggestions, ready in 8 minutes' },
  { time: '1:00 PM', task: 'Client prep for deposition', ai: 'Deposition outline generated from uploaded discovery docs' },
  { time: '3:00 PM', task: 'Demand letter for new matter', ai: 'Drafted from comparable letters in your knowledge base' },
  { time: '4:30 PM', task: 'Wind down & plan tomorrow', ai: '2–4 hours recovered vs. unassisted workflow' },
];

const testimonials = [
  {
    quote: 'I went from dreading contract review to completing it before lunch. The clause scoring alone saves me two hours per matter.',
    name: 'Solo practitioner, business law',
    detail: '5-attorney equivalent output, 1 person',
  },
  {
    quote: 'Research that used to take half a day now takes thirty minutes. I can take more cases without hiring.',
    name: 'Solo litigator, civil practice',
    detail: 'Recovered 12 billable hours per month',
  },
];

const trustItems = [
  { icon: Lock, text: 'Data never used to train AI models' },
  { icon: Shield, text: 'AES-256 encryption at rest & in transit' },
  { icon: Database, text: 'Matter-level data isolation' },
  { icon: Check, text: 'GDPR & CCPA-aligned processes' },
];

export default function SoloAttorneysPage() {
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
                <Briefcase className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-brand-500 tracking-widest uppercase">For Solo Attorneys</span>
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
              Solo-friendly now. Team-ready when you grow.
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
              Solo practice was not designed to scale.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              The economics of solo practice haven't changed — but AI has. The same output
              that used to require a full team is now achievable by one prepared attorney.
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
              Your AI co-counsel for research, drafting, and contract review.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Three core workflows. Everything grounded in your documents. No hallucinations
              handed to clients — every output is citation-verified before it leaves your desk.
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
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">A Day With LegalBreeze</p>
              <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
                What solo practice looks like with AI in your workflow.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-10">
                This is not a demo scenario. It is a compressed version of what attorneys
                are doing with LegalBreeze today — across litigation, transactional, and
                advisory practices.
              </p>
              <div className="space-y-1">
                {dayInLife.map((step, i) => (
                  <div key={i} className="flex gap-6 p-4 rounded-xl hover:bg-slate-800/30 transition-colors duration-150 group">
                    <div className="w-20 shrink-0 pt-0.5">
                      <span className="text-xs font-bold text-brand-500 tabular-nums">{step.time}</span>
                    </div>
                    <div className="flex-1 border-l border-slate-800 pl-6">
                      <p className="text-sm font-semibold text-slate-50 mb-1">{step.task}</p>
                      <div className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-brand-500/60 shrink-0 mt-0.5" strokeWidth={2} />
                        <p className="text-xs text-slate-400 leading-relaxed">{step.ai}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What attorneys say</p>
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
                <p className="text-sm font-semibold text-slate-50 mb-2">Solo plan includes:</p>
                <ul className="space-y-2">
                  {[
                    'AI Research with source-linked answers',
                    'Drafting for emails, letters, motions, agreements',
                    'Contract review: issue spotting + redlines',
                    '2 staff/paralegal seats included',
                    'Personal knowledge base',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="text-xs text-slate-300 leading-snug">{item}</span>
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
              Solo-friendly now. Team-ready when you grow.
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
