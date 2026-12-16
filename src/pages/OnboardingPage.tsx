import { demoBookingHref } from '../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, FileText, Upload, Sparkles, FolderOpen, Share2, Shield, CheckCircle2, Circle, Calendar, File as FileEdit, Send, Plug, Check, Briefcase, ArrowRight, Play, BookOpen, Zap } from 'lucide-react';
import CTABar from '../components/home/CTABar';

const stackOptions = [
  { name: 'Clio', available: true },
  { name: 'MyCase', available: true },
  { name: 'PracticePanther', available: false },
  { name: 'Google Calendar', available: true },
  { name: 'Microsoft 365', available: true },
  { name: 'Stripe', available: true },
];

const sampleMatters = [
  {
    name: 'Sample: NDA Review',
    type: 'Contract Review',
    description: 'Review a standard non-disclosure agreement with AI-powered clause analysis',
    documents: ['NDA_Sample_v1.docx'],
    estimatedTime: '3 min',
  },
  {
    name: 'Sample: PI Intake',
    type: 'Client Intake',
    description: 'Process a personal injury intake form and generate conflict-ready summary',
    documents: ['Intake_Form_PI.pdf'],
    estimatedTime: '2 min',
  },
  {
    name: 'Sample: Employment Research',
    type: 'Legal Research',
    description: 'Research non-compete enforceability in California with cited sources',
    documents: [],
    estimatedTime: '1 min',
  },
];

const quickActions = [
  {
    icon: FileText,
    title: 'Review a Contract',
    description: 'Upload any contract for AI-powered clause analysis and risk scoring',
    href: '/demo/contract',
    cta: 'Try Demo',
  },
  {
    icon: BookOpen,
    title: 'Research a Question',
    description: 'Ask a legal question and get source-linked answers',
    href: '/demo/research',
    cta: 'Try Demo',
  },
  {
    icon: Briefcase,
    title: 'Load Sample Matter',
    description: 'Explore a pre-loaded matter with documents and AI analysis',
    href: '#sample-matters',
    cta: 'View Samples',
  },
];

function StackSelector() {
  const [selected, setSelected] = useState<Set<string>>(new Set());

  const toggle = (name: string) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(name)) next.delete(name);
      else next.add(name);
      return next;
    });
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-4">
      {stackOptions.map((integration) => {
        const isSelected = selected.has(integration.name);
        return (
          <button
            key={integration.name}
            onClick={() => integration.available && toggle(integration.name)}
            disabled={!integration.available}
            className={`p-4 rounded-lg text-left transition-all duration-200 min-h-[44px] ${
              isSelected
                ? 'bg-brand-500/10 border-2 border-brand-500 ring-1 ring-brand-500/20'
                : integration.available
                  ? 'bg-slate-900/50 border border-slate-800 hover:border-brand-500/50 cursor-pointer'
                  : 'bg-slate-900/30 border border-slate-800/50 opacity-60 cursor-not-allowed'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-200">{integration.name}</span>
              {isSelected && (
                <Check className="w-4 h-4 text-brand-500" />
              )}
            </div>
            <span className={`text-xs mt-1 block ${
              isSelected
                ? 'text-brand-400'
                : integration.available
                  ? 'text-slate-500'
                  : 'text-slate-600'
            }`}>
              {isSelected ? 'Selected' : integration.available ? 'Click to select' : 'Coming soon'}
            </span>
          </button>
        );
      })}
    </div>
  );
}

export default function OnboardingPage() {
  const steps = [
    {
      icon: Users,
      title: 'Choose your role',
      description: 'Solo Attorney, Small Firm, or Paralegal',
      preview: (
        <div className="grid gap-3 mt-4 sm:grid-cols-3">
          {['Solo Attorney', 'Small Firm', 'Paralegal'].map((role) => (
            <div key={role} className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-brand-500/50 transition-colors cursor-pointer">
              <div className="text-sm font-medium text-slate-200">{role}</div>
            </div>
          ))}
        </div>
      ),
    },
    {
      icon: Plug,
      title: 'Connect your stack',
      description: 'Tell us what you use today so we can connect it immediately',
      preview: <StackSelector />,
    },
    {
      icon: FileText,
      title: 'Pick a use case',
      description: 'Intake, Contract Review, Research, or Drafting',
      preview: (
        <div className="grid grid-cols-2 gap-3 mt-4">
          {['Intake', 'Contract Review', 'Research', 'Drafting'].map((useCase) => (
            <div key={useCase} className="p-4 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-brand-500/50 transition-colors cursor-pointer">
              <div className="text-sm font-medium text-slate-200">{useCase}</div>
            </div>
          ))}
        </div>
      )
    },
    {
      icon: Upload,
      title: 'Upload or paste sample',
      description: 'Try with your own intake form or use a sample',
      preview: (
        <div className="mt-4 p-8 bg-slate-900/50 border-2 border-dashed border-slate-800 rounded-lg hover:border-brand-500/50 transition-colors cursor-pointer">
          <div className="flex flex-col items-center justify-center gap-2">
            <Upload className="w-8 h-8 text-slate-600" />
            <div className="text-sm text-slate-400">Drop file or click to upload</div>
            <div className="text-xs text-slate-500">or use a sample document</div>
          </div>
        </div>
      )
    },
    {
      icon: Sparkles,
      title: 'AI generates output',
      description: 'Get an instant intake summary, conflict-ready fields, and suggested follow-up',
      preview: (
        <div className="mt-4 p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent-500 mt-1.5"></div>
              <div>
                <div className="text-sm font-medium text-slate-200">Client Summary</div>
                <div className="text-xs text-slate-400 mt-1">John Doe - Personal Injury - Slip & Fall - Statute expires 12/2026</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent-500 mt-1.5"></div>
              <div>
                <div className="text-sm font-medium text-slate-200">Conflict Check Fields</div>
                <div className="text-xs text-slate-400 mt-1">Defendant: ABC Corp, Related parties: 2 identified</div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-2 h-2 rounded-full bg-accent-500 mt-1.5"></div>
              <div>
                <div className="text-sm font-medium text-slate-200">Suggested Follow-Up</div>
                <div className="text-xs text-slate-400 mt-1">Request medical records, Schedule consultation, Send retainer agreement</div>
              </div>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: FolderOpen,
      title: 'Save to a Matter',
      description: 'Organize output into a matter with docs, tasks, and timeline',
      preview: (
        <div className="mt-4 p-4 bg-slate-900/50 border border-slate-800 rounded-lg">
          <div className="text-sm font-medium text-slate-200 mb-3">Matter: Doe v. ABC Corp</div>
          <div className="space-y-2 text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <FileText className="w-3.5 h-3.5" />
              <span>Intake form (draft)</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>3 tasks created</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>Timeline initialized</span>
            </div>
          </div>
        </div>
      )
    },
    {
      icon: Share2,
      title: 'Share or export',
      description: 'Send a one-pager, ROI snapshot, or security summary to your partner/committee',
      preview: (
        <div className="grid gap-3 mt-4 sm:grid-cols-3">
          {['One-Pager PDF', 'ROI Snapshot', 'Security Summary'].map((option) => (
            <div key={option} className="p-3 bg-slate-900/50 border border-slate-800 rounded-lg hover:border-brand-500/50 transition-colors cursor-pointer">
              <div className="text-xs font-medium text-slate-200">{option}</div>
            </div>
          ))}
        </div>
      )
    }
  ];

  const checklistItems = [
    { label: 'Create account', completed: false, icon: Users },
    { label: 'Connect calendar', completed: false, icon: Calendar },
    { label: 'Publish first intake form', completed: false, icon: FileEdit },
    { label: 'Generate AI intake summary', completed: true, icon: Sparkles },
    { label: 'Send first client communication', completed: false, icon: Send }
  ];

  return (
    <div className="min-h-screen bg-slate-950">
      <div className="pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-100 mb-6">
              Your first 10 minutes with LegalBreeze
            </h1>
            <p className="text-lg md:text-xl text-slate-400 max-w-3xl mx-auto">
              The trial is designed to deliver real output immediately. Walk through a guided experience that shows you exactly how LegalBreeze transforms your legal workflows.
            </p>
          </div>
        </div>
      </div>

      <div className="section-padding pb-20">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
            <div className="lg:col-span-2">
              <div className="space-y-12">
                {steps.map((step, index) => {
                  const Icon = step.icon;
                  const isLast = index === steps.length - 1;

                  return (
                    <div key={index} className="relative">
                      <div className="flex gap-6">
                        <div className="relative flex flex-col items-center">
                          <div className="w-12 h-12 rounded-full bg-slate-900/50 border border-slate-800 flex items-center justify-center">
                            <Icon className="w-6 h-6 text-brand-500" />
                          </div>
                          {!isLast && (
                            <div className="absolute top-12 bottom-0 w-px bg-slate-800 left-1/2 -translate-x-1/2" style={{ height: 'calc(100% + 3rem)' }}></div>
                          )}
                        </div>

                        <div className="min-w-0 flex-1 pb-8">
                          <div className="mb-2">
                            <div className="text-sm font-medium text-brand-500 mb-1">Step {index + 1}</div>
                            <h3 className="text-2xl font-bold text-slate-100 mb-2">{step.title}</h3>
                            <p className="text-slate-400">{step.description}</p>
                          </div>
                          {step.preview}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-16 p-6 bg-slate-900/30 border border-slate-800 rounded-xl">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-brand-500/10 flex items-center justify-center flex-shrink-0">
                    <Shield className="w-5 h-5 text-brand-500" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-100 mb-3">Safe use by design</h3>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">Sample data mode available</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">No client data stored until you confirm</span>
                      </li>
                      <li className="flex items-start gap-3">
                        <CheckCircle2 className="w-5 h-5 text-accent-500 flex-shrink-0 mt-0.5" />
                        <span className="text-slate-300">All AI outputs marked as drafts requiring attorney review</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="lg:sticky lg:top-24">
                <div className="p-6 bg-slate-900/30 border border-slate-800 rounded-xl">
                  <h3 className="text-lg font-bold text-slate-100 mb-4">Onboarding Checklist</h3>
                  <div className="space-y-3">
                    {checklistItems.map((item, index) => {
                      const Icon = item.icon;
                      const CheckIcon = item.completed ? CheckCircle2 : Circle;

                      return (
                        <div key={index} className="flex items-start gap-3">
                          <CheckIcon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${item.completed ? 'text-accent-500' : 'text-slate-600'}`} />
                          <div className="flex-1">
                            <div className={`text-sm ${item.completed ? 'text-slate-300 line-through' : 'text-slate-400'}`}>
                              {item.label}
                            </div>
                          </div>
                          <Icon className="w-4 h-4 text-slate-600 flex-shrink-0" />
                        </div>
                      );
                    })}
                  </div>

                  <div className="mt-6 pt-6 border-t border-slate-800">
                    <div className="text-xs text-slate-500 mb-2">Progress</div>
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-slate-800 rounded-full overflow-hidden">
                        <div className="h-full bg-accent-500" style={{ width: '20%' }}></div>
                      </div>
                      <div className="text-sm font-medium text-slate-400">1/5</div>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <a
                    href="/signup"
                    className="block w-full py-3 px-6 bg-brand-500 hover:bg-brand-600 text-white font-semibold rounded-lg text-center transition-colors"
                  >
                    Start Your Free Trial
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" id="sample-matters">
        <div className="container-max">
          <div className="max-w-2xl mb-12">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 mb-4">
              <Zap className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-xs font-semibold text-brand-400">Quick Start</span>
            </div>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Start with sample data
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Explore LegalBreeze capabilities immediately using pre-loaded sample matters.
              No uploads required — see AI outputs in under 3 minutes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            {sampleMatters.map((matter) => (
              <div key={matter.name} className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50 hover:border-brand-500/30 transition-all group">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-medium text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full">
                    {matter.type}
                  </span>
                  <span className="text-xs text-slate-500">{matter.estimatedTime}</span>
                </div>
                <h3 className="text-base font-semibold text-slate-100 mb-2">{matter.name}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{matter.description}</p>
                {matter.documents.length > 0 && (
                  <div className="flex items-center gap-2 text-xs text-slate-500 mb-4">
                    <FileText className="w-3.5 h-3.5" />
                    <span>{matter.documents.join(', ')}</span>
                  </div>
                )}
                <button className="w-full btn-outline text-sm py-2 gap-2 justify-center group-hover:border-brand-500/50">
                  <Play className="w-4 h-4" />
                  Load Sample
                </button>
              </div>
            ))}
          </div>

          <div className="max-w-2xl mb-12">
            <h2 className="text-heading-sm font-bold text-white mb-4">
              Or jump straight in
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Try our interactive demos with your own documents or questions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {quickActions.map((action) => (
              <Link
                key={action.title}
                to={action.href}
                className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50 hover:border-brand-500/30 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mb-4 group-hover:bg-brand-500/20 transition-colors">
                  <action.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-slate-100 mb-2">{action.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{action.description}</p>
                <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 group-hover:text-brand-300">
                  {action.cta}
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 mb-4">
              <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" />
              <span className="text-xs font-semibold text-accent-400">First-Run Success</span>
            </div>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Your first AI output in under 15 minutes
            </h2>
            <p className="text-slate-400 leading-relaxed mb-8">
              Most users complete their first meaningful AI task within 15 minutes of signup.
              Our guided onboarding ensures you see real value before your trial period is over.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/signup" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Start Free Trial
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to={demoBookingHref} className="btn-outline text-sm px-8 py-3.5">
                Book a Guided Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </div>
  );
}
