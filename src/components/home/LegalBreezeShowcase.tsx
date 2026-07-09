import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  ArrowRight,
  FileText,
  FolderTree,
  Upload,
  Sparkles,
  ScrollText,
  Scale,
  Lock,
  Layers,
  Gavel,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

type Persona = 'paralegal' | 'attorney';

const personaLabel: Record<Persona, string> = {
  paralegal: 'Paralegal & Ops',
  attorney: 'Solo Attorney',
};

export default function LegalBreezeShowcase() {
  const [persona, setPersona] = useState<Persona>('paralegal');

  return (
    <section
      className="relative py-24 md:py-32 bg-[#0B0F19] border-t border-slate-800/50"
      aria-labelledby="showcase-heading"
    >
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-center mb-10">
          <div className="inline-flex items-start md:items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-900/80 border border-emerald-500/20 shadow-lg shadow-emerald-950/10 backdrop-blur-sm">
            <span className="flex-shrink-0 w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse-subtle mt-1.5 md:mt-0" aria-hidden="true" />
            <p className="text-xs leading-relaxed text-slate-300 max-w-2xl">
              <strong className="text-emerald-400 font-semibold mr-1.5">Privilege-Safe Architecture:</strong>
              Multi-model orchestration with encrypted private RAG. Client inputs are matter-isolated
              and never used to train shared models.
            </p>
          </div>
        </div>

        <div className="max-w-3xl mx-auto text-center mb-14">
          <p className="text-xs font-semibold text-brand-400 tracking-widest uppercase mb-4">
            Workflows Tailored to Your Role
          </p>
          <h2
            id="showcase-heading"
            className="text-3xl md:text-4xl lg:text-5xl font-extrabold text-white mb-4 tracking-tight"
            style={{ letterSpacing: '-0.03em' }}
          >
            One platform, two clean paths through the same matter.
          </h2>
          <p className="text-base md:text-lg text-slate-300 max-w-2xl mx-auto">
            Switch between the paralegal ingestion flow and the solo-attorney control panel.
            Same encrypted workspace, different first-run experience.
          </p>
        </div>

        <div className="max-w-md mx-auto mb-16">
          <label className="block text-[10px] font-bold uppercase tracking-widest text-slate-400 mb-3 text-center">
            Experience Tailored Workflows
          </label>
          <div
            className="relative p-1 bg-slate-900 border border-slate-800 rounded-xl flex items-center shadow-inner"
            role="tablist"
            aria-label="Select persona"
          >
            {(Object.keys(personaLabel) as Persona[]).map((key) => (
              <button
                key={key}
                onClick={() => setPersona(key)}
                role="tab"
                aria-selected={persona === key}
                aria-controls={`showcase-panel-${key}`}
                className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 ease-out ${
                  persona === key
                    ? 'text-white bg-breeze-blue shadow-md shadow-breeze-blue/30'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {personaLabel[key]}
              </button>
            ))}
          </div>
        </div>

        <div className="max-w-6xl mx-auto space-y-24">
          <FeatureBlock
            index="01"
            eyebrow="Analysis Engine"
            headline={
              <>
                Institutional-grade document review.
                <br />
                <span className="text-slate-400 font-normal">Right-sized for your practice.</span>
              </>
            }
            copy="Analyze thousands of pages without losing billable hours. Demystify discovery, accelerate every timeline, and keep the attorney in the driver's seat."
            bullets={[
              'Multi-document cross-examination surfaces contradictions and gaps.',
              'Deep indexing against custom firm playbooks and clause libraries.',
            ]}
            ctaLabel="See Contract Review Demo"
            ctaHref="/demo/contract"
            preview={
              persona === 'paralegal' ? (
                <PreviewCard panelId="showcase-panel-paralegal" step="Step 1: High-volume ingestion" status="Active pipeline" statusTone="emerald">
                  <div className="border border-dashed border-slate-800 rounded-lg p-8 text-center bg-slate-900/20 hover:bg-slate-900/40 transition-colors">
                    <Upload className="w-6 h-6 text-slate-300 mx-auto mb-2" strokeWidth={1.5} aria-hidden="true" />
                    <p className="text-xs text-slate-200 font-medium">Drag &amp; drop bulk litigation files or deposition logs</p>
                    <p className="text-[10px] text-slate-500 mt-1">Supports PDF, DOCX, and scanned TIFFs up to 2 GB</p>
                  </div>
                  <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800/60 space-y-1">
                    <div className="text-[11px] font-semibold text-white flex items-center gap-1.5">
                      <Sparkles className="w-3 h-3 text-brand-400" aria-hidden="true" />
                      Suggested first-run action
                    </div>
                    <div className="text-xs text-slate-300">Run structural anomaly checks across folders to catch contradictions automatically.</div>
                  </div>
                </PreviewCard>
              ) : (
                <PreviewCard panelId="showcase-panel-attorney" step="Step 1: Practice configuration" status="Custom RAG" statusTone="blue">
                  <div className="grid grid-cols-2 gap-2">
                    {[
                      { label: 'Corporate Litigation', active: true },
                      { label: 'Family & Estate', active: false },
                      { label: 'Intellectual Property', active: false },
                      { label: 'Real Estate / Transactional', active: false },
                    ].map((tile) => (
                      <div
                        key={tile.label}
                        className={`p-3 rounded-lg text-xs font-medium text-center transition-colors cursor-pointer ${
                          tile.active
                            ? 'bg-breeze-blue/15 border border-breeze-blue/40 text-white'
                            : 'bg-slate-900 border border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        {tile.label}
                      </div>
                    ))}
                  </div>
                  <div className="p-3 bg-emerald-950/25 rounded-lg border border-emerald-900/40 space-y-1">
                    <div className="text-[11px] font-semibold text-emerald-400 flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3" aria-hidden="true" />
                      Trust anchor verified
                    </div>
                    <div className="text-xs text-slate-300">
                      Client-privilege boundary verified. Processing is sandboxed to this matter only.
                    </div>
                  </div>
                </PreviewCard>
              )
            }
          />

          <FeatureBlock
            index="02"
            eyebrow="Workspace Structure"
            reverse
            headline={
              <>
                Matter organization the way a court expects it.
              </>
            }
            copy="Automatic folder structuring aligned to regional court requirements, with tagging that mirrors how your firm labels evidence, testimony, and pleadings."
            bullets={[
              'Auto-tagged exhibits, testimony, and correspondence.',
              'Court-ready folder structures with jurisdiction-aware naming.',
            ]}
            ctaLabel="View Sample Outputs"
            ctaHref="/demo/contract"
            preview={
              persona === 'paralegal' ? (
                <PreviewCard panelId="showcase-panel-paralegal-2" step="Step 2: Workspace organization" status="Auto-tagged" statusTone="emerald">
                  <FileRow
                    icon={FileText}
                    name="Exhibit_Log_Final.pdf"
                    tag="Exhibit"
                    tagTone="emerald"
                  />
                  <FileRow
                    icon={ScrollText}
                    name="Deposition_Witness_A.pdf"
                    tag="Testimony"
                    tagTone="blue"
                  />
                  <FileRow
                    icon={Gavel}
                    name="Motion_to_Compel_Draft.docx"
                    tag="Pleading"
                    tagTone="amber"
                  />
                  <div className="p-3 bg-slate-900/50 rounded-lg border border-slate-800/60">
                    <div className="text-[11px] font-semibold text-white flex items-center gap-1.5 mb-1">
                      <FolderTree className="w-3 h-3 text-brand-400" aria-hidden="true" />
                      Court-aligned folder structure
                    </div>
                    <p className="text-xs text-slate-300">Automatic folder structuring matching regional court requirements.</p>
                  </div>
                </PreviewCard>
              ) : (
                <PreviewCard panelId="showcase-panel-attorney-2" step="Step 2: Privilege &amp; compliance check" status="Enforced" statusTone="emerald">
                  <div className="p-4 bg-slate-900/60 rounded-lg border border-slate-800 space-y-2">
                    <div className="flex items-center gap-2">
                      <Lock className="w-4 h-4 text-emerald-400" aria-hidden="true" />
                      <span className="text-sm font-semibold text-white">Zero-training baseline</span>
                      <span className="ml-auto text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                        Enforced
                      </span>
                    </div>
                    <p className="text-xs text-slate-300">
                      Your custom firm intelligence stays inside an encrypted matter cluster.
                      No external model training occurs during parsing.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <ComplianceChip icon={CheckCircle2} label="Matter isolation" />
                    <ComplianceChip icon={CheckCircle2} label="AES-256 at rest" />
                    <ComplianceChip icon={CheckCircle2} label="TLS in transit" />
                    <ComplianceChip icon={CheckCircle2} label="Audit-ready logs" />
                  </div>
                </PreviewCard>
              )
            }
          />

          <FeatureBlock
            index="03"
            eyebrow="Precision Drafting"
            headline={
              <>
                Source-linked first drafts your attorneys will actually keep.
              </>
            }
            copy="Every clause, argument, and citation is tied back to the underlying authority. Attorneys review, edit, and approve before anything is sent."
            bullets={[
              'Redlines and rewrites informed by your firm playbook.',
              'Every citation traceable back to the source document.',
            ]}
            ctaLabel="Book a 15-Min Demo"
            ctaHref="/contact"
            primaryCta
            preview={
              persona === 'paralegal' ? (
                <PreviewCard panelId="showcase-panel-paralegal-3" step="Step 3: Draft assembly" status="In progress" statusTone="blue">
                  <DraftLine label="Statement of facts" progress={92} note="Cross-referenced to 14 exhibits" />
                  <DraftLine label={'Argument \u2014 elements of claim'} progress={68} note="Missing witness statement flagged" />
                  <DraftLine label="Prayer for relief" progress={45} note="Awaiting attorney input on damages" />
                  <div className="flex items-center gap-2 pt-2 border-t border-slate-800/60 text-[11px] text-slate-400">
                    <Clock className="w-3 h-3" aria-hidden="true" />
                    Estimated attorney review time: 20&ndash;30 minutes
                  </div>
                </PreviewCard>
              ) : (
                <PreviewCard panelId="showcase-panel-attorney-3" step="Step 3: Attorney review queue" status="Ready to approve" statusTone="emerald">
                  <ReviewRow icon={CheckCircle2} tone="emerald" label="Indemnification clause" note="Aligned to firm playbook v3.2" />
                  <ReviewRow icon={AlertCircle} tone="amber" label="Limitation of liability" note="Non-standard cap flagged for review" />
                  <ReviewRow icon={CheckCircle2} tone="emerald" label="Termination for convenience" note="60-day notice, matches template" />
                  <div className="p-3 bg-breeze-blue/10 rounded-lg border border-breeze-blue/30">
                    <div className="text-[11px] font-semibold text-white flex items-center gap-1.5 mb-1">
                      <Scale className="w-3 h-3 text-breeze-blue" aria-hidden="true" />
                      Attorney sign-off required
                    </div>
                    <p className="text-xs text-slate-300">Nothing leaves this workspace until you approve it.</p>
                  </div>
                </PreviewCard>
              )
            }
          />
        </div>

        <div className="mt-20 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-breeze-blue text-white text-sm font-semibold hover:bg-breeze-blueHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-breeze-blue focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            Book a 15-Min Demo
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
          <Link
            to="/demo/contract"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl border border-slate-700 text-slate-100 text-sm font-semibold hover:bg-slate-800/60 hover:border-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
          >
            See Sample Outputs
          </Link>
        </div>
      </div>
    </section>
  );
}

type FeatureBlockProps = {
  index: string;
  eyebrow: string;
  headline: React.ReactNode;
  copy: string;
  bullets: string[];
  ctaLabel: string;
  ctaHref: string;
  primaryCta?: boolean;
  reverse?: boolean;
  preview: React.ReactNode;
};

function FeatureBlock({
  index,
  eyebrow,
  headline,
  copy,
  bullets,
  ctaLabel,
  ctaHref,
  primaryCta,
  reverse,
  preview,
}: FeatureBlockProps) {
  return (
    <section className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${reverse ? '' : ''}`}>
      <div className={`space-y-6 ${reverse ? 'lg:order-2' : ''}`}>
        <div className="inline-flex items-center gap-2 px-2.5 py-1 text-[10px] font-bold tracking-widest text-brand-300 uppercase bg-breeze-blue/10 border border-breeze-blue/30 rounded">
          <Layers className="w-3 h-3" aria-hidden="true" />
          {index} / {eyebrow}
        </div>
        <h3 className="text-2xl md:text-3xl font-bold tracking-tight text-white leading-tight" style={{ letterSpacing: '-0.02em' }}>
          {headline}
        </h3>
        <p className="text-base text-slate-300 max-w-xl leading-relaxed">{copy}</p>
        <ul className="space-y-3 text-sm">
          {bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3">
              <CheckCircle2 className="w-4 h-4 text-breeze-trust mt-0.5 shrink-0" strokeWidth={2} aria-hidden="true" />
              <span className="text-slate-200">{bullet}</span>
            </li>
          ))}
        </ul>
        <Link
          to={ctaHref}
          className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 ${
            primaryCta
              ? 'bg-breeze-blue text-white hover:bg-breeze-blueHover focus-visible:ring-breeze-blue'
              : 'bg-slate-900 border border-slate-800 text-white hover:border-slate-700 focus-visible:ring-brand-400'
          }`}
        >
          {ctaLabel}
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </Link>
      </div>

      <div className={reverse ? 'lg:order-1' : ''}>{preview}</div>
    </section>
  );
}

type PreviewCardProps = {
  panelId: string;
  step: string;
  status: string;
  statusTone: 'emerald' | 'blue';
  children: React.ReactNode;
};

function PreviewCard({ panelId, step, status, statusTone, children }: PreviewCardProps) {
  const statusStyles =
    statusTone === 'emerald'
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
      : 'bg-breeze-blue/10 text-breeze-blue border-breeze-blue/30';

  return (
    <div
      id={panelId}
      role="tabpanel"
      className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-2xl shadow-black/40 relative overflow-hidden animate-fade-in"
    >
      <div className="absolute top-3 right-4 text-[10px] font-mono text-slate-600 select-none tracking-widest">
        LIVE_PREVIEW
      </div>
      <div className="flex items-center justify-between border-b border-slate-800/60 pb-3 mb-4">
        <span className="text-xs font-semibold text-slate-200 tracking-wide">{step}</span>
        <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider border ${statusStyles}`}>
          {status}
        </span>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

type FileRowProps = {
  icon: typeof FileText;
  name: string;
  tag: string;
  tagTone: 'emerald' | 'blue' | 'amber';
};

function FileRow({ icon: Icon, name, tag, tagTone }: FileRowProps) {
  const toneMap = {
    emerald: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
    blue: 'bg-breeze-blue/10 text-breeze-blue border-breeze-blue/30',
    amber: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  } as const;

  return (
    <div className="flex items-center justify-between gap-3 p-3 bg-slate-900/50 border border-slate-800/60 rounded-lg">
      <div className="flex items-center gap-3 min-w-0">
        <Icon className="w-4 h-4 text-slate-300 shrink-0" strokeWidth={1.7} aria-hidden="true" />
        <span className="text-xs font-medium text-white truncate">{name}</span>
      </div>
      <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border shrink-0 ${toneMap[tagTone]}`}>
        {tag}
      </span>
    </div>
  );
}

function ComplianceChip({ icon: Icon, label }: { icon: typeof CheckCircle2; label: string }) {
  return (
    <div className="flex items-center gap-2 p-2.5 bg-slate-900/60 border border-slate-800 rounded-lg">
      <Icon className="w-3.5 h-3.5 text-breeze-trust shrink-0" strokeWidth={2} aria-hidden="true" />
      <span className="text-xs font-medium text-slate-200">{label}</span>
    </div>
  );
}

function DraftLine({ label, progress, note }: { label: string; progress: number; note: string }) {
  return (
    <div className="p-3 bg-slate-900/50 border border-slate-800/60 rounded-lg space-y-2">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-white">{label}</span>
        <span className="text-[10px] font-mono text-slate-400">{progress}%</span>
      </div>
      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-breeze-blue to-breeze-cyan rounded-full"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="text-[11px] text-slate-400">{note}</p>
    </div>
  );
}

function ReviewRow({
  icon: Icon,
  tone,
  label,
  note,
}: {
  icon: typeof CheckCircle2;
  tone: 'emerald' | 'amber';
  label: string;
  note: string;
}) {
  const toneColor = tone === 'emerald' ? 'text-emerald-400' : 'text-amber-300';
  return (
    <div className="flex items-start gap-3 p-3 bg-slate-900/50 border border-slate-800/60 rounded-lg">
      <Icon className={`w-4 h-4 shrink-0 mt-0.5 ${toneColor}`} strokeWidth={2} aria-hidden="true" />
      <div>
        <p className="text-xs font-semibold text-white">{label}</p>
        <p className="text-[11px] text-slate-400">{note}</p>
      </div>
    </div>
  );
}
