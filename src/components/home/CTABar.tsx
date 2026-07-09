import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Play, Calendar, FileText, Clock } from 'lucide-react';

const pilotIncludes = [
  'Kickoff call included — 15 minutes to get started',
  'Clause playbook setup with your real documents',
  'Full platform access for attorneys and staff',
  'No credit card required',
];

const ctaOptions = [
  {
    title: 'Book 15-min Demo with Specialist',
    description: 'Live walkthrough on your use case. Ask questions, see real outputs.',
    nextStep: 'You will receive a calendar link to schedule with a product specialist.',
    href: '/contact',
    icon: Calendar,
    primary: true,
  },
  {
    title: 'Try Interactive Demo in Browser',
    description: 'Explore contract review with sample documents. No signup required.',
    nextStep: 'Instant access to a guided demo environment in your browser.',
    href: '/demo/contract',
    icon: Play,
    primary: false,
  },
  {
    title: 'Start Guided 14-day Evaluation',
    description: 'Full access to prove ROI on your real documents.',
    nextStep: 'Create account, then schedule onboarding call with your specialist.',
    href: '/guided-evaluation',
    icon: FileText,
    primary: false,
  },
];

export default function CTABar() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Get Started
            </p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-6">
              See it work on your contracts.
              <br />
              <span className="text-brand-400">In 15 minutes.</span>
            </h2>
            <p className="text-lg text-slate-300 mb-10 leading-relaxed">
              Choose how you want to explore LegalBreeze. Every option gets you to AI-powered output quickly.
            </p>

            <div className="space-y-4">
              {ctaOptions.map((option) => (
                <Link
                  key={option.title}
                  to={option.href}
                  className={`group block p-5 rounded-xl border transition-all duration-200 ${
                    option.primary
                      ? 'border-brand-500/30 bg-brand-500/5 hover:border-brand-500/50 hover:bg-brand-500/10'
                      : 'border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                      option.primary ? 'bg-brand-500/20' : 'bg-slate-800'
                    }`}>
                      <option.icon className={`w-5 h-5 ${option.primary ? 'text-brand-400' : 'text-slate-400 group-hover:text-brand-500'} transition-colors`} strokeWidth={1.5} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-base font-semibold text-white">{option.title}</h3>
                        <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-brand-500 group-hover:translate-x-0.5 transition-all" />
                      </div>
                      <p className="text-sm text-slate-400 mb-2">{option.description}</p>
                      <p className="text-xs text-slate-500 flex items-center gap-1.5">
                        <Clock className="w-3 h-3" />
                        Next: {option.nextStep}
                      </p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>

            <p className="text-xs text-slate-500 mt-6">
              Built for 5–25 attorney firms. No obligation. Cancel anytime.
            </p>
          </div>

          <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
            <p className="text-sm font-semibold text-slate-50 mb-6">Your guided evaluation includes:</p>
            <div className="space-y-4">
              {pilotIncludes.map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0" strokeWidth={1.5} />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
            <div className="mt-8 pt-6 border-t border-slate-800">
              <p className="text-xs text-slate-500 mb-1">Measurable ROI in</p>
              <p className="text-2xl font-extrabold text-white">14 days</p>
              <p className="text-xs text-slate-500 mt-1">Time saved and QC reduction, proven on your documents.</p>
            </div>

            <div className="mt-6 pt-6 border-t border-slate-800">
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">What happens next?</p>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-brand-400">1</span>
                  </div>
                  <p className="text-xs text-slate-400">Schedule 15-min kickoff call</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-brand-400">2</span>
                  </div>
                  <p className="text-xs text-slate-400">Upload 5-10 sample documents</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-5 h-5 rounded-full bg-brand-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-brand-400">3</span>
                  </div>
                  <p className="text-xs text-slate-400">See AI output on your contracts</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
