import { demoBookingHref } from '../lib/demo-booking';
import { Link } from 'react-router-dom';
import {
  Shield, Lock, Server, Eye, Award, FileCheck, Database, Users,
  ArrowRight, Check, Globe, Clock, AlertTriangle, FileText,
  Layers, Search, ToggleLeft, ListChecks, History, UserCheck,
  CheckCircle2, Timer, BookOpen, Fingerprint, Download, Mail
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

const securityDocuments = [
  {
    title: 'Security Overview',
    description: 'High-level summary of security controls, encryption, and compliance status',
    format: 'PDF',
    pages: '4 pages',
    audience: 'Procurement, IT, Partners',
    downloadable: true,
  },
  {
    title: 'Data Processing Agreement',
    description: 'Standard DPA for GDPR compliance and data handling terms',
    format: 'PDF',
    pages: '8 pages',
    audience: 'Legal, Compliance',
    downloadable: true,
  },
  {
    title: 'AI Model Card',
    description: 'Technical documentation on AI capabilities, limitations, and training data',
    format: 'PDF',
    pages: '6 pages',
    audience: 'Technical, Legal',
    downloadable: true,
  },
];

const trustSummary = [
  { label: 'Data Retention', value: 'Configurable per-firm. Default 90 days after matter close.' },
  { label: 'Data Deletion', value: 'Full deletion on request. Cryptographic erasure confirmed.' },
  { label: 'Subprocessors', value: 'AWS (hosting), OpenAI (inference, no training). Full list available.' },
  { label: 'Data Location', value: 'US-only by default. EU hosting available on request.' },
];

const certifiedToday = [
  { icon: Lock, label: 'GDPR', scope: 'Full data subject rights supported', detail: 'DPA available on request. EU data handling compliant.', status: 'Compliant' },
  { icon: Server, label: 'AES-256 Encryption', scope: 'All data at rest and in transit', detail: 'TLS 1.3 in transit. AWS KMS key management.', status: 'Active' },
  { icon: Eye, label: 'CCPA', scope: 'California consumer privacy rights', detail: 'Opt-out, deletion, and data access requests honored.', status: 'Compliant' },
  { icon: FileCheck, label: 'HIPAA', scope: 'Health-adjacent legal work', detail: 'BAA available on request for qualifying firms.', status: 'BAA Available' },
];

const complianceRoadmap = [
  { icon: Shield, label: 'SOC 2 Type II', target: 'Q3 2026', detail: 'Independent third-party audit underway. Report will be available to customers upon completion.' },
  { icon: Award, label: 'ISO 27001', target: 'Q1 2027', detail: 'Information security management system certification. Gap analysis complete.' },
];

const securityControls = [
  { icon: Lock, title: 'Encryption', items: ['AES-256 encryption at rest', 'TLS 1.3 in transit', 'Key management via AWS KMS', 'Client-specific encryption keys available'] },
  { icon: Users, title: 'Access Controls', items: ['Role-based access (Attorney, Paralegal, Staff, Admin)', 'Matter-level permissions', 'IP allowlisting available', 'Session management with configurable timeouts'] },
  { icon: Database, title: 'Data Handling', items: ['Multi-tenant architecture with firm-level isolation', 'Never trains on customer documents, prompts, or outputs — ever', 'Configurable data retention policies', 'Full data export and deletion on request'] },
  { icon: Clock, title: 'Audit & Monitoring', items: ['Complete audit log of all user and AI interactions', 'Real-time security event monitoring', 'Automated anomaly detection', 'Audit reports available for compliance reviews'] },
];

const aiOutputControls = [
  {
    icon: Search,
    title: 'Citations & Source Links',
    text: 'Every AI response includes verifiable source references. Attorneys can trace any claim back to the underlying document, statute, or case.',
    available: 'All plans',
  },
  {
    icon: Layers,
    title: 'Show Reasoning Steps',
    text: 'View a high-level breakdown of how the AI reached its output -- which sources were consulted, what was included, and what was excluded.',
    available: 'All plans',
  },
  {
    icon: Globe,
    title: 'Jurisdiction Filter',
    text: 'Restrict AI research and analysis to specific jurisdictions. Prevents cross-jurisdictional contamination in research outputs.',
    available: 'All plans',
  },
  {
    icon: ToggleLeft,
    title: 'Client-Safe Mode',
    text: 'Blocks speculative language, enforces firm-approved templates, and applies tone controls before any output can be shared externally.',
    available: 'All plans',
  },
  {
    icon: ListChecks,
    title: 'Required Citation Mode',
    text: 'Forces all research outputs to include citations. Unfounded statements are flagged and quarantined for attorney review.',
    available: 'All plans',
  },
  {
    icon: Fingerprint,
    title: 'Matter-Scoped Knowledge',
    text: 'Per-matter and per-client knowledge boundaries with explicit inclusion/exclusion toggles. Sensitive documents are never used for retrieval unless explicitly allowed.',
    available: 'Firm Core+',
  },
];

const auditTrailFeatures = [
  { icon: FileText, label: 'Prompt context summary', desc: 'See exactly what information was provided to the AI for each interaction' },
  { icon: BookOpen, label: 'Documents retrieved', desc: 'Links to every document the AI consulted, with relevance scoring' },
  { icon: History, label: 'Output version history', desc: 'Full change log of every draft iteration, edit, and regeneration' },
  { icon: UserCheck, label: 'Approval tracking', desc: 'Who approved each output, when, and any notes or conditions attached' },
  { icon: ArrowRight, label: 'Export & send log', desc: 'Timestamps for when content was exported, emailed, or shared with clients' },
];

const humanInLoop = [
  { title: 'What AI does', items: ['Drafts documents based on templates and firm knowledge', 'Summarizes intake information and flags key details', 'Scans contracts for non-standard clauses and risks', 'Retrieves relevant case law with citation verification'] },
  { title: 'What AI does not do', items: ['Make legal judgments or provide legal advice', 'Send communications to clients without approval', 'File documents or take action on matters autonomously', 'Override attorney decisions or firm policies'] },
  { title: 'Recommended review points', items: ['Before any client-facing communication is sent', 'After contract risk scan -- verify flagged clauses', 'Jurisdiction-specific research outputs', 'Any AI-generated content referencing case law or statutes'] },
];

const dataLifecycle = [
  {
    phase: 'Ingestion',
    icon: Database,
    description: 'Documents are encrypted, parsed, and indexed into your isolated tenant space. No data leaves your workspace.',
    controls: ['AES-256 encryption', 'Tenant isolation', 'Access logging']
  },
  {
    phase: 'Processing',
    icon: Server,
    description: 'AI requests are processed using zero-retention APIs. Prompts and outputs are not stored by model providers.',
    controls: ['Stateless inference', 'No model training', 'Request isolation']
  },
  {
    phase: 'Storage',
    icon: Lock,
    description: 'Your content is stored in encrypted, geographically-restricted infrastructure with configurable retention.',
    controls: ['Configurable retention', 'Geo-restriction', 'Client-specific keys']
  },
  {
    phase: 'Deletion',
    icon: AlertTriangle,
    description: 'Full data deletion available on request. Cryptographic deletion ensures unrecoverable removal.',
    controls: ['Complete export', 'Cryptographic deletion', 'Audit confirmation']
  },
];

export default function SecurityPage() {
  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Trust, Security & Compliance
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              We never train on your data. Ever.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-4">
              Your documents, prompts, and AI outputs are processed to deliver the service — not
              used to train LegalBreeze models or any third-party models.
            </p>
            <p className="text-sm text-slate-400 mb-8">
              SOC 2 Type II in progress (target Q3 2026). ISO 27001 planned.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Request Security Pack
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to={demoBookingHref} className="btn-outline text-sm px-8 py-3.5">
                Book a 15-min Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="compliance-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Certifications & Compliance</p>
            <h2 id="compliance-heading" className="text-heading-sm md:text-heading font-bold text-white">
              Standards that legal buyers require
            </h2>
          </div>

          <div className="mb-12">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-accent-500" />
              <h3 className="text-base font-semibold text-slate-50">Certified & Available Today</h3>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {certifiedToday.map((cert) => (
                <div key={cert.label} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                      <cert.icon className="w-5 h-5 text-accent-500" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-50">{cert.label}</p>
                      <p className="text-xs font-medium text-accent-500">{cert.status}</p>
                    </div>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed mb-1">{cert.scope}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-2 h-2 rounded-full bg-warm-500" />
              <h3 className="text-base font-semibold text-slate-50">Roadmap & In Progress</h3>
            </div>
            <div className="grid sm:grid-cols-2 gap-5 max-w-3xl">
              {complianceRoadmap.map((cert) => (
                <div key={cert.label} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 border-dashed">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-xl bg-warm-500/10 flex items-center justify-center">
                      <cert.icon className="w-5 h-5 text-warm-500" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-50">{cert.label}</p>
                      <div className="flex items-center gap-1.5">
                        <Timer className="w-3 h-3 text-warm-500" />
                        <p className="text-xs font-medium text-warm-500">Target: {cert.target}</p>
                      </div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">{cert.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="controls-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Security Controls</p>
            <h2 id="controls-heading" className="text-heading-sm md:text-heading font-bold text-white">
              Enterprise security infrastructure
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {securityControls.map((ctrl) => (
              <div key={ctrl.title} className="p-8 rounded-2xl border border-slate-800 bg-slate-950/50">
                <div className="flex items-center gap-3 mb-6">
                  <ctrl.icon className="w-6 h-6 text-brand-500" strokeWidth={1.5} />
                  <h3 className="text-lg font-semibold text-slate-50">{ctrl.title}</h3>
                </div>
                <div className="space-y-3">
                  {ctrl.items.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                        <Check className="w-3 h-3 text-brand-500" />
                      </div>
                      <span className="text-sm text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="ai-controls-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Legal AI Output Controls</p>
            <h2 id="ai-controls-heading" className="text-heading-sm md:text-heading font-bold text-white">
              Controllable, reviewable, defensible
            </h2>
            <p className="text-slate-300 mt-4 leading-relaxed">
              Best-in-class legal AI is not only accurate -- it is controllable and reviewable.
              These controls are available across all plans, not locked behind enterprise tiers.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {aiOutputControls.map((item) => (
              <div key={item.title} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors">
                <div className="flex items-center justify-between mb-4">
                  <item.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  <span className="text-[0.65rem] font-semibold text-brand-400 bg-brand-500/10 px-2 py-0.5 rounded-full">
                    {item.available}
                  </span>
                </div>
                <h3 className="text-base font-semibold text-slate-50 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="audit-heading">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">AI Audit Trail</p>
              <h2 id="audit-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
                Human-readable audit for every AI interaction
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Audit logging only becomes valuable when it is understandable to legal staff
                and defensible in disputes. Every AI action produces a readable trail that
                supports training, quality assurance, and compliance reviews.
              </p>
              <div className="space-y-4">
                {auditTrailFeatures.map((feat) => (
                  <div key={feat.label} className="flex items-start gap-4">
                    <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                      <feat.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-50">{feat.label}</p>
                      <p className="text-xs text-slate-400 leading-relaxed mt-0.5">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
              <div className="flex items-center gap-2 mb-6">
                <History className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                <h3 className="text-sm font-semibold text-slate-50">Sample Audit Entry</h3>
              </div>
              <div className="space-y-4 font-mono text-xs">
                <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/50">
                  <p className="text-slate-500 mb-1">Action</p>
                  <p className="text-slate-200">Contract Risk Scan -- NDA_ClientCo_v3.docx</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/50">
                  <p className="text-slate-500 mb-1">Sources Consulted</p>
                  <p className="text-slate-200">3 firm templates, 2 clause library entries, NDA_ClientCo_v2.docx</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/50">
                  <p className="text-slate-500 mb-1">Output</p>
                  <p className="text-slate-200">3 non-standard clauses flagged, 1 missing provision identified</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/50">
                  <p className="text-slate-500 mb-1">Reviewed By</p>
                  <p className="text-slate-200">J. Martinez, Esq. -- Approved with note</p>
                </div>
                <div className="p-3 rounded-lg bg-slate-900/50 border border-slate-800/50">
                  <p className="text-slate-500 mb-1">Timestamp</p>
                  <p className="text-slate-200">2026-02-19T14:32:07Z</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="hitl-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Human-in-the-Loop</p>
            <h2 id="hitl-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              AI assists. Attorneys decide.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Every AI output is presented as a draft for attorney review. The platform never
              takes autonomous action on legal matters. Clear boundaries protect your practice
              and your clients.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {humanInLoop.map((col) => (
              <div key={col.title} className="p-7 rounded-2xl border border-slate-800 bg-slate-900/30">
                <h3 className="text-sm font-bold text-slate-50 uppercase tracking-wider mb-5">{col.title}</h3>
                <div className="space-y-3">
                  {col.items.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="lifecycle-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Data Lifecycle</p>
            <h2 id="lifecycle-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Your data from ingestion to deletion
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Understand exactly how your content is handled at every stage. Full transparency
              on processing, storage, retention, and deletion.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {dataLifecycle.map((phase, idx) => (
              <div key={phase.phase} className="relative">
                <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50 h-full">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                      <phase.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-brand-500">0{idx + 1}</span>
                      <h3 className="text-sm font-semibold text-slate-50">{phase.phase}</h3>
                    </div>
                  </div>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">{phase.description}</p>
                  <div className="space-y-1.5">
                    {phase.controls.map((ctrl) => (
                      <div key={ctrl} className="flex items-center gap-2">
                        <Check className="w-3 h-3 text-accent-500" />
                        <span className="text-xs text-slate-300">{ctrl}</span>
                      </div>
                    ))}
                  </div>
                </div>
                {idx < dataLifecycle.length - 1 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-slate-700 to-slate-800" />
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Ethics & Bar Rules</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-6">
              Designed with bar compliance in mind
            </h2>
            <div className="space-y-4 text-slate-300 leading-relaxed">
              <p>
                LegalBreeze is a legal technology platform, not a law firm. We do not
                provide legal advice, lawyer referral services, or attorney-client relationships.
              </p>
              <p>
                Our platform connects qualified attorneys with potential clients through
                a lead marketplace model -- not a referral service. Attorneys maintain full
                control over which matters they accept, and all client communications
                occur directly between attorney and client within the platform.
              </p>
              <p>
                This structure is designed to comply with bar rules across jurisdictions.
                Attorneys are responsible for their own ethical obligations, including
                conflicts checks, competence requirements, and client communication standards.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 mt-10">
              <Link to="/trust-center" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Visit Trust Center
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline text-sm px-8 py-3.5">
                Request Security Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="docs-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Security Pack</p>
            <h2 id="docs-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Procurement-ready documentation
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Download security documentation to share with your procurement team, IT department,
              or firm committee. Additional documentation available on request.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            <div>
              <h3 className="text-sm font-semibold text-slate-100 mb-6 flex items-center gap-2">
                <Download className="w-4 h-4 text-brand-500" />
                Downloadable Documents
              </h3>
              <div className="space-y-4">
                {securityDocuments.map((doc) => (
                  <div key={doc.title} className="p-5 rounded-xl border border-slate-800 bg-slate-950/50 hover:border-brand-500/30 transition-all group grid grid-cols-[auto_minmax(0,1fr)] sm:grid-cols-[auto_minmax(0,1fr)_auto] items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 transition-colors">
                      <FileText className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex flex-wrap items-center gap-2 mb-1">
                        <h4 className="text-sm font-semibold text-slate-100">{doc.title}</h4>
                        <span className="text-[0.65rem] font-medium text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">
                          {doc.format}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 leading-relaxed mb-2">{doc.description}</p>
                      <div className="flex items-center gap-3">
                        <span className="text-xs text-slate-500">{doc.pages}</span>
                        <span className="text-xs text-slate-600">|</span>
                        <span className="text-xs text-slate-500">For: {doc.audience}</span>
                      </div>
                    </div>
                    <Link
                      to="/contact"
                      className="btn-outline col-start-2 sm:col-start-auto justify-self-start text-xs py-2 px-3 gap-1.5"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Request
                    </Link>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-slate-100 mb-6 flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-brand-500" />
                Trust Summary for Procurement
              </h3>
              <div className="p-6 rounded-xl border border-slate-800 bg-slate-950/50">
                <div className="space-y-4">
                  {trustSummary.map((item) => (
                    <div key={item.label} className="pb-4 border-b border-slate-800 last:border-0 last:pb-0">
                      <p className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-1">{item.label}</p>
                      <p className="text-sm text-slate-400 leading-relaxed">{item.value}</p>
                    </div>
                  ))}
                </div>
                <div className="mt-6 pt-4 border-t border-slate-800">
                  <Link
                    to="/contact"
                    className="btn-primary text-xs py-2.5 w-full justify-center gap-2"
                  >
                    <Download className="w-4 h-4" />
                    Download Full Security Pack
                  </Link>
                </div>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5 max-w-3xl">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-slate-100 mb-1">Need additional documentation?</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-3">
                  We can provide custom security questionnaire responses, vendor assessment forms,
                  subprocessor lists, and compliance attestations upon request.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Link to="/contact" className="btn-outline text-xs py-2 px-4 gap-1.5">
                    Contact Security Team
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link to="/trust-center" className="text-xs font-medium text-brand-400 hover:text-brand-300 inline-flex items-center gap-1.5 py-2">
                    Visit Trust Center
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Straight answers on data and risk
            </h2>
            <div className="space-y-2">
              {[
                {
                  q: 'Do you train models on our documents or prompts?',
                  a: 'No. LegalBreeze does not use customer content to train models — ever. This includes uploaded documents, prompts/queries, and generated outputs.',
                },
                {
                  q: 'Do third-party model providers train on our data?',
                  a: 'No. When LegalBreeze uses third-party AI model providers to process requests, we require no-training terms for customer content as a condition of using those providers.',
                },
                {
                  q: 'What do you collect to improve the product?',
                  a: 'We may use aggregated, de-identified product usage metrics — for example: feature adoption, latency, error rates — to improve reliability and UX. These metrics do not include your document text or your prompts.',
                },
                {
                  q: 'Who can access our content?',
                  a: 'Access is controlled by role-based permissions inside your firm. Internally, access is limited to authorized personnel for support and security purposes, with full auditability.',
                },
                {
                  q: 'What happens if we leave?',
                  a: 'You can request deletion of your firm content, and we follow our documented retention/deletion process as described in the Trust Center and Privacy Policy.',
                },
              ].map((obj, i) => (
                <div key={i} className="p-5 rounded-xl border border-slate-800 bg-slate-900/30">
                  <p className="text-sm font-semibold text-slate-100 mb-2">"{obj.q}"</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
