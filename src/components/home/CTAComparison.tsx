import { Link } from 'react-router-dom';
import { Calendar, Play, FileText, ArrowRight, Clock, CheckCircle2, Users, Zap } from 'lucide-react';

const ctaOptions = [
  {
    id: 'demo',
    title: 'Book 15-min Demo',
    subtitle: 'with a Product Specialist',
    description: 'Live walkthrough tailored to your practice area and use case.',
    icon: Calendar,
    primary: true,
    href: '/contact',
    details: {
      timeToValue: '15 minutes',
      inputsNeeded: 'None (we use sample docs)',
      nextSteps: 'Receive calendar link, join video call, see AI on relevant contracts',
      includes: ['Live Q&A', 'Custom use case discussion', 'Pricing & timeline review'],
    },
  },
  {
    id: 'interactive',
    title: 'Try Interactive Demo',
    subtitle: 'in your Browser',
    description: 'Explore contract review with sample documents. No signup required.',
    icon: Play,
    primary: false,
    href: '/demo/contract',
    details: {
      timeToValue: 'Instant',
      inputsNeeded: 'None',
      nextSteps: 'Click to open demo environment, test AI on pre-loaded contracts',
      includes: ['Sample NDA review', 'Risk summary output', 'Redline preview'],
    },
  },
  {
    id: 'evaluation',
    title: 'Start 14-Day Evaluation',
    subtitle: 'Guided Trial',
    description: 'Full access to prove ROI on your real documents with onboarding support.',
    icon: FileText,
    primary: false,
    href: '/guided-evaluation',
    details: {
      timeToValue: 'Same day',
      inputsNeeded: '5-10 sample documents',
      nextSteps: 'Create account, schedule onboarding call, upload docs, measure results',
      includes: ['Full platform access', 'Kickoff call', 'Playbook setup', 'ROI tracking'],
    },
  },
];

export default function CTAComparison() {
  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="cta-comparison-heading">
      <div className="container-max mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Choose Your Path
          </p>
          <h2 id="cta-comparison-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
            Three ways to see LegalBreeze in action
          </h2>
          <p className="text-base text-slate-300">
            Pick the option that matches your timeline and evaluation needs.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {ctaOptions.map((option) => (
            <div
              key={option.id}
              className={`relative p-6 rounded-2xl border transition-all duration-300 ${
                option.primary
                  ? 'border-brand-500/40 bg-brand-500/5 hover:border-brand-500/60'
                  : 'border-slate-800 bg-slate-950/50 hover:border-slate-700'
              }`}
            >
              {option.primary && (
                <div className="absolute -top-3 left-6 px-3 py-1 rounded-full bg-brand-500 text-xs font-semibold text-white">
                  Most Popular
                </div>
              )}

              <div className="flex items-start gap-4 mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${
                  option.primary ? 'bg-brand-500/20' : 'bg-slate-800'
                }`}>
                  <option.icon className={`w-6 h-6 ${option.primary ? 'text-brand-400' : 'text-slate-400'}`} strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-white">{option.title}</h3>
                  <p className="text-sm text-slate-400">{option.subtitle}</p>
                </div>
              </div>

              <p className="text-sm text-slate-300 mb-6">{option.description}</p>

              <div className="space-y-4 mb-6">
                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50">
                  <Clock className="w-4 h-4 text-slate-500" />
                  <div>
                    <p className="text-xs text-slate-500">Time to first output</p>
                    <p className="text-sm font-medium text-slate-200">{option.details.timeToValue}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50">
                  <Zap className="w-4 h-4 text-slate-500" />
                  <div>
                    <p className="text-xs text-slate-500">What you need to provide</p>
                    <p className="text-sm font-medium text-slate-200">{option.details.inputsNeeded}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-lg bg-slate-900/50">
                  <Users className="w-4 h-4 text-slate-500" />
                  <div>
                    <p className="text-xs text-slate-500">What happens next</p>
                    <p className="text-sm font-medium text-slate-200">{option.details.nextSteps}</p>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Includes:</p>
                <div className="space-y-1.5">
                  {option.details.includes.map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" strokeWidth={2} />
                      <span className="text-sm text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                to={option.href}
                className={`w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold transition-colors ${
                  option.primary
                    ? 'bg-brand-600 text-white hover:bg-brand-500'
                    : 'border border-slate-700 text-slate-200 hover:bg-slate-800 hover:border-slate-600'
                }`}
              >
                {option.title}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        <div className="mt-10 text-center">
          <p className="text-sm text-slate-500">
            Questions about which option is right for your firm?{' '}
            <Link to="/contact" className="text-brand-400 hover:text-brand-300 underline underline-offset-2">
              Talk to our team
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
