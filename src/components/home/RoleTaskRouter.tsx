import { useState, useCallback } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import {
  Scale, Users, Building2, FileText, Search, PenTool, FileSearch,
  UserPlus, ArrowRight, Clock, CheckCircle2, Shield, FileOutput,
  Eye, Download, ChevronDown
} from 'lucide-react';
import { trackTaskCardClick, trackQuickTaskClick, trackRoleSelect } from '../../lib/analytics';

interface TaskStep {
  input: string;
  output: string;
  reviewStep: string;
  exportPath: string;
}

interface Task {
  id: string;
  name: string;
  time: string;
  href: string;
  module: string;
  steps: TaskStep;
}

interface Role {
  id: string;
  icon: typeof Scale;
  title: string;
  desc: string;
  href: string;
  tasks: Task[];
  color: string;
  iconBg: string;
  iconColor: string;
  focusBorder: string;
}

const roles: Role[] = [
  {
    id: 'attorneys',
    icon: Scale,
    title: 'Attorneys',
    desc: 'Review contracts, draft documents, research precedent',
    href: '/solutions/solo-attorneys',
    tasks: [
      {
        id: 'redline-risk',
        name: 'Redline & Risk Summary',
        time: '~3 min per contract',
        href: '/demo/contract',
        module: 'contract-review',
        steps: {
          input: 'Upload contract (PDF, Word, or paste text)',
          output: 'Risk summary, clause analysis, redline suggestions',
          reviewStep: 'Review flagged clauses with attorney approval',
          exportPath: 'Export as Word with tracked changes',
        },
      },
      {
        id: 'legal-research',
        name: 'Legal Research with Citations',
        time: '~2 min per query',
        href: '/demo/research',
        module: 'research',
        steps: {
          input: 'Enter legal question or issue',
          output: 'Source-linked answer with case citations',
          reviewStep: 'Verify citations against primary sources',
          exportPath: 'Export as research memo or checklist',
        },
      },
      {
        id: 'motion-drafting',
        name: 'Motion & Letter Drafting',
        time: '~5 min first draft',
        href: '/features',
        module: 'drafting',
        steps: {
          input: 'Select template and provide case context',
          output: 'Complete first draft with citations',
          reviewStep: 'Attorney review and editing',
          exportPath: 'Export to Word or document management',
        },
      },
    ],
    color: 'border-brand-500/30 hover:border-brand-500/50',
    iconBg: 'bg-brand-500/10',
    iconColor: 'text-brand-500',
    focusBorder: 'focus-within:border-brand-500/50',
  },
  {
    id: 'paralegals',
    icon: Users,
    title: 'Paralegals & Staff',
    desc: 'Prepare documents, organize files, support attorneys',
    href: '/solutions/paralegals',
    tasks: [
      {
        id: 'doc-prep',
        name: 'Document Prep & Summaries',
        time: 'Attorney review required',
        href: '/features',
        module: 'documents',
        steps: {
          input: 'Upload documents for processing',
          output: 'Structured summaries and key facts',
          reviewStep: 'Flag for attorney approval before client use',
          exportPath: 'Export to matter folder or email',
        },
      },
      {
        id: 'client-intake',
        name: 'Client Intake Processing',
        time: 'Streamlined workflows',
        href: '/features',
        module: 'intake',
        steps: {
          input: 'Client form data or call notes',
          output: 'Structured intake summary with conflicts check',
          reviewStep: 'Attorney review of conflict results',
          exportPath: 'Create new matter in case management',
        },
      },
      {
        id: 'discovery-org',
        name: 'Discovery Organization',
        time: 'AI-assisted sorting',
        href: '/features',
        module: 'documents',
        steps: {
          input: 'Batch upload discovery documents',
          output: 'Categorized index with relevance scores',
          reviewStep: 'Review flagged documents with team',
          exportPath: 'Export privilege log or production set',
        },
      },
    ],
    color: 'border-accent-500/30 hover:border-accent-500/50',
    iconBg: 'bg-accent-500/10',
    iconColor: 'text-accent-500',
    focusBorder: 'focus-within:border-accent-500/50',
  },
  {
    id: 'admins',
    icon: Building2,
    title: 'Firm Admins',
    desc: 'Manage users, permissions, integrations, and compliance',
    href: '/security',
    tasks: [
      {
        id: 'rbac',
        name: 'Role-Based Access Control',
        time: 'Configure in minutes',
        href: '/security',
        module: 'admin',
        steps: {
          input: 'Define roles and permission levels',
          output: 'Configured access matrix by role',
          reviewStep: 'Review with compliance officer',
          exportPath: 'Export access audit report',
        },
      },
      {
        id: 'analytics-audit',
        name: 'Usage Analytics & Audit Logs',
        time: 'Real-time visibility',
        href: '/features',
        module: 'analytics',
        steps: {
          input: 'Select date range and user filters',
          output: 'Usage dashboard with activity breakdown',
          reviewStep: 'Review anomalies or compliance flags',
          exportPath: 'Export compliance report (PDF/CSV)',
        },
      },
      {
        id: 'integrations',
        name: 'Integration Management',
        time: 'Clio, Google Drive, more',
        href: '/integrations',
        module: 'integrations',
        steps: {
          input: 'Select integration and authenticate',
          output: 'Connected workflow with sync status',
          reviewStep: 'Verify data mapping and permissions',
          exportPath: 'Integration health dashboard',
        },
      },
    ],
    color: 'border-sky-500/30 hover:border-sky-500/50',
    iconBg: 'bg-sky-500/10',
    iconColor: 'text-sky-500',
    focusBorder: 'focus-within:border-sky-500/50',
  },
];

interface QuickTask {
  id: string;
  icon: typeof FileText;
  title: string;
  output: string;
  sample: string;
  href: string;
  module: string;
  timeToValue: string;
  reviewStep: string;
}

const quickTasks: QuickTask[] = [
  {
    id: 'contract-review',
    icon: FileText,
    title: 'Contract Review',
    output: 'Risk summary, clause analysis, redline suggestions',
    sample: 'See NDA example output',
    href: '/demo/contract',
    module: 'contract-review',
    timeToValue: '~3 minutes',
    reviewStep: 'Attorney approval required',
  },
  {
    id: 'legal-research',
    icon: Search,
    title: 'Legal Research',
    output: 'Source-linked answers from case law & statutes',
    sample: 'Try sample research query',
    href: '/demo/research',
    module: 'research',
    timeToValue: '~2 minutes',
    reviewStep: 'Verify citations',
  },
  {
    id: 'doc-drafting',
    icon: PenTool,
    title: 'Document Drafting',
    output: 'First drafts of motions, letters, agreements',
    sample: 'View draft templates',
    href: '/features',
    module: 'drafting',
    timeToValue: '~5 minutes',
    reviewStep: 'Attorney review',
  },
  {
    id: 'matter-summaries',
    icon: FileSearch,
    title: 'Matter Summaries',
    output: 'Key facts, timeline, party relationships',
    sample: 'See sample summary',
    href: '/features',
    module: 'documents',
    timeToValue: '~4 minutes',
    reviewStep: 'Team review',
  },
  {
    id: 'client-intake',
    icon: UserPlus,
    title: 'Client Intake',
    output: 'Structured data from intake forms & calls',
    sample: 'View intake workflow',
    href: '/features',
    module: 'intake',
    timeToValue: '~2 minutes',
    reviewStep: 'Conflict check',
  },
  {
    id: 'compliance-check',
    icon: Shield,
    title: 'Compliance Check',
    output: 'Policy adherence, deadline tracking',
    sample: 'See compliance dashboard',
    href: '/features',
    module: 'compliance',
    timeToValue: 'Real-time',
    reviewStep: 'Admin approval',
  },
];

function buildTaskUrl(baseHref: string, task: { module: string; name?: string; title?: string }, role?: string): string {
  const params = new URLSearchParams();
  params.set('module', task.module);
  if (task.name || task.title) params.set('task', task.name || task.title || '');
  if (role) params.set('role', role);
  return `${baseHref}?${params.toString()}`;
}

interface TaskCardProps {
  task: Task;
  role: Role;
  isExpanded: boolean;
  onToggle: () => void;
  onNavigate: () => void;
}

function TaskCard({ task, role, isExpanded, onToggle, onNavigate }: TaskCardProps) {
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      onNavigate();
    } else if (e.key === ' ' || (e.key === 'Enter' && e.shiftKey)) {
      e.preventDefault();
      onToggle();
    }
  };

  return (
    <div
      className={`w-full text-left p-3 rounded-lg bg-slate-900/50 transition-colors border ${
        isExpanded ? 'border-slate-700 bg-slate-800/50' : 'border-transparent hover:border-slate-700 hover:bg-slate-800/50'
      } focus-within:ring-2 focus-within:ring-brand-500/50 focus-within:border-slate-700`}
    >
      <button
        onClick={onToggle}
        onKeyDown={handleKeyDown}
        className="w-full text-left focus:outline-none"
        aria-expanded={isExpanded}
        aria-label={`${task.name}. ${isExpanded ? 'Press Enter to navigate, Space to collapse' : 'Press Space to expand details, Enter to navigate'}`}
      >
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <CheckCircle2 className={`w-3.5 h-3.5 shrink-0 transition-colors ${isExpanded ? 'text-accent-500' : 'text-slate-600'}`} strokeWidth={2} />
            <span className="text-sm font-medium text-slate-200 truncate">{task.name}</span>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-500 flex items-center gap-1 hidden sm:flex">
              <Clock className="w-3 h-3" aria-hidden="true" />
              {task.time}
            </span>
            <ChevronDown
              className={`w-4 h-4 text-slate-500 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </div>
        </div>
      </button>

      <div
        className={`overflow-hidden transition-all duration-200 ${
          isExpanded ? 'max-h-48 opacity-100 mt-3' : 'max-h-0 opacity-0'
        }`}
        aria-hidden={!isExpanded}
      >
        <div className="space-y-2 pl-5.5 pb-2">
          <p className="text-xs text-slate-500 sm:hidden flex items-center gap-1">
            <Clock className="w-3 h-3" aria-hidden="true" />
            {task.time}
          </p>
          <div className="flex items-start gap-1.5 text-xs text-slate-400">
            <FileOutput className="w-3 h-3 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span><strong className="text-slate-300">Output:</strong> {task.steps.output}</span>
          </div>
          <div className="flex items-start gap-1.5 text-xs text-slate-400">
            <Eye className="w-3 h-3 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span><strong className="text-slate-300">Review:</strong> {task.steps.reviewStep}</span>
          </div>
          <div className="flex items-start gap-1.5 text-xs text-slate-400">
            <Download className="w-3 h-3 mt-0.5 shrink-0 text-slate-500" aria-hidden="true" />
            <span><strong className="text-slate-300">Export:</strong> {task.steps.exportPath}</span>
          </div>
        </div>
        <button
          onClick={onNavigate}
          className="mt-2 w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-brand-500/10 text-sm font-medium text-brand-400 hover:bg-brand-500/20 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50"
        >
          Start this workflow
          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default function RoleTaskRouter() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [expandedTasks, setExpandedTasks] = useState<Set<string>>(new Set());

  const initialRole = searchParams.get('role');
  const initialTask = searchParams.get('task');

  const toggleTaskExpanded = useCallback((taskId: string) => {
    setExpandedTasks(prev => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  }, []);

  const handleTaskNavigate = useCallback((task: Task, role: Role) => {
    trackTaskCardClick(task.name, role.title, task.module, task.steps.output);
    const url = buildTaskUrl(task.href, task, role.id);
    navigate(url);
  }, [navigate]);

  const handleQuickTaskClick = useCallback((task: QuickTask) => {
    trackQuickTaskClick(task.title, task.output);
    const url = buildTaskUrl(task.href, task);
    navigate(url);
  }, [navigate]);

  const handleRoleClick = useCallback((role: Role) => {
    trackRoleSelect(role.title, 'role_card');
  }, []);

  return (
    <section className="py-12 sm:py-16 bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="workflow-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-8 sm:mb-10">
          <h2 id="workflow-heading" className="text-lg sm:text-xl font-bold text-white mb-2">
            Find your workflow
          </h2>
          <p className="text-sm text-slate-400">
            Select your role to see relevant tasks, or jump directly to a specific workflow.
            <span className="hidden sm:inline"> Tap or press Space to expand task details.</span>
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 mb-10 sm:mb-12">
          {roles.map((role) => (
            <div
              key={role.id}
              className={`p-4 sm:p-5 rounded-2xl border bg-slate-950/50 transition-all duration-200 ${role.color} ${role.focusBorder}`}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${role.iconBg}`}>
                  <role.icon className={`w-5 h-5 ${role.iconColor}`} strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-slate-100">{role.title}</h3>
                  <p className="text-xs text-slate-400 truncate">{role.desc}</p>
                </div>
              </div>

              <div className="space-y-2 mb-4" role="list" aria-label={`${role.title} tasks`}>
                {role.tasks.map((task) => (
                  <TaskCard
                    key={task.id}
                    task={task}
                    role={role}
                    isExpanded={expandedTasks.has(task.id)}
                    onToggle={() => toggleTaskExpanded(task.id)}
                    onNavigate={() => handleTaskNavigate(task, role)}
                  />
                ))}
              </div>

              <Link
                to={role.href}
                onClick={() => handleRoleClick(role)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 hover:text-brand-300 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 rounded"
              >
                View all {role.title.toLowerCase()} features
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>

        <div>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-4">
            Quick task access
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {quickTasks.map((task) => (
              <button
                key={task.id}
                onClick={() => handleQuickTaskClick(task)}
                className="group flex flex-col p-4 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-slate-700 hover:bg-slate-900/50 transition-all duration-200 text-left focus:outline-none focus:ring-2 focus:ring-brand-500/50 min-h-[140px] sm:min-h-0"
                aria-label={`${task.title}: ${task.output}. Time to value: ${task.timeToValue}. Governance: ${task.reviewStep}`}
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 group-focus:bg-brand-500/10 transition-colors">
                    <task.icon className="w-4 h-4 text-slate-400 group-hover:text-brand-500 group-focus:text-brand-500 transition-colors" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <h3 className="text-sm font-medium text-slate-200 mb-0.5">{task.title}</h3>
                    <p className="text-xs text-slate-500 leading-snug line-clamp-2">{task.output}</p>
                  </div>
                </div>

                <div className="mt-auto pt-3 border-t border-slate-800/50 space-y-1.5">
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-slate-500 flex items-center gap-1 shrink-0">
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      <span className="hidden xs:inline">Time to value</span>
                      <span className="xs:hidden">Time</span>
                    </span>
                    <span className="text-slate-400 font-medium truncate">{task.timeToValue}</span>
                  </div>
                  <div className="flex items-center justify-between text-xs gap-2">
                    <span className="text-slate-500 flex items-center gap-1 shrink-0">
                      <Eye className="w-3 h-3" aria-hidden="true" />
                      <span className="hidden xs:inline">Governance</span>
                      <span className="xs:hidden">Review</span>
                    </span>
                    <span className="text-slate-400 truncate">{task.reviewStep}</span>
                  </div>
                </div>

                <span className="mt-3 text-xs text-brand-400 group-hover:text-brand-300 group-focus:text-brand-300 transition-colors flex items-center gap-1">
                  {task.sample}
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
