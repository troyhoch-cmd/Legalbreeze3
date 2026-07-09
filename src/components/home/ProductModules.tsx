import { Search, FileSearch, PenLine, GitBranch, Library, Workflow, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const modules = [
  {
    icon: Search,
    name: 'Research',
    tagline: 'Jurisdiction-aware answers with citations',
    detail: 'Ask questions in plain English. Get source-linked answers with statute, case law, and secondary sources you can verify before you cite them.',
    to: '/features',
  },
  {
    icon: FileSearch,
    name: 'Review',
    tagline: 'Contracts, pleadings, discovery in minutes',
    detail: 'Upload contracts, motions, discovery, or client files. Receive summaries, issue lists, risk tables, and clause-by-clause redlines against your firm playbook.',
    to: '/solutions/contract-review',
  },
  {
    icon: PenLine,
    name: 'Draft',
    tagline: 'First drafts for memos, letters, and motions',
    detail: 'Generate first drafts of research memos, client letters, motions, contract clauses, and intake summaries anchored to your matter facts and firm voice.',
    to: '/product',
  },
  {
    icon: GitBranch,
    name: 'Analyze',
    tagline: 'Chronologies, elements, and next steps',
    detail: 'Build litigation chronologies, compare facts to legal elements, flag missing evidence, and identify the next actions on a matter without rereading the file.',
    to: '/features',
  },
  {
    icon: Library,
    name: 'Firm Knowledge',
    tagline: 'Templates and playbooks, matter-separated',
    detail: 'Search prior templates, briefs, and matter files. Matter-level workspaces keep every client separated so there is no cross-client leakage.',
    to: '/product',
  },
  {
    icon: Workflow,
    name: 'Workflow Agents',
    tagline: 'Repeatable playbooks for common jobs',
    detail: 'Run pre-built workflows: contract review, demand letter, deposition summary, discovery issue map, intake-to-engagement letter. Configure or clone your own.',
    to: '/features',
  },
];

export default function ProductModules() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="modules-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-14">
          <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">The Workspace</p>
          <h2 id="modules-heading" className="text-heading font-bold text-white mb-4">
            One secure workspace for research, review, drafting, and firm knowledge.
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Every module runs on the same matter files, the same firm playbook, and the same source-linked answers. No context switching, no copy-paste between tools.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {modules.map((m) => (
            <article
              key={m.name}
              className="group relative rounded-2xl border border-slate-800 bg-slate-900/40 p-6 hover:border-brand-500/40 hover:bg-slate-900/70 transition-all duration-300"
            >
              <div className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-brand-500/10 border border-brand-500/20 mb-5 group-hover:bg-brand-500/15 transition-colors">
                <m.icon className="w-5 h-5 text-brand-400" strokeWidth={2} aria-hidden="true" />
              </div>
              <h3 className="text-lg font-bold text-white mb-1.5">{m.name}</h3>
              <p className="text-sm font-medium text-brand-300 mb-3">{m.tagline}</p>
              <p className="text-sm text-slate-400 leading-relaxed mb-5">{m.detail}</p>
              <Link
                to={m.to}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 focus:ring-offset-2 focus:ring-offset-slate-950 rounded"
              >
                See how it works
                <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" aria-hidden="true" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
