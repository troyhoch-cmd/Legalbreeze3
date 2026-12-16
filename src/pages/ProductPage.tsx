import { demoBookingHref } from '../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Search, PenTool, FolderSearch, FileSearch, UserPlus,
  ArrowRight, CheckCircle2, Clock, Sparkles, Shield, AlertTriangle,
  ChevronRight, Scale, Users, Briefcase, Brain, Zap, Link2, Eye,
  ExternalLink, Calendar, CreditCard, Folder, Play
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

type WorkflowId = 'contract' | 'research' | 'drafting' | 'knowledge' | 'matter' | 'intake';

interface Workflow {
  id: WorkflowId;
  icon: typeof FileText;
  title: string;
  tagline: string;
  description: string;
  forRoles: ('Attorneys' | 'Paralegals' | 'Staff' | 'Law Clerks' | 'Admins')[];
  steps: { title: string; description: string }[];
  outcomes: string[];
  sampleOutput?: string;
  proofType: 'before-after' | 'output' | 'screenshot';
  proofLabel: string;
  demoAvailable: boolean;
}

const workflows: Workflow[] = [
  {
    id: 'contract',
    icon: FileText,
    title: 'Contract Review',
    tagline: 'Clause-by-clause analysis with risk scoring',
    description: 'Review contract wording against supplied instructions and produce proposed changes for attorney review.',
    forRoles: ['Attorneys', 'Paralegals'],
    steps: [
      { title: 'Upload Contract', description: 'Drop vendor agreements, leases, NDAs, or employment contracts' },
      { title: 'AI Analyzes Clauses', description: 'Review clauses against the supplied instructions' },
      { title: 'Review Flagged Issues', description: 'See explanations and suggested revisions for each risk' },
      { title: 'Export Redlines', description: 'Download tracked Word changes and a separate owner memo' }
    ],
    outcomes: [
      'Locate proposed edits alongside the original wording',
      'Review targeted edits and their rationale',
      'Apply the review instructions you provide',
      'Accept or reject proposed changes in Word'
    ],
    sampleOutput: 'High Risk: Limitation of liability clause is one-sided, capping only vendor liability. Suggested revision: Add mutual cap with carve-outs for gross negligence.',
    proofType: 'before-after',
    proofLabel: 'See Before/After Redline',
    demoAvailable: true,
  },
  {
    id: 'research',
    icon: Search,
    title: 'Legal Research',
    tagline: 'Source-linked answers from case law and statutes',
    description: 'Ask a legal question and review a memo grounded in excerpts from the connected authority index.',
    forRoles: ['Attorneys', 'Paralegals', 'Law Clerks'],
    steps: [
      { title: 'Ask Your Question', description: 'Natural language queries across jurisdictions' },
      { title: 'AI Searches Sources', description: 'Case law, statutes, regulations, and secondary sources' },
      { title: 'Review Cited Answer', description: 'Review citations alongside the supplied authority excerpts' },
      { title: 'Verify & Apply', description: 'Confirm citations and integrate into your work product' }
    ],
    outcomes: [
      'Review an answer and its source excerpts together',
      'Trace each section to the cited sources',
      'Coverage follows the connected authority index',
      'Identify unresolved research questions'
    ],
    sampleOutput: 'California generally prohibits non-compete agreements under B&P Code 16600. Key exception: sale of business goodwill (16601). See Edwards v. Arthur Andersen LLP, 44 Cal. 4th 937 (2008).',
    proofType: 'output',
    proofLabel: 'See Sample Research Output',
    demoAvailable: true,
  },
  {
    id: 'drafting',
    icon: PenTool,
    title: 'Document Drafting',
    tagline: 'AI-assisted drafting from templates and precedent',
    description: 'Generate first drafts of motions, letters, agreements, and briefs using your firm templates and prior work product.',
    forRoles: ['Attorneys', 'Paralegals'],
    steps: [
      { title: 'Select Document Type', description: 'Motions, letters, agreements, memos, or custom' },
      { title: 'Provide Context', description: 'Matter details, client info, key arguments' },
      { title: 'AI Generates Draft', description: 'First draft based on your templates and precedent' },
      { title: 'Review & Refine', description: 'Edit, enhance, and finalize for client delivery' }
    ],
    outcomes: [
      'Prepare a first draft from the supplied facts',
      'Consistent with firm style and standards',
      'Use a supplied template when available',
      'Reduces repetitive drafting work'
    ],
    proofType: 'screenshot',
    proofLabel: 'View Drafting Interface',
    demoAvailable: false,
  },
  {
    id: 'knowledge',
    icon: FolderSearch,
    title: 'Firm Knowledge Search',
    tagline: 'Search the connected firm index',
    description: 'Query authorized firm material using natural language and review supporting excerpts.',
    forRoles: ['Attorneys', 'Paralegals', 'Staff'],
    steps: [
      { title: 'Upload Documents', description: 'Add contracts, briefs, memos to your knowledge base' },
      { title: 'Ask Questions', description: 'Natural language queries across your repository' },
      { title: 'Get Relevant Results', description: 'AI surfaces most relevant documents and excerpts' },
      { title: 'Reuse & Reference', description: 'Copy language, cite precedent, build on past work' }
    ],
    outcomes: [
      'Find relevant work product in the connected index',
      'Limit results to the user’s authorized material',
      'Reduce duplicated work',
      'Preserve knowledge when staff changes'
    ],
    proofType: 'screenshot',
    proofLabel: 'View Knowledge Search',
    demoAvailable: false,
  },
  {
    id: 'matter',
    icon: FileSearch,
    title: 'Matter Summaries',
    tagline: 'Extract key facts from case files automatically',
    description: 'Upload case documents and receive AI-generated summaries of key facts, timelines, parties, and issues.',
    forRoles: ['Attorneys', 'Paralegals'],
    steps: [
      { title: 'Upload Case Documents', description: 'Pleadings, discovery, correspondence, exhibits' },
      { title: 'AI Extracts Key Info', description: 'Parties, dates, claims, defenses, key facts' },
      { title: 'Review Summary', description: 'Verify AI-extracted information for accuracy' },
      { title: 'Use for Preparation', description: 'Deposition prep, motion drafting, client updates' }
    ],
    outcomes: [
      'Rapid case familiarization',
      'Consistent fact extraction',
      'Faster deposition and trial prep',
      'Better client communication'
    ],
    proofType: 'output',
    proofLabel: 'See Sample Summary',
    demoAvailable: false,
  },
  {
    id: 'intake',
    icon: UserPlus,
    title: 'Client Intake',
    tagline: 'Streamline new client onboarding',
    description: 'Turn submitted intake facts into a draft review note or engagement letter.',
    forRoles: ['Staff', 'Paralegals', 'Attorneys'],
    steps: [
      { title: 'Client Fills Intake Form', description: 'Intake facts come from the host application' },
      { title: 'AI Organizes Information', description: 'Identify parties and missing information for staff review' },
      { title: 'Generate Engagement Letter', description: 'Pre-filled based on intake and firm templates' },
      { title: 'Open Matter', description: 'Use the host application after attorney approval' }
    ],
    outcomes: [
      'Faster client onboarding',
      'Consistent intake process',
      'Reduced data entry errors',
      'Flag the intake for a human conflict review'
    ],
    proofType: 'screenshot',
    proofLabel: 'View Intake Flow',
    demoAvailable: false,
  }
];

const capabilities = [
  {
    icon: Brain,
    title: 'AI-Powered Analysis',
    description: 'Advanced language models trained on legal content, configured to understand legal terminology, document structures, and professional standards.',
    color: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: Shield,
    title: 'Attorney-in-the-Loop',
    description: 'Every AI output requires attorney review. LegalBreeze assists and accelerates -- it never replaces professional judgment.',
    color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Zap,
    title: 'Reviewable Drafts',
    description: 'Review each output before using it. Larger contracts can require several model requests.',
    color: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: FolderSearch,
    title: 'Grounded in Your Data',
    description: 'AI responses are grounded in your uploaded documents, firm knowledge base, and configured playbooks.',
    color: 'bg-sky-500/10 text-sky-400 border-sky-500/20',
    iconColor: 'text-sky-400',
  }
];

const trustPoints = [
  { icon: Link2, label: 'Source-linked citations', desc: 'Review the supplied sources behind cited sections' },
  { icon: Eye, label: 'Attorney review required', desc: 'AI outputs are drafts, not decisions' },
  { icon: Shield, label: 'Client-authorized data only', desc: 'Access is scoped by the host application' },
  { icon: Clock, label: 'Audit integration', desc: 'Connect the host audit store for deployment' },
];

const workflowIntegrations = [
  {
    workflow: 'Contract Review',
    integrations: [
      { name: 'Clio', icon: FileText, desc: 'Confirm access to the source matter and file' },
      { name: 'Google Drive', icon: Folder, desc: 'Read file metadata through a configured connection' },
    ],
  },
  {
    workflow: 'Legal Research',
    integrations: [
      { name: 'Email', icon: FileText, desc: 'Confirm the workspace’s email integration' },
      { name: 'Matter Management', icon: FileText, desc: 'Connect the host matter store' },
    ],
  },
  {
    workflow: 'Client Intake',
    integrations: [
      { name: 'Web Embed', icon: FileText, desc: 'Connect a host intake form' },
      { name: 'Stripe', icon: CreditCard, desc: 'Read invoice status through a configured connection' },
      { name: 'Calendar', icon: Calendar, desc: 'Read calendar events through an approved connection' },
    ],
  },
];

const getRoleColor = (role: string) => {
  switch (role) {
    case 'Attorneys':
      return 'bg-brand-500/10 text-brand-400 border-brand-500/20';
    case 'Paralegals':
      return 'bg-accent-500/10 text-accent-400 border-accent-500/20';
    case 'Staff':
      return 'bg-sky-500/10 text-sky-400 border-sky-500/20';
    case 'Law Clerks':
      return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
    case 'Admins':
      return 'bg-slate-500/10 text-slate-400 border-slate-500/20';
    default:
      return 'bg-slate-800 text-slate-300';
  }
};

export default function ProductPage() {
  const [activeWorkflow, setActiveWorkflow] = useState<WorkflowId>('contract');
  const currentWorkflow = workflows.find(w => w.id === activeWorkflow)!;

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-brand-500/[0.03] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Product
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              AI workflows for real legal work.
            </h1>
            <p className="text-lg text-slate-200 leading-relaxed mb-8">
              Explore six workflows for attorneys, paralegals, and staff. The interactive demos use
              sample data. Live workflows depend on the sources and connections your workspace enables.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/demo/contract" className="btn-primary text-sm px-8 py-3.5 gap-2">
                <Play className="w-4 h-4" />
                Try Interactive Demo
              </Link>
              <Link to="/pricing" className="btn-outline text-sm px-8 py-3.5">
                View Pricing
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
            {capabilities.map((cap) => (
              <div key={cap.title} className={`p-6 rounded-xl border ${cap.color}`}>
                <div className="flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 rounded-xl bg-slate-950/50 flex items-center justify-center`}>
                    <cap.icon className={`w-5 h-5 ${cap.iconColor}`} strokeWidth={1.5} />
                  </div>
                  <h3 className="text-base font-bold text-slate-50">{cap.title}</h3>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">{cap.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="workflow-grid-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Workflow Grid
            </p>
            <h2 id="workflow-grid-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Choose your starting point
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Pick a workflow that matches your immediate need. Each card shows who it is for and what you will get.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {workflows.map((workflow) => (
              <div
                key={workflow.id}
                className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-brand-500/40 hover:bg-slate-900/50 transition-all duration-300"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center">
                    <workflow.icon className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                  </div>
                  {workflow.demoAvailable && (
                    <span className="text-[0.65rem] font-bold text-accent-400 bg-accent-500/10 border border-accent-500/20 px-2 py-1 rounded-full uppercase tracking-wider">
                      Demo Available
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-bold text-white mb-1">{workflow.title}</h3>
                <p className="text-sm text-brand-400 mb-3">{workflow.tagline}</p>

                <div className="flex flex-wrap gap-1.5 mb-4">
                  {workflow.forRoles.map((role) => (
                    <span key={role} className={`px-2 py-0.5 rounded text-[0.65rem] font-semibold border ${getRoleColor(role)}`}>
                      {role}
                    </span>
                  ))}
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-5 line-clamp-2">
                  {workflow.description}
                </p>

                <div className="flex flex-col gap-2">
                  <Link
                    to={workflow.demoAvailable ? (workflow.id === 'contract' ? '/demo/contract' : '/demo/research') : '/contact'}
                    className="btn-primary text-xs py-2.5 gap-2 justify-center"
                  >
                    {workflow.demoAvailable ? (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Try Demo
                      </>
                    ) : (
                      <>
                        Request Access
                        <ArrowRight className="w-3.5 h-3.5" />
                      </>
                    )}
                  </Link>
                  <button
                    onClick={() => {
                      setActiveWorkflow(workflow.id);
                      document.getElementById('workflows-detail')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="text-xs font-medium text-slate-400 hover:text-brand-400 py-2 flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    {workflow.proofLabel}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap justify-center gap-4">
            <Link to="/demo/contract" className="btn-primary text-sm px-6 py-3 gap-2">
              <Play className="w-4 h-4" />
              Try Interactive Demo
            </Link>
            <Link to="/pricing" className="btn-outline text-sm px-6 py-3">
              Compare Plans
            </Link>
            <Link to={demoBookingHref} className="btn-outline text-sm px-6 py-3">
              Book 15-min Demo
            </Link>
          </div>
        </div>
      </section>

      <section id="workflows-detail" className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="workflows-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Workflow Details
            </p>
            <h2 id="workflows-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              See exactly how each workflow works.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Select a workflow to view the step-by-step process, expected outcomes, and sample output.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {workflows.map((workflow) => (
              <button
                key={workflow.id}
                onClick={() => setActiveWorkflow(workflow.id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                  activeWorkflow === workflow.id
                    ? 'bg-brand-500 text-white'
                    : 'bg-slate-900/50 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
                }`}
              >
                <workflow.icon className="w-4 h-4" strokeWidth={1.5} />
                {workflow.title}
              </button>
            ))}
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-8">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                  <currentWorkflow.icon className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">{currentWorkflow.title}</h3>
                  <p className="text-sm text-brand-400">{currentWorkflow.tagline}</p>
                </div>
              </div>

              <p className="text-base text-slate-200 leading-relaxed mb-6">
                {currentWorkflow.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-6">
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider mr-2">Best for:</span>
                {currentWorkflow.forRoles.map((role) => (
                  <span key={role} className={`px-3 py-1 rounded-full text-xs font-semibold border ${getRoleColor(role)}`}>
                    {role}
                  </span>
                ))}
              </div>

              <div className="space-y-4 mb-8">
                {currentWorkflow.steps.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="w-8 h-8 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                      <span className="text-sm font-bold text-brand-500">{idx + 1}</span>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-100">{step.title}</p>
                      <p className="text-sm text-slate-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              <Link to={currentWorkflow.demoAvailable ? (currentWorkflow.id === 'contract' ? '/demo/contract' : '/demo/research') : '/contact'} className="btn-primary text-sm px-6 py-2.5 gap-2">
                {currentWorkflow.demoAvailable ? (
                  <>
                    <Play className="w-4 h-4" />
                    Try Demo
                  </>
                ) : (
                  <>
                    Request Access
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </Link>
            </div>

            <div className="space-y-6">
              <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-accent-500" strokeWidth={1.5} />
                  <h4 className="text-base font-bold text-slate-100">Expected Outcomes</h4>
                </div>
                <div className="space-y-3">
                  {currentWorkflow.outcomes.map((outcome, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <ChevronRight className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-slate-200">{outcome}</p>
                    </div>
                  ))}
                </div>
              </div>

              {currentWorkflow.sampleOutput && (
                <div className="rounded-2xl border border-brand-500/30 bg-brand-500/5 p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Sparkles className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                    <h4 className="text-base font-bold text-slate-100">Sample Output</h4>
                    <span className="ml-auto text-[0.65rem] font-semibold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full uppercase">
                      Real Example
                    </span>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                    <p className="text-sm text-slate-200 leading-relaxed font-mono">
                      {currentWorkflow.sampleOutput}
                    </p>
                  </div>
                  <p className="text-xs text-slate-500 mt-3">
                    This is an actual AI output. Every claim includes source references.
                  </p>
                </div>
              )}

              <div className="rounded-2xl border border-slate-800 bg-slate-950/50 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Shield className="w-5 h-5 text-slate-400" strokeWidth={1.5} />
                  <h4 className="text-base font-bold text-slate-100">Always Attorney-Reviewed</h4>
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  AI outputs require attorney verification before use. LegalBreeze accelerates
                  work -- it never replaces professional judgment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="trust-micro-heading">
        <div className="container-max mx-auto">
          <div className="max-w-4xl mx-auto">
            <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
              <div className="flex items-center gap-3 mb-6">
                <Shield className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                <h2 id="trust-micro-heading" className="text-lg font-bold text-white">
                  Built for Legal-Grade Trust
                </h2>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {trustPoints.map((point) => (
                  <div key={point.label} className="flex items-start gap-3">
                    <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                      <point.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-100">{point.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{point.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 pt-6 border-t border-slate-800 flex flex-wrap items-center gap-4">
                <Link to="/security" className="text-sm font-medium text-brand-400 hover:text-brand-300 flex items-center gap-1.5">
                  View Security Details
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link to="/trust-center" className="text-sm font-medium text-slate-400 hover:text-slate-300 flex items-center gap-1.5">
                  Trust Center
                  <ExternalLink className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="integrations-workflow-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Integrations by Workflow
            </p>
            <h2 id="integrations-workflow-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              See how it fits into your existing stack
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Each workflow connects to the tools you already use. No rip and replace.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            {workflowIntegrations.map((item) => (
              <div key={item.workflow} className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
                <h3 className="text-base font-bold text-slate-100 mb-4">{item.workflow}</h3>
                <div className="space-y-3">
                  {item.integrations.map((int) => (
                    <div key={int.name} className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                        <int.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-slate-200">{int.name}</p>
                        <p className="text-xs text-slate-500">{int.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/integrations" className="btn-outline text-sm px-6 py-3 gap-2">
              View All Integrations
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid md:grid-cols-3 gap-6 max-w-4xl">
            <Link to="/solutions/solo-attorneys" className="group p-6 rounded-xl border border-slate-800 bg-slate-900/30 hover:border-brand-500/30 transition-all">
              <Briefcase className="w-6 h-6 text-brand-500 mb-4" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-slate-100 mb-2">Solo Practitioners</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Compete with larger firms without the overhead.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 group-hover:text-brand-300">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link to="/solutions/small-firms" className="group p-6 rounded-xl border border-slate-800 bg-slate-900/30 hover:border-brand-500/30 transition-all">
              <Users className="w-6 h-6 text-brand-500 mb-4" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-slate-100 mb-2">Small Firms</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Standardize quality across your team.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 group-hover:text-brand-300">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </Link>

            <Link to="/solutions/paralegals" className="group p-6 rounded-xl border border-slate-800 bg-slate-900/30 hover:border-brand-500/30 transition-all">
              <Scale className="w-6 h-6 text-brand-500 mb-4" strokeWidth={1.5} />
              <h3 className="text-base font-semibold text-slate-100 mb-2">Paralegals & Staff</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                Accelerate document prep and research support.
              </p>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 group-hover:text-brand-300">
                Learn More <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-heading-sm font-bold text-white mb-4">
              Ready to see it in action?
            </h2>
            <p className="text-slate-300 mb-8">
              Try the interactive demo or book a walkthrough with our team.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/demo/contract" className="btn-primary text-sm px-8 py-3.5 gap-2">
                <Play className="w-4 h-4" />
                Try Interactive Demo
              </Link>
              <Link to={demoBookingHref} className="btn-outline text-sm px-8 py-3.5">
                Book 15-min Demo
              </Link>
              <Link to="/pricing" className="btn-outline text-sm px-8 py-3.5">
                Start Founding-Firm Pilot
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
