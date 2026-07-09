import { Upload, Sparkles, CheckCircle2, ArrowRight, Clock } from 'lucide-react';

const steps = [
  {
    number: '1',
    title: 'Ingest',
    description: 'Upload contracts, briefs, or documents. Connect Clio, Google Drive, or upload directly.',
    time: '~30 seconds',
    icon: Upload,
  },
  {
    number: '2',
    title: 'Analyze',
    description: 'AI scans for risks, extracts key clauses, and surfaces relevant precedent from your firm knowledge.',
    time: '~2 minutes',
    icon: Sparkles,
  },
  {
    number: '3',
    title: 'Review & Output',
    description: 'Attorney reviews AI-flagged issues, approves suggestions, and exports client-ready work product.',
    time: 'You decide',
    icon: CheckCircle2,
  },
];

export default function HowItWorksQuick() {
  return (
    <section className="py-12 bg-slate-950 border-t border-slate-800/50" aria-labelledby="how-it-works-quick">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
          <div>
            <h2 id="how-it-works-quick" className="text-lg font-bold text-white">
              How it works in 3 steps
            </h2>
            <p className="text-sm text-slate-400 mt-1">
              From document upload to attorney-approved output
            </p>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-accent-500/10 border border-accent-500/20">
            <Clock className="w-4 h-4 text-accent-500" />
            <span className="text-sm font-medium text-accent-400">15 min to first AI output</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative p-5 rounded-xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                  <step.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-bold text-brand-500">STEP {step.number}</span>
                    <span className="text-xs text-slate-600">|</span>
                    <span className="text-xs text-slate-500">{step.time}</span>
                  </div>
                  <h3 className="text-base font-semibold text-white mb-1">{step.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{step.description}</p>
                </div>
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden md:flex absolute top-1/2 -right-2 w-4 h-4 items-center justify-center z-10">
                  <ArrowRight className="w-4 h-4 text-slate-700" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
