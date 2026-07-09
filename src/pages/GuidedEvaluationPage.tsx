import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, CheckCircle2, Clock, Shield, FileSearch,
  Check, ChevronDown, ChevronUp, Star, Users, BookOpen
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

const steps = [
  {
    day: 'Session 1',
    duration: '15 min kickoff',
    title: 'Kickoff call — set up your starter playbook',
    detail: 'We walk through your top 3–5 contract types and map your standard positions into a starter clause playbook. Done in the call.',
    who: 'You + LegalBreeze team',
  },
  {
    day: 'Days 1–3',
    duration: 'Self-paced',
    title: 'Run your first 3–5 real contracts',
    detail: 'Upload actual agreements from recent matters. Get clause-by-clause risk reports, issue summaries, and redline suggestions — all against your positions.',
    who: 'You (30 min per contract)',
  },
  {
    day: 'Days 4–7',
    duration: 'Team review',
    title: 'Add your staff and test the workflow',
    detail: 'Add a paralegal or associate. Have them run a first pass. You review and approve. Measure how much time the review step takes versus doing it yourself.',
    who: 'Your team',
  },
  {
    day: 'Day 14',
    duration: '30 min readout',
    title: 'Measure results and decide on rollout',
    detail: 'We review time saved, QC reduction, and output quality with you. You decide whether to roll out — with full data, not a gut feeling.',
    who: 'You + LegalBreeze team',
  },
];

const whatYouGet = [
  { icon: FileSearch, label: 'Starter clause playbook', detail: 'Built from your real positions in the kickoff call' },
  { icon: CheckCircle2, label: '3–5 real contract reviews', detail: 'On actual documents from your practice' },
  { icon: Users, label: 'Full team access', detail: 'All attorney and staff seats active for the evaluation' },
  { icon: BookOpen, label: 'Knowledge base setup', detail: 'Upload your work product to seed the firm knowledge base' },
  { icon: Clock, label: 'Time-saved measurement', detail: 'Compare before/after review times with your team' },
  { icon: Shield, label: 'No commitment required', detail: 'Decide after the 14 days, with full data' },
];

const objections = [
  {
    q: 'We don\'t have time.',
    a: 'Kickoff is 15 minutes. We do the playbook setup with you in the call. The first contract review takes 20–30 minutes. That is all you need to commit upfront.',
  },
  {
    q: 'We need partner control.',
    a: 'Partners approve playbooks. Attorney review remains the final gate before anything is used or delivered. No output leaves without approval.',
  },
  {
    q: 'We need proof before committing.',
    a: 'That is exactly what the guided evaluation is for. Run a measurable pilot on your real documents. See the numbers. Then decide.',
  },
];

const testimonials = [
  {
    quote: 'I was skeptical. The kickoff was 15 minutes. We ran four contracts in the first week. By day 10 I knew we were rolling it out.',
    name: 'Managing partner, 7-attorney firm',
    detail: 'Full rollout in 3 weeks',
  },
  {
    quote: 'The guided eval was structured enough that we actually measured time saved. 2.5 hours per contract down to 40 minutes. That was the conversation I needed to have with my partners.',
    name: 'Senior associate, transactional boutique',
    detail: '73% reduction in first-pass review time',
  },
];

export default function GuidedEvaluationPage() {
  const [openQ, setOpenQ] = useState<number | null>(null);

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 right-1/3 w-[400px] h-[400px] bg-accent-500/[0.015] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/20 bg-brand-500/5 mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
              <span className="text-xs font-semibold text-brand-400 tracking-widest uppercase">14-Day Guided Evaluation</span>
            </div>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6 leading-[1.08]">
              Prove ROI on your documents — in 14 days.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-4">
              We will run LegalBreeze on 3–5 real contracts, set up your starter clause
              playbook, and measure time saved and QC improvements with your pilot team.
            </p>
            <p className="text-sm text-slate-400 mb-10">
              No commitment until you see the numbers. Kickoff is 15 minutes.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Kickoff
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

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">The 14-Day Plan</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Structured to remove rollout risk.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Four steps, 14 days, measurable results. Every session is designed so you
              leave with something useful — not just a promise of future value.
            </p>
          </div>
          <div className="space-y-4 max-w-3xl">
            {steps.map((step, i) => (
              <div key={i} className="flex gap-6 p-6 rounded-2xl border border-slate-800 bg-slate-950/50 hover:border-slate-700 transition-colors duration-150">
                <div className="shrink-0">
                  <div className="w-8 h-8 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center mb-2">
                    <span className="text-xs font-bold text-brand-500">{i + 1}</span>
                  </div>
                  <p className="text-xs font-bold text-brand-500 whitespace-nowrap">{step.day}</p>
                  <p className="text-xs text-slate-500 whitespace-nowrap">{step.duration}</p>
                </div>
                <div className="flex-1 border-l border-slate-800 pl-6">
                  <h3 className="text-sm font-semibold text-slate-50 mb-2">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed mb-2">{step.detail}</p>
                  <p className="text-xs text-slate-500 font-medium">{step.who}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">What's Included</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Everything you need to run a real pilot.
            </h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-4xl">
            {whatYouGet.map((item) => (
              <div key={item.label} className="flex items-start gap-4 p-5 rounded-xl border border-slate-800 bg-slate-900/30">
                <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-50 mb-1">{item.label}</p>
                  <p className="text-xs text-slate-400 leading-snug">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Designed to remove rollout risk
            </h2>
            <div className="space-y-2 mb-14">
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

            <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What participants say</p>
            <div className="grid md:grid-cols-2 gap-5">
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
            </div>

            <div className="mt-10 p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5">
              <p className="text-sm font-semibold text-slate-50 mb-2">Ready to start?</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">
                Book a 15-minute kickoff. We will set up your playbook in the call and you
                run your first contract the same day.
              </p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Link to="/contact" className="btn-primary text-sm px-6 py-3 gap-2">
                  Book a 15-min Kickoff
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/solutions/contract-review" className="btn-outline text-sm px-6 py-3">
                  See Sample Outputs First
                </Link>
              </div>
              <p className="text-xs text-slate-500 mt-4">Built for 5–25 attorney firms. Kickoff call included. No obligation.</p>
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
