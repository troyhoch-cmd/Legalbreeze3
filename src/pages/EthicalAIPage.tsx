import { Link } from 'react-router-dom';
import {
  Shield, Database, Eye, Lock, Users, FileCheck, AlertTriangle,
  CheckCircle2, XCircle, ArrowRight, Clock, Trash2, UserCheck,
  GitBranch, Scale, FileText, Server
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

const sourceEligibility = [
  {
    category: 'Permissioned Sources',
    icon: CheckCircle2,
    iconClass: 'text-accent-500',
    items: [
      'Documents explicitly uploaded by authorized firm users with upload consent',
      'Publicly available legal databases (case law, statutes, regulations) via licensed APIs',
      'Client-authorized materials with documented consent on file',
      'Firm work product uploaded with appropriate internal permissions',
      'Licensed third-party legal content providers with valid agreements'
    ]
  },
  {
    category: 'Excluded Sources',
    icon: XCircle,
    iconClass: 'text-red-500',
    items: [
      'Web-scraped content without valid licensing agreements',
      'Unauthorized third-party documents or materials',
      'Personal data without explicit, documented consent',
      'Confidential materials from other firms or clients',
      'Content from unverified, unattributable, or unlicensed sources'
    ]
  }
];

const consentRules = [
  {
    title: 'Explicit Upload Authorization',
    description: 'Every document uploaded requires active confirmation that the uploader has authority to submit the content for AI processing.',
    control: 'Upload consent dialog with authorization checkbox logged in audit trail'
  },
  {
    title: 'Matter-Level Access Control',
    description: 'Documents are associated with specific matters. Access requires both matter-level access and document-specific permissions.',
    control: 'Role-based access control (RBAC) with matter-scoped permissions'
  },
  {
    title: 'Multi-Tenant Data Isolation',
    description: 'Each firm\'s data is logically and cryptographically isolated. No cross-tenant data access, inference, or aggregation.',
    control: 'Tenant isolation at database, storage, and vector index level'
  },
  {
    title: 'Client Authorization Certification',
    description: 'When processing client-provided documents, firms must certify they have obtained client consent for AI-assisted processing.',
    control: 'Firm administrator certification required during workspace setup'
  }
];

const retentionPolicy = [
  {
    dataType: 'Uploaded Documents',
    retention: 'Duration of matter + 30 days (configurable)',
    deletion: 'Permanent deletion from primary and backup storage',
    userControl: 'Immediate deletion available'
  },
  {
    dataType: 'AI Query Logs',
    retention: '90 days (standard), custom (enterprise)',
    deletion: 'Anonymized after retention period',
    userControl: 'Export before deletion'
  },
  {
    dataType: 'Generated Outputs',
    retention: 'Duration of matter + 30 days',
    deletion: 'Permanent deletion',
    userControl: 'Download before deletion'
  },
  {
    dataType: 'Audit Trail',
    retention: '7 years (regulatory minimum)',
    deletion: 'Anonymized after retention',
    userControl: 'Export available'
  },
  {
    dataType: 'Account Data',
    retention: 'Active account + 30 days',
    deletion: 'Complete account deletion',
    userControl: 'Self-service deletion request'
  }
];

const humanReviewCheckpoints = [
  {
    checkpoint: 'Document Classification',
    trigger: 'Any document flagged as potentially privileged or confidential',
    action: 'Requires attorney confirmation before AI processing',
    icon: FileText
  },
  {
    checkpoint: 'Output Approval',
    trigger: 'All AI-generated content before external use',
    action: 'Attorney review and explicit approval required',
    icon: UserCheck
  },
  {
    checkpoint: 'Citation Verification',
    trigger: 'Research outputs with legal citations',
    action: 'Warning displayed; verification against primary sources recommended',
    icon: Scale
  },
  {
    checkpoint: 'High-Risk Detection',
    trigger: 'Content flagged as potentially harmful or ethically sensitive',
    action: 'Escalation to firm administrator with review requirement',
    icon: AlertTriangle
  },
  {
    checkpoint: 'Client Communication',
    trigger: 'Any content marked for client delivery',
    action: 'Mandatory attorney sign-off before sending',
    icon: Users
  }
];

const modelGovernance = [
  {
    principle: 'Zero Training on Customer Data',
    implementation: 'Binding contractual agreements with all AI providers explicitly prohibit training, fine-tuning, or derivative model creation using customer content. Zero-retention API endpoints enforced.',
    verification: 'Annual SOC 2 audit includes data handling verification'
  },
  {
    principle: 'Stateless Inference Architecture',
    implementation: 'Each AI request is isolated with no session memory, no cross-query learning, and no persistent context between requests. Prompts and responses are not retained after processing.',
    verification: 'Technical architecture documented in security whitepaper'
  },
  {
    principle: 'Model Transparency & Inventory',
    implementation: 'We disclose which AI models process each task type. Currently using OpenAI GPT-4 class models with documented capabilities and limitations.',
    verification: 'Model inventory published and updated in Trust Center'
  },
  {
    principle: 'Output Review & Bias Monitoring',
    implementation: 'Systematic evaluation of AI outputs for accuracy, completeness, and bias patterns. Documented escalation process for flagged issues.',
    verification: 'Quarterly bias assessment with remediation tracking'
  }
];

export default function EthicalAIPage() {
  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Ethical AI & Data Standards
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              Permissioned data. Client-authorized workflows. Verifiable safeguards.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Defensible controls, not marketing claims. This page documents exactly how LegalBreeze
              handles AI operations, data sourcing, consent, retention, and human oversight.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <Link to="/trust-center" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Trust Center
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline text-sm px-8 py-3.5">
                Request Security Documentation
              </Link>
            </div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-500/30 bg-accent-500/10">
              <Shield className="w-4 h-4 text-accent-500" strokeWidth={1.5} />
              <span className="text-sm font-medium text-accent-400">
                Your data is not used to train or fine-tune AI models — contractually guaranteed with zero-retention policy
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="source-eligibility-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase">
                Source Eligibility
              </p>
            </div>
            <h2 id="source-eligibility-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              What data we process — and what we reject
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Clear rules on what content enters the LegalBreeze platform. These constraints
              are enforced at upload and during processing.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-5xl">
            {sourceEligibility.map((category) => (
              <div key={category.category} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-3 mb-5">
                  <category.icon className={`w-5 h-5 ${category.iconClass}`} strokeWidth={1.5} />
                  <h3 className="text-base font-semibold text-slate-50">{category.category}</h3>
                </div>
                <div className="space-y-3">
                  {category.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${
                        category.category === 'Permitted Sources' ? 'bg-accent-500' : 'bg-red-500'
                      }`} />
                      <span className="text-sm text-slate-300 leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="consent-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Lock className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase">
                Consent & Authorization
              </p>
            </div>
            <h2 id="consent-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Explicit consent at every stage
            </h2>
            <p className="text-slate-300 leading-relaxed">
              No implied permissions. Every data processing action requires documented authorization.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {consentRules.map((rule) => (
              <div key={rule.title} className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
                <h3 className="text-sm font-semibold text-slate-50 mb-2">{rule.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{rule.description}</p>
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700">
                  <CheckCircle2 className="w-3.5 h-3.5 text-accent-500 shrink-0" strokeWidth={2} />
                  <span className="text-xs text-slate-300">{rule.control}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="retention-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase">
                Retention & Deletion
              </p>
            </div>
            <h2 id="retention-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Clear retention windows with user control
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Every data category has an explicit retention period. Users can request early deletion.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left border-collapse max-w-5xl">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-4 pr-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Data Type</th>
                  <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Retention Period</th>
                  <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Deletion Method</th>
                  <th className="py-4 pl-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">User Control</th>
                </tr>
              </thead>
              <tbody>
                {retentionPolicy.map((row) => (
                  <tr key={row.dataType} className="border-b border-slate-800/30 hover:bg-slate-900/40 transition-colors">
                    <td className="py-4 pr-4 text-sm font-medium text-slate-200">{row.dataType}</td>
                    <td className="py-4 px-4 text-sm text-slate-400">{row.retention}</td>
                    <td className="py-4 px-4 text-sm text-slate-400">{row.deletion}</td>
                    <td className="py-4 pl-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-accent-500/10 text-xs font-medium text-accent-400">
                        <Trash2 className="w-3 h-3" />
                        {row.userControl}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-8 p-6 rounded-2xl border border-slate-800 bg-slate-900/30 max-w-3xl">
            <div className="flex items-start gap-4">
              <AlertTriangle className="w-5 h-5 text-warm-500 shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-slate-50 mb-1">Deletion is permanent</p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  When data is deleted — whether by retention expiry or user request — it is permanently
                  removed from all systems, including backups. Export your data before requesting deletion.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="human-review-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <UserCheck className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase">
                Human Review Checkpoints
              </p>
            </div>
            <h2 id="human-review-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              AI assists. Attorneys decide.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Mandatory human-in-the-loop checkpoints ensure attorney oversight at every critical stage.
            </p>
          </div>

          <div className="space-y-4 max-w-4xl">
            {humanReviewCheckpoints.map((checkpoint) => (
              <div key={checkpoint.checkpoint} className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <checkpoint.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-sm font-semibold text-slate-50 mb-1">{checkpoint.checkpoint}</h3>
                    <p className="text-sm text-slate-400 mb-3">
                      <span className="text-slate-500">Trigger:</span> {checkpoint.trigger}
                    </p>
                    <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700">
                      <Eye className="w-3.5 h-3.5 text-accent-500 shrink-0" strokeWidth={2} />
                      <span className="text-xs text-slate-300">{checkpoint.action}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="model-governance-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-3 mb-4">
              <Server className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase">
                AI Model Governance
              </p>
            </div>
            <h2 id="model-governance-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              How we govern AI models
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Documented principles with verification mechanisms. Not aspirational — operational.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-5xl">
            {modelGovernance.map((item) => (
              <div key={item.principle} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                <h3 className="text-sm font-semibold text-slate-50 mb-3">{item.principle}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{item.implementation}</p>
                <div className="flex items-center gap-2 pt-3 border-t border-slate-800">
                  <GitBranch className="w-3.5 h-3.5 text-brand-500 shrink-0" strokeWidth={2} />
                  <span className="text-xs text-brand-400">{item.verification}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto text-center">
            <Shield className="w-12 h-12 text-brand-500 mx-auto mb-6" strokeWidth={1} />
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Questions about our AI practices?
            </h2>
            <p className="text-slate-300 leading-relaxed mb-8">
              Our security and compliance team is available to walk through these controls
              with your firm's IT, compliance, or procurement reviewers.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Schedule Security Review
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/trust-center" className="btn-outline text-sm px-8 py-3.5">
                View Trust Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
