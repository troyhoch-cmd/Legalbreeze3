import { Link } from 'react-router-dom';
import { Brain, BookOpen, FileSearch, Database, Workflow, ArrowRight } from 'lucide-react';

const capabilities = [
  {
    icon: Brain,
    number: '01',
    title: 'AI Legal Assistant',
    description: 'Draft motions, analyze discovery, prep depositions, write demand letters, and summarize matters. Grounded in your documents and verified sources.',
    bullets: ['Motion drafting', 'Discovery analysis', 'Client summaries'],
    href: '/features',
  },
  {
    icon: BookOpen,
    number: '02',
    title: 'AI Legal Research',
    description: 'Find case law. Verify citations. Natural language search with jurisdiction filtering. Replace hours of manual research with minutes of precision.',
    bullets: ['Citation validation', 'Key holding extraction', 'Jurisdiction filtering'],
    href: '/features',
  },
  {
    icon: FileSearch,
    number: '03',
    title: 'AI Contract Review',
    description: 'Clause-by-clause risk scoring, non-standard term detection, redline suggestions, and plain-English explanations. Win more deals without adding headcount.',
    bullets: ['Risk scoring', 'Redline suggestions', 'Non-standard term detection'],
    href: '/features',
  },
  {
    icon: Database,
    number: '04',
    title: 'Firm Knowledge Base',
    description: "Turn your past motions, briefs, templates, and contracts into searchable intelligence. Every AI response grounded in your own firm's precedents.",
    bullets: ['Upload past work', 'Searchable precedents', 'Matter-scoped access'],
    href: '/features',
  },
  {
    icon: Workflow,
    number: '05',
    title: 'Workflow Automation',
    description: 'Automate intake, drafting, and repetitive tasks. Reduce admin time. Increase billable time. No retraining required.',
    bullets: ['Intake automation', 'Document assembly', 'Template-based drafting'],
    href: '/features',
  },
];

export default function WorkflowStepper() {
  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            What You Can Do
          </p>
          <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
            Five capabilities. One platform.
          </h2>
          <p className="text-slate-300 leading-relaxed">
            Not generic AI adapted for law. Every feature is purpose-built for how
            attorneys and their teams actually work.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {capabilities.map((cap) => (
            <Link
              key={cap.number}
              to={cap.href}
              className="group flex flex-col p-7 rounded-2xl border border-slate-800 bg-slate-950/50 hover:border-slate-600 hover:bg-slate-900/50 transition-all duration-300"
            >
              <div className="flex items-start justify-between mb-5">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center group-hover:bg-brand-500/15 transition-colors duration-300 shrink-0">
                  <cap.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <span className="text-xs font-bold text-slate-700 group-hover:text-slate-600 transition-colors">
                  {cap.number}
                </span>
              </div>

              <h3 className="text-base font-semibold text-slate-50 mb-3">
                {cap.title}
              </h3>

              <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
                {cap.description}
              </p>

              <div className="space-y-1.5 mb-5">
                {cap.bullets.map((b) => (
                  <div key={b} className="flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-brand-500 shrink-0" />
                    <span className="text-xs text-slate-500">{b}</span>
                  </div>
                ))}
              </div>

              <div className="flex items-center gap-1.5 text-xs font-semibold text-brand-500 group-hover:gap-2.5 transition-all duration-300 mt-auto">
                Learn more
                <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </Link>
          ))}

          <div className="flex flex-col p-7 rounded-2xl border border-dashed border-slate-800 bg-slate-950/30 justify-center items-center text-center">
            <p className="text-sm font-semibold text-slate-400 mb-3">How it works</p>
            <div className="space-y-2">
              <p className="text-sm text-slate-500">Connect your documents</p>
              <p className="text-sm text-slate-500">Ask in plain English</p>
              <p className="text-sm text-slate-500">Get structured legal output</p>
              <p className="text-sm text-slate-500">Export into your workflow</p>
            </div>
            <p className="text-xs text-slate-600 mt-5">No retraining required.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
