import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileSearch, Scale, Clock, CheckCircle2, AlertTriangle,
  ChevronRight, ArrowRight, FileText, Lightbulb, Eye
} from 'lucide-react';

type EvidenceTab = 'output' | 'benchmark' | 'workflow' | 'redline';

const sampleOutput = {
  query: 'What are the key elements required for a valid non-compete agreement in California?',
  response: `## California Non-Compete Agreement Analysis

### Key Finding
California generally **prohibits non-compete agreements** under Business and Professions Code Section 16600, with very limited exceptions.

### Applicable Law

**Business and Professions Code § 16600** states that "every contract by which anyone is restrained from engaging in a lawful profession, trade, or business of any kind is to that extent void."

### Limited Exceptions

1. **Sale of Business** (B&P Code § 16601): Non-competes are enforceable when selling the goodwill of a business
2. **Partnership Dissolution** (B&P Code § 16602): Partners may agree not to compete within a geographic area upon dissolution
3. **LLC Member Withdrawal** (B&P Code § 16602.5): Similar protections for LLC members

### Critical Precedent

**Edwards v. Arthur Andersen LLP**, 44 Cal. 4th 937 (2008): The California Supreme Court confirmed that § 16600 voids any employment agreement that limits an employee's ability to work for competitors, rejecting the "narrow restraint" exception applied in other jurisdictions.

### Practical Implications

- Non-solicitation clauses targeting employees may also be unenforceable (*AMN Healthcare v. Aya Healthcare*, 2021)
- Trade secret protections remain available under CUTSA
- Remote employees working in California may be protected regardless of employer location`,
  citations: [
    'Cal. Bus. & Prof. Code § 16600',
    'Cal. Bus. & Prof. Code § 16601-16602.5',
    'Edwards v. Arthur Andersen LLP, 44 Cal. 4th 937 (2008)',
    'AMN Healthcare v. Aya Healthcare Services, Inc. (2021)',
    'California Uniform Trade Secrets Act (CUTSA)'
  ]
};

const benchmarks = [
  {
    task: 'Contract Risk Identification',
    metric: 'Clause detection rate',
    traditional: '45-60 min manual review',
    legalbreeze: '3-5 min AI-assisted review',
    improvement: '90% faster',
    note: 'Based on 25-page standard commercial agreement'
  },
  {
    task: 'Legal Research Query',
    metric: 'Time to comprehensive answer',
    traditional: '2-4 hours (Westlaw/Lexis)',
    legalbreeze: '15-45 seconds',
    improvement: '95%+ faster',
    note: 'Multi-jurisdictional research with citations'
  },
  {
    task: 'First Draft Generation',
    metric: 'Time to reviewable draft',
    traditional: '1-3 hours',
    legalbreeze: '2-5 minutes',
    improvement: '85% faster',
    note: 'Standard motion or agreement from template'
  },
  {
    task: 'Citation Verification',
    metric: 'Accuracy rate',
    traditional: 'Manual verification required',
    legalbreeze: 'Source-linked for verification',
    improvement: 'Built-in',
    note: 'Every citation linked to source material'
  }
];

const workflowSteps = [
  {
    step: 1,
    title: 'Upload Contract',
    description: 'Drop a vendor agreement, lease, or employment contract into the review queue.',
    output: 'Document parsed and indexed',
    time: '< 5 seconds'
  },
  {
    step: 2,
    title: 'AI Analysis Runs',
    description: 'Clause-by-clause review against your firm playbook and standard positions.',
    output: 'Risk scores, issue flags, suggested redlines',
    time: '30-90 seconds'
  },
  {
    step: 3,
    title: 'Attorney Review',
    description: 'Review flagged clauses with explanations. Accept, modify, or reject each suggestion.',
    output: 'Attorney-approved markup',
    time: 'Your review pace'
  },
  {
    step: 4,
    title: 'Export & Send',
    description: 'Generate clean redline or summary memo. Full audit trail captured.',
    output: 'Client-ready document',
    time: '1 click'
  }
];

const redlineExample = {
  clause: 'Limitation of Liability',
  original: `9.1 Limitation of Liability. IN NO EVENT SHALL VENDOR BE LIABLE TO CUSTOMER FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY. VENDOR'S TOTAL AGGREGATE LIABILITY SHALL NOT EXCEED THE AMOUNTS PAID BY CUSTOMER IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM.`,
  suggested: `9.1 Limitation of Liability. IN NO EVENT SHALL EITHER PARTY BE LIABLE TO THE OTHER FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR ANY LOSS OF PROFITS OR REVENUES, WHETHER INCURRED DIRECTLY OR INDIRECTLY. EACH PARTY'S TOTAL AGGREGATE LIABILITY SHALL NOT EXCEED THE GREATER OF (A) THE AMOUNTS PAID OR PAYABLE BY CUSTOMER IN THE TWELVE (12) MONTHS PRECEDING THE CLAIM, OR (B) $[AMOUNT]. THE LIMITATIONS IN THIS SECTION SHALL NOT APPLY TO (I) BREACHES OF CONFIDENTIALITY OBLIGATIONS, (II) INDEMNIFICATION OBLIGATIONS, OR (III) A PARTY'S GROSS NEGLIGENCE OR WILLFUL MISCONDUCT.`,
  changes: [
    { type: 'removed', text: 'VENDOR', replacement: 'EITHER PARTY' },
    { type: 'removed', text: "VENDOR'S", replacement: "EACH PARTY'S" },
    { type: 'added', text: 'OR (B) $[AMOUNT]' },
    { type: 'added', text: 'THE LIMITATIONS IN THIS SECTION SHALL NOT APPLY TO...' },
  ],
  rationale: 'The original clause is one-sided, capping only vendor liability while leaving customer unlimited exposure. Market standard is mutual limitation with carve-outs for gross negligence, indemnification, and confidentiality breaches.',
  risk: 'high' as const,
};

export default function LaunchEvidenceStack() {
  const [activeTab, setActiveTab] = useState<EvidenceTab>('output');

  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="evidence-heading">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Proof of Concept
          </p>
          <h2 id="evidence-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
            Real outputs. Measurable results.
          </h2>
          <p className="text-slate-300 leading-relaxed mb-4">
            No vague promises — see exactly what LegalBreeze produces. Sample outputs,
            before/after redlines, benchmark comparisons, and annotated workflows.
          </p>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl border border-slate-700 bg-slate-900/50">
            <CheckCircle2 className="w-4 h-4 text-accent-500" strokeWidth={2} />
            <span className="text-sm text-slate-300">
              Founding Firms validate these capabilities during their pilot period
            </span>
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-10">
          {[
            { id: 'output' as EvidenceTab, label: 'Sample Output', icon: FileText },
            { id: 'redline' as EvidenceTab, label: 'Before/After Redline', icon: FileSearch },
            { id: 'benchmark' as EvidenceTab, label: 'Task Benchmarks', icon: Scale },
            { id: 'workflow' as EvidenceTab, label: 'Workflow Walkthrough', icon: Eye }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 ${
                activeTab === tab.id
                  ? 'bg-brand-500 text-white'
                  : 'bg-slate-900/50 text-slate-400 hover:text-slate-200 border border-slate-800 hover:border-slate-700'
              }`}
            >
              <tab.icon className="w-4 h-4" strokeWidth={1.5} />
              {tab.label}
            </button>
          ))}
        </div>

        {activeTab === 'output' && (
          <div className="max-w-5xl">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden">
              <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <FileSearch className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-semibold text-brand-500 uppercase tracking-wider mb-1">Legal Research Query</p>
                    <p className="text-base text-slate-200 font-medium">{sampleOutput.query}</p>
                  </div>
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Lightbulb className="w-4 h-4 text-accent-500" strokeWidth={1.5} />
                  <p className="text-xs font-semibold text-accent-500 uppercase tracking-wider">AI Response (15 seconds)</p>
                </div>

                <div className="prose prose-sm prose-invert max-w-none mb-6">
                  <div className="text-slate-300 leading-relaxed whitespace-pre-line text-sm">
                    {sampleOutput.response.split('\n').map((line, i) => {
                      if (line.startsWith('## ')) {
                        return <h2 key={i} className="text-lg font-bold text-white mt-6 mb-3">{line.replace('## ', '')}</h2>;
                      }
                      if (line.startsWith('### ')) {
                        return <h3 key={i} className="text-base font-semibold text-slate-100 mt-5 mb-2">{line.replace('### ', '')}</h3>;
                      }
                      if (line.startsWith('1. ') || line.startsWith('2. ') || line.startsWith('3. ')) {
                        return <p key={i} className="ml-4 text-slate-300">{line}</p>;
                      }
                      if (line.startsWith('- ')) {
                        return <p key={i} className="ml-4 text-slate-300">{line}</p>;
                      }
                      if (line.trim() === '') {
                        return <br key={i} />;
                      }
                      return <p key={i} className="text-slate-300">{line}</p>;
                    })}
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Source Citations</p>
                  <div className="flex flex-wrap gap-2">
                    {sampleOutput.citations.map((cite, i) => (
                      <span key={i} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700 text-xs text-slate-300">
                        <CheckCircle2 className="w-3 h-3 text-accent-500" strokeWidth={2} />
                        {cite}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-warm-500 shrink-0" strokeWidth={1.5} />
                  <p className="text-xs text-slate-400">
                    AI-generated research requires attorney verification. Always confirm citations against primary sources.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/demo/research" className="btn-primary text-sm px-6 py-3 gap-2">
                Try Sample Research Query
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/demo/contract" className="btn-outline text-sm px-6 py-3 gap-2">
                Try Sample Contract Review
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'redline' && (
          <div className="max-w-5xl">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden">
              <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-500/10 flex items-center justify-center">
                      <AlertTriangle className="w-5 h-5 text-red-400" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold text-red-400 uppercase tracking-wider mb-0.5">High Risk Clause</p>
                      <p className="text-base text-slate-200 font-medium">{redlineExample.clause}</p>
                    </div>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-red-500/10 border border-red-500/30 text-xs font-semibold text-red-400">
                    One-sided liability cap
                  </span>
                </div>
              </div>

              <div className="grid md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-800">
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-red-500" />
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Original Clause</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                    <p className="text-sm text-slate-400 leading-relaxed font-mono">
                      {redlineExample.original}
                    </p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <div className="w-2 h-2 rounded-full bg-accent-500" />
                    <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Suggested Revision</p>
                  </div>
                  <div className="p-4 rounded-xl bg-accent-500/5 border border-accent-500/20">
                    <p className="text-sm text-slate-300 leading-relaxed font-mono">
                      {redlineExample.suggested}
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 border-t border-slate-800 bg-slate-900/50">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">AI Rationale</p>
                <p className="text-sm text-slate-300 leading-relaxed">
                  {redlineExample.rationale}
                </p>
              </div>

              <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="w-4 h-4 text-warm-500 shrink-0" strokeWidth={1.5} />
                  <p className="text-xs text-slate-400">
                    AI-suggested redlines require attorney review. Your firm playbook determines which suggestions to surface.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/demo/contract" className="btn-primary text-sm px-6 py-3 gap-2">
                Try Contract Review Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/solutions/contract-review" className="btn-outline text-sm px-6 py-3">
                Learn More About Contract AI
              </Link>
            </div>
          </div>
        )}

        {activeTab === 'benchmark' && (
          <div className="max-w-5xl">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden">
              <div className="p-6 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <Scale className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  <h3 className="text-base font-semibold text-slate-50">Task-by-Task Comparison</h3>
                </div>
                <p className="text-sm text-slate-400 mt-2">
                  Benchmarks based on standardized legal tasks. Individual results vary by document complexity and practice area.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[700px] text-left">
                  <thead>
                    <tr className="border-b border-slate-800">
                      <th className="py-4 px-6 text-xs font-semibold text-slate-400 uppercase tracking-wider">Task</th>
                      <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Traditional</th>
                      <th className="py-4 px-4 text-xs font-semibold text-brand-400 uppercase tracking-wider">With LegalBreeze</th>
                      <th className="py-4 px-4 text-xs font-semibold text-accent-400 uppercase tracking-wider">Improvement</th>
                    </tr>
                  </thead>
                  <tbody>
                    {benchmarks.map((row, i) => (
                      <tr key={i} className="border-b border-slate-800/30 hover:bg-slate-900/40 transition-colors">
                        <td className="py-5 px-6">
                          <p className="text-sm font-medium text-slate-200">{row.task}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{row.note}</p>
                        </td>
                        <td className="py-5 px-4">
                          <p className="text-sm text-slate-400">{row.traditional}</p>
                        </td>
                        <td className="py-5 px-4">
                          <p className="text-sm text-slate-200 font-medium">{row.legalbreeze}</p>
                        </td>
                        <td className="py-5 px-4">
                          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-accent-500/10 text-xs font-semibold text-accent-400">
                            {row.improvement}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                <p className="text-xs text-slate-500">
                  Time savings enable attorneys to handle more matters or reinvest time in higher-value work.
                  Results depend on adoption, document types, and practice area.
                </p>
              </div>
            </div>

            <div className="mt-8 p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5">
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-sm font-semibold text-slate-50 mb-1">
                    Time recovered is time you control
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed">
                    Whether you bill the recovered hours or reinvest them in client development,
                    the efficiency gains are yours. Most firms see ROI within the first month.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'workflow' && (
          <div className="max-w-4xl">
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <Eye className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                <h3 className="text-base font-semibold text-slate-50">Contract Review Workflow</h3>
              </div>
              <p className="text-sm text-slate-400">
                From document upload to client-ready output. Every step visible, every decision documented.
              </p>
            </div>

            <div className="space-y-0">
              {workflowSteps.map((step, idx) => (
                <div key={step.step} className="flex gap-6">
                  <div className="flex flex-col items-center">
                    <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                      <span className="text-lg font-bold text-brand-500">{step.step}</span>
                    </div>
                    {idx < workflowSteps.length - 1 && (
                      <div className="w-px flex-1 bg-gradient-to-b from-slate-700 to-slate-800/30 my-3" />
                    )}
                  </div>

                  <div className="pb-10 flex-1">
                    <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-semibold text-slate-50">{step.title}</h4>
                        <span className="text-xs text-slate-500 bg-slate-800 px-2.5 py-1 rounded-full">{step.time}</span>
                      </div>
                      <p className="text-sm text-slate-400 leading-relaxed mb-3">{step.description}</p>
                      <div className="flex items-center gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-500 shrink-0" strokeWidth={2} />
                        <span className="text-xs text-accent-400">{step.output}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <Link to="/demo/contract" className="btn-primary text-sm px-6 py-3 gap-2">
                Try Contract Review Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline text-sm px-6 py-3">
                Book Guided Walkthrough
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
