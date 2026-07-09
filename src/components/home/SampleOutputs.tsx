import { useState } from 'react';
import { FileCheck2, ScrollText, Calendar, Mail, ChevronRight } from 'lucide-react';

type Tab = 'contract' | 'chronology' | 'memo' | 'letter';

const tabs: Array<{ id: Tab; label: string; icon: typeof FileCheck2 }> = [
  { id: 'contract', label: 'Contract review', icon: FileCheck2 },
  { id: 'chronology', label: 'Litigation chronology', icon: Calendar },
  { id: 'memo', label: 'Research memo', icon: ScrollText },
  { id: 'letter', label: 'Demand letter', icon: Mail },
];

export default function SampleOutputs() {
  const [active, setActive] = useState<Tab>('contract');

  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="samples-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-10">
          <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Proof, Not Adjectives</p>
          <h2 id="samples-heading" className="text-heading font-bold text-white mb-4">
            Sample outputs from real firm workflows.
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Every artifact below was generated in a working LegalBreeze matter and reviewed by a licensed attorney before being anonymized for display.
          </p>
        </div>

        <div className="flex flex-wrap gap-2 mb-6" role="tablist" aria-label="Sample output types">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = active === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(t.id)}
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400 ${
                  isActive
                    ? 'bg-brand-500 text-white'
                    : 'bg-slate-900 text-slate-300 border border-slate-800 hover:text-white'
                }`}
              >
                <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                {t.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 overflow-hidden">
          {active === 'contract' && <ContractSample />}
          {active === 'chronology' && <ChronologySample />}
          {active === 'memo' && <MemoSample />}
          {active === 'letter' && <LetterSample />}
        </div>
      </div>
    </section>
  );
}

function ContractSample() {
  const rows = [
    { clause: 'Limitation of Liability', risk: 'High', note: 'Caps damages at fees paid in trailing 6 months; below market for enterprise SaaS.', jump: '§10.2' },
    { clause: 'Indemnification (IP)', risk: 'Medium', note: 'Vendor IP indemnity is present but excludes third-party claims arising from combinations.', jump: '§9.1(b)' },
    { clause: 'Auto-renewal', risk: 'Medium', note: '30-day termination notice required 60 days before end of term. Client\'s procurement policy is 45-day standard.', jump: '§3.4' },
    { clause: 'Data processing', risk: 'Low', note: 'DPA incorporated by reference; SCCs attached. Retention: 30 days after termination.', jump: 'Exhibit B' },
    { clause: 'Governing law / venue', risk: 'Low', note: 'Delaware law; venue in Wilmington. Consistent with firm playbook.', jump: '§14.6' },
  ];
  return (
    <div className="p-6">
      <div className="flex items-start justify-between gap-4 mb-5">
        <div>
          <p className="text-xs text-slate-500 font-mono mb-1">MATTER: ACME-2024-SaaS-MSA</p>
          <h3 className="text-lg font-bold text-white">Master Services Agreement &mdash; Risk Table</h3>
          <p className="text-sm text-slate-400 mt-1">42-page vendor paper reviewed against Acme playbook</p>
        </div>
        <span className="shrink-0 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-accent-500/10 text-accent-300 border border-accent-500/20">Draft &mdash; Attorney Review Required</span>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-xs uppercase tracking-widest text-slate-500 border-b border-slate-800">
              <th className="pb-3 pr-4 font-semibold">Clause</th>
              <th className="pb-3 pr-4 font-semibold">Risk</th>
              <th className="pb-3 pr-4 font-semibold">Finding</th>
              <th className="pb-3 font-semibold">Section</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.clause} className="border-b border-slate-800/60 last:border-0">
                <td className="py-3 pr-4 font-semibold text-slate-200 align-top">{r.clause}</td>
                <td className="py-3 pr-4 align-top">
                  <span className={`inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                    r.risk === 'High' ? 'bg-error-500/10 text-error-300 border border-error-500/20' :
                    r.risk === 'Medium' ? 'bg-warning-500/10 text-warning-300 border border-warning-500/20' :
                    'bg-accent-500/10 text-accent-300 border border-accent-500/20'
                  }`}>{r.risk}</span>
                </td>
                <td className="py-3 pr-4 text-slate-300 align-top">{r.note}</td>
                <td className="py-3 font-mono text-xs text-brand-300 align-top">{r.jump}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ChronologySample() {
  const events = [
    { date: '2023-03-14', title: 'Employment agreement signed', tag: 'Contract', note: 'Includes CIIA §7 (assignment of inventions), no non-compete.' },
    { date: '2024-01-08', title: 'Manager review flags performance concern', tag: 'HR', note: 'Documented in Workday; no written warning issued.' },
    { date: '2024-05-22', title: 'Plaintiff files internal harassment complaint', tag: 'Complaint', note: 'Handled by HR generalist; no outside investigator.' },
    { date: '2024-06-30', title: 'Termination for cause', tag: 'Termination', note: 'Cited "reorganization" &mdash; inconsistent with §4.2 cause definition.' },
    { date: '2024-08-15', title: 'EEOC charge filed', tag: 'Filing', note: 'Alleges retaliation. Verified against 300-day rule.' },
  ];
  return (
    <div className="p-6">
      <div className="mb-5">
        <p className="text-xs text-slate-500 font-mono mb-1">MATTER: DOE-v-EMPLOYER-2024</p>
        <h3 className="text-lg font-bold text-white">Litigation Chronology</h3>
        <p className="text-sm text-slate-400 mt-1">Auto-built from 128 source documents; gaps flagged in yellow</p>
      </div>
      <ol className="space-y-3">
        {events.map((e) => (
          <li key={e.date} className="grid grid-cols-[110px_1fr] gap-4 items-start border-l-2 border-brand-500/40 pl-4">
            <span className="font-mono text-xs text-slate-500 pt-0.5">{e.date}</span>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm font-semibold text-white">{e.title}</span>
                <span className="text-[10px] font-bold uppercase tracking-widest px-2 py-0.5 rounded bg-brand-500/10 text-brand-300 border border-brand-500/20">{e.tag}</span>
              </div>
              <p className="text-xs text-slate-400">{e.note}</p>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 p-4 rounded-lg bg-warning-500/5 border border-warning-500/20">
        <p className="text-xs font-semibold text-warning-300 mb-1">Missing evidence flagged</p>
        <p className="text-xs text-slate-300">No documented performance improvement plan between Jan 8 and Jun 30. Request in discovery.</p>
      </div>
    </div>
  );
}

function MemoSample() {
  return (
    <div className="p-6">
      <div className="mb-5">
        <p className="text-xs text-slate-500 font-mono mb-1">MEMO: 2024-CA-EMP-NCA-01</p>
        <h3 className="text-lg font-bold text-white">Research Memo &mdash; Enforceability of Non-Compete in CA</h3>
      </div>
      <div className="space-y-4 text-sm text-slate-300 leading-relaxed">
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-1">Question presented</p>
          <p>Whether a post-employment non-compete covenant is enforceable against a California-based software engineer who was terminated in 2024.</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-1">Brief answer</p>
          <p>No. California Bus. &amp; Prof. Code §16600 renders such covenants void; SB 699 (2023) makes enforcement itself actionable, and AB 1076 required employer notice by February 14, 2024.</p>
        </div>
        <div>
          <p className="text-xs font-bold uppercase tracking-widest text-brand-400 mb-1">Discussion (excerpt)</p>
          <p>California has, since 1872, prohibited restraints on trade with narrow statutory exceptions. In <em>Edwards v. Arthur Andersen LLP</em>, 44 Cal.4th 937 (2008), the Supreme Court reaffirmed that §16600 is unambiguous and rejected the "narrow-restraint" federal exception&hellip;</p>
        </div>
        <div className="flex flex-wrap gap-2 pt-2">
          {['Cal. Bus. & Prof. Code §16600', 'SB 699 (2023)', 'AB 1076 (2023)', 'Edwards, 44 Cal.4th 937', 'Ixchel Pharma v. Biogen'].map((c) => (
            <span key={c} className="inline-flex items-center gap-1 px-2 py-1 rounded text-[10px] font-mono bg-brand-500/10 text-brand-300 border border-brand-500/20">
              {c}
              <ChevronRight className="w-2.5 h-2.5" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

function LetterSample() {
  return (
    <div className="p-6">
      <div className="mb-5">
        <p className="text-xs text-slate-500 font-mono mb-1">DRAFT: DEMAND-2024-PI-142</p>
        <h3 className="text-lg font-bold text-white">Demand Letter &mdash; Pre-Litigation Settlement</h3>
      </div>
      <div className="rounded-lg border border-slate-800 bg-slate-950 p-6 font-serif text-slate-200 leading-relaxed max-w-2xl">
        <p className="text-xs text-slate-500 mb-4">March 12, 2024</p>
        <p className="mb-3">Northline Insurance Co.<br />Attn: Claims Adjuster<br />1200 Market St., Suite 400<br />Denver, CO 80202</p>
        <p className="mb-3"><strong>Re: Claim No. NL-2024-11857 &mdash; Our Client: J. Rivera &mdash; Date of Loss: 11/04/2023</strong></p>
        <p className="mb-3">Dear Claims Adjuster:</p>
        <p className="mb-3">This firm represents Ms. Rivera in connection with the injuries she sustained on November 4, 2023, when your insured, Mr. K. Bell, failed to yield at the intersection of 17th and Blake and struck Ms. Rivera&rsquo;s vehicle at approximately 32 mph.</p>
        <p className="mb-3">Liability is not reasonably in dispute. The Denver Police Department report (DPD-23-88410) assigns fault to your insured. Ms. Rivera has incurred $18,432 in medical specials to date and continues to receive physical therapy for a C5-C6 disc herniation confirmed on MRI dated December 8, 2023&hellip;</p>
        <p className="text-xs text-slate-500 italic mt-4">[continues 2 more pages; all figures pulled from linked medical records and repair estimates]</p>
      </div>
    </div>
  );
}
