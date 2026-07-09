import { useState } from 'react';
import { MessageSquare, FileText, ExternalLink, AlertTriangle, CheckCircle2 } from 'lucide-react';

type Example = {
  id: string;
  question: string;
  answer: string;
  requiresReview: string;
  sources: Array<{
    label: string;
    citation: string;
    excerpt: string;
    jurisdiction: string;
    date: string;
    confidence: 'High' | 'Medium';
  }>;
};

const examples: Example[] = [
  {
    id: 'ca-nca',
    question: 'Is a post-employment non-compete enforceable against a California-resident software engineer?',
    answer:
      'No. California Business & Professions Code §16600 broadly voids post-employment non-competes, with narrow statutory exceptions for sale of a business, dissolution or dissociation of a partnership, and dissolution of an LLC. The 2024 SB 699 and AB 1076 amendments strengthened this rule by making non-compete enforcement actionable and requiring employers to notify former employees whose contracts contain void clauses.',
    requiresReview:
      'Confirm the engineer\'s employer is not attempting to enforce under one of the §16600.5 statutory exceptions before advising the client.',
    sources: [
      {
        label: 'Cal. Bus. & Prof. Code §16600',
        citation: 'Cal. Bus. & Prof. Code §16600 (2024)',
        excerpt:
          '"Except as provided in this chapter, every contract by which anyone is restrained from engaging in a lawful profession, trade, or business of any kind is to that extent void."',
        jurisdiction: 'California',
        date: 'Amended Jan 1, 2024',
        confidence: 'High',
      },
      {
        label: 'SB 699 (2023)',
        citation: 'Cal. SB 699, Chap. 157 (2023)',
        excerpt:
          'Adds §16600.5: "Any contract that is void under this chapter is unenforceable regardless of where and when the contract was signed."',
        jurisdiction: 'California',
        date: 'Sep 1, 2023',
        confidence: 'High',
      },
      {
        label: 'Edwards v. Arthur Andersen LLP',
        citation: '44 Cal.4th 937 (2008)',
        excerpt:
          '"Section 16600 is unambiguous, and if the Legislature intended the statute to apply only to restraints that were unreasonable or overbroad, it could have included language to that effect."',
        jurisdiction: 'California Supreme Court',
        date: 'Aug 7, 2008',
        confidence: 'High',
      },
    ],
  },
  {
    id: 'ny-sol',
    question: 'What is the statute of limitations for a breach of written contract claim in New York?',
    answer:
      'Six years. Under N.Y. CPLR §213(2), an action upon a contractual obligation or liability, express or implied, must be commenced within six years of accrual. Accrual generally occurs at the time of breach, not at the time of discovery, unless a specific tolling rule applies.',
    requiresReview:
      'Verify no contractual shortening of the limitations period applies and confirm accrual date against the client\'s facts before filing.',
    sources: [
      {
        label: 'N.Y. CPLR §213(2)',
        citation: 'N.Y. C.P.L.R. §213(2)',
        excerpt:
          '"The following actions must be commenced within six years: an action upon a contractual obligation or liability, express or implied..."',
        jurisdiction: 'New York',
        date: 'Current',
        confidence: 'High',
      },
      {
        label: 'Ely-Cruikshank Co. v. Bank of Montreal',
        citation: '81 N.Y.2d 399 (1993)',
        excerpt:
          '"A breach of contract cause of action accrues at the time of the breach... Knowledge of the occurrence of the wrong on the part of the plaintiff is not necessary to start the Statute of Limitations running..."',
        jurisdiction: 'New York Court of Appeals',
        date: 'Apr 1, 1993',
        confidence: 'High',
      },
    ],
  },
];

export default function RAGProof() {
  const [activeId, setActiveId] = useState(examples[0].id);
  const example = examples.find((e) => e.id === activeId) ?? examples[0];

  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="rag-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Source-Grounded Answers</p>
          <h2 id="rag-heading" className="text-heading font-bold text-white mb-4">
            Every answer shows its work.
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Every legal answer surfaces the sources used, the excerpts relied on, jurisdiction, date, and what still needs attorney verification. If a source can't be shown, the answer isn't shown either.
          </p>
        </div>

        <div className="mb-6 flex flex-wrap gap-2" role="tablist" aria-label="Choose an example question">
          {examples.map((e) => (
            <button
              key={e.id}
              role="tab"
              aria-selected={activeId === e.id}
              onClick={() => setActiveId(e.id)}
              className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400 ${
                activeId === e.id
                  ? 'bg-brand-500 text-white'
                  : 'bg-slate-900 text-slate-400 border border-slate-800 hover:text-slate-200'
              }`}
            >
              {e.id === 'ca-nca' ? 'CA Non-Compete' : 'NY Contract SOL'}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-4 rounded-2xl border border-slate-800 bg-slate-950/60 overflow-hidden">
          <div className="lg:col-span-3 border-b lg:border-b-0 lg:border-r border-slate-800 p-6 bg-slate-900/40">
            <div className="flex items-center gap-2 mb-3">
              <MessageSquare className="w-4 h-4 text-brand-400" aria-hidden="true" />
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Question</p>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">{example.question}</p>
          </div>

          <div className="lg:col-span-5 p-6 border-b lg:border-b-0 lg:border-r border-slate-800">
            <div className="flex items-center gap-2 mb-3">
              <FileText className="w-4 h-4 text-accent-400" aria-hidden="true" />
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Answer</p>
            </div>
            <p className="text-sm text-slate-100 leading-relaxed mb-5">{example.answer}</p>

            <div className="rounded-lg border border-warning-500/20 bg-warning-500/5 p-4">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-warning-400 shrink-0 mt-0.5" aria-hidden="true" />
                <div>
                  <p className="text-xs font-semibold text-warning-300 mb-1">Requires attorney verification</p>
                  <p className="text-xs text-slate-300 leading-relaxed">{example.requiresReview}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 p-6 bg-slate-900/40">
            <div className="flex items-center gap-2 mb-4">
              <ExternalLink className="w-4 h-4 text-brand-400" aria-hidden="true" />
              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest">Sources ({example.sources.length})</p>
            </div>
            <div className="space-y-3">
              {example.sources.map((s) => (
                <div key={s.citation} className="rounded-lg border border-slate-800 bg-slate-950/60 p-3.5">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-xs font-bold text-white leading-snug">{s.label}</p>
                    <span className="inline-flex items-center gap-1 shrink-0 px-2 py-0.5 rounded-full bg-accent-500/10 border border-accent-500/20">
                      <CheckCircle2 className="w-2.5 h-2.5 text-accent-400" aria-hidden="true" />
                      <span className="text-[10px] font-semibold text-accent-300">{s.confidence}</span>
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-500 mb-2 font-mono">{s.citation}</p>
                  <p className="text-xs text-slate-300 italic leading-relaxed mb-2">"{s.excerpt}"</p>
                  <div className="flex items-center gap-3 text-[10px] text-slate-500">
                    <span>{s.jurisdiction}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span>{s.date}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-500 max-w-2xl">
          Example output. Sources shown are real citations from public legal sources; jurisdiction filtering, date currency, and confidence status are surfaced on every answer.
        </p>
      </div>
    </section>
  );
}
