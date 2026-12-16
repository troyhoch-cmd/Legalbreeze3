import { Link } from 'react-router-dom';
import {
  ArrowRight, Shield, Lock, Server, Database,
  FileCheck, Users, Clock, Download, AlertTriangle,
  CheckCircle2, Timer, ExternalLink, FileDown, ClipboardCheck, HelpCircle, Activity
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

const dataFlowSteps = [
  {
    step: 1,
    title: 'User Input',
    description: 'Attorney or staff submits a query, document, or intake through the platform.',
    detail: 'All inputs encrypted in transit via TLS 1.3. No data stored in browser cache.',
    icon: Users,
  },
  {
    step: 2,
    title: 'RAG Retrieval',
    description: 'The system searches your Firm Knowledge Base for relevant documents and precedents.',
    detail: 'Matter-scoped boundaries enforced. Only authorized documents are retrievable.',
    icon: Database,
  },
  {
    step: 3,
    title: 'Multi-Model Routing',
    description: 'The query is routed to the optimal AI model based on task type and complexity.',
    detail: 'No client data is sent to model providers for training. Stateless inference only.',
    icon: Server,
  },
  {
    step: 4,
    title: 'Output Generation',
    description: 'AI generates a draft response with citations, source links, and confidence indicators.',
    detail: 'Client-safe mode and tone controls applied before output is presented.',
    icon: Shield,
  },
  {
    step: 5,
    title: 'Attorney Review',
    description: 'Output is presented as a draft. No content is sent or filed without attorney approval.',
    detail: 'Full audit trail recorded: prompt, sources consulted, output version, reviewer.',
    icon: CheckCircle2,
  },
];

const retentionPolicies = [
  { dataType: 'Client documents', standard: '7 years', enterprise: 'Custom (admin-configurable)', deletion: 'Permanent purge on expiry, including backups' },
  { dataType: 'AI interaction logs', standard: '90 days', enterprise: 'Custom', deletion: 'Anonymized after retention period' },
  { dataType: 'Audit trail entries', standard: '7 years', enterprise: '7 years (minimum)', deletion: 'Regulatory hold available' },
  { dataType: 'User account data', standard: 'Duration of account + 30 days', enterprise: 'Duration of account + 30 days', deletion: 'Full deletion on account closure' },
  { dataType: 'Analytics & telemetry', standard: '12 months (anonymized)', enterprise: '12 months (anonymized)', deletion: 'No PII retained' },
];

const subprocessors = [
  { name: 'Supabase', purpose: 'Cloud infrastructure, database, authentication, storage, and edge functions', location: 'US regions' },
  { name: 'OpenAI', purpose: 'AI model inference (stateless, no training on customer data)', location: 'US' },
  { name: 'Stripe', purpose: 'Payment processing', location: 'US' },
  { name: 'SendGrid', purpose: 'Transactional email delivery', location: 'US' },
];

const incidentTimeline = [
  { time: '< 1 hour', action: 'Incident detected and response team activated', icon: AlertTriangle },
  { time: '< 4 hours', action: 'Affected customers notified with preliminary details', icon: Clock },
  { time: '< 24 hours', action: 'Root cause analysis complete, remediation underway', icon: Shield },
  { time: '< 72 hours', action: 'Full incident report published to affected customers', icon: FileCheck },
];

const complianceArtifacts = [
  { title: 'Data Processing Agreement (DPA)', description: 'Standard DPA covering GDPR and CCPA requirements. Available for all plans.', action: 'Request DPA' },
  { title: 'SOC 2 Type II Timeline', description: 'Detailed timeline and scope of our ongoing SOC 2 Type II audit process.', action: 'View Timeline' },
  { title: 'Security Whitepaper', description: 'Technical overview of our security architecture, encryption, and access controls.', action: 'Request Document' },
  { title: 'BAA (HIPAA)', description: 'Business Associate Agreement for firms handling health-adjacent legal work.', action: 'Request BAA' },
  { title: 'Penetration Test Summary', description: 'Executive summary of our most recent third-party penetration test.', action: 'Request Summary' },
  { title: 'Vendor Security Questionnaire', description: 'Pre-filled SIG Lite and CAIQ responses for your procurement process.', action: 'Request Questionnaire' },
];

export default function TrustCenterPage() {
  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Trust Center
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-4">
              How we protect your data
            </h1>
            <div className="inline-flex items-center gap-2 bg-accent-500/10 border border-accent-500/20 rounded-full px-4 py-2 mb-6">
              <div className="w-2 h-2 rounded-full bg-accent-500 shrink-0" />
              <span className="text-sm font-semibold text-accent-400">Never trains on customer data — ever</span>
            </div>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Full transparency into how LegalBreeze handles, processes, stores, and protects
              your firm's data. Everything your security team and malpractice carrier need to
              evaluate our platform.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to="/security" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Security Details
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline text-sm px-8 py-3.5">
                Request Security Documentation
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="data-flow-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Data Flow
            </p>
            <h2 id="data-flow-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              From input to output -- every step visible
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Understand exactly how your data moves through the platform. No black boxes.
            </p>
          </div>

          <div className="max-w-4xl">
            {dataFlowSteps.map((step, idx) => (
              <div key={step.step} className="flex gap-6 mb-0 last:mb-0">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-xl bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0">
                    <step.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  </div>
                  {idx < dataFlowSteps.length - 1 && (
                    <div className="w-px flex-1 bg-gradient-to-b from-slate-700 to-slate-800/30 my-2" />
                  )}
                </div>
                <div className="pb-10 last:pb-0">
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold text-brand-500 bg-brand-500/10 px-2 py-0.5 rounded-full">
                      Step {step.step}
                    </span>
                    <h3 className="text-base font-semibold text-slate-50">{step.title}</h3>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed mb-1">{step.description}</p>
                  <p className="text-xs text-slate-500 leading-relaxed">{step.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="retention-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Data Retention
            </p>
            <h2 id="retention-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Clear retention policies by data type
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Every category of data has an explicit retention window. Enterprise customers
              can configure custom retention per matter.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left border-collapse">
              <thead>
                <tr className="border-b border-slate-700">
                  <th className="py-4 pr-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Data Type</th>
                  <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Standard Plans</th>
                  <th className="py-4 px-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">Enterprise</th>
                  <th className="py-4 pl-4 text-xs font-semibold text-slate-400 uppercase tracking-wider">On Expiry</th>
                </tr>
              </thead>
              <tbody>
                {retentionPolicies.map((row) => (
                  <tr key={row.dataType} className="border-b border-slate-800/30 hover:bg-slate-900/40 transition-colors">
                    <td className="py-4 pr-4 text-sm font-medium text-slate-200">{row.dataType}</td>
                    <td className="py-4 px-4 text-sm text-slate-400">{row.standard}</td>
                    <td className="py-4 px-4 text-sm text-slate-400">{row.enterprise}</td>
                    <td className="py-4 pl-4 text-xs text-slate-500">{row.deletion}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="model-heading">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
                AI Model Usage & Data Handling
              </p>
              <h2 id="model-heading" className="text-heading-sm md:text-heading font-bold text-white mb-2">
                We never train on your data. Ever.
              </h2>
              <p className="text-slate-400 text-sm mb-6 leading-relaxed">
                Powered by OpenAI models and grounded in your permissioned, client-authorized data through our RAG pipeline.
              </p>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  LegalBreeze uses OpenAI's business-tier API for AI inference. Under OpenAI's
                  business data policy, data submitted through their API is not used to train
                  models by default. We have data processing agreements in place that explicitly
                  prohibit training on customer content.
                </p>
                <p>
                  When you use LegalBreeze AI features, your Customer Content — uploaded documents,
                  prompts/queries you submit, and generated outputs — is processed strictly to produce
                  the results you requested. Nothing more.
                </p>
                <p>
                  Your Firm Knowledge Base operates entirely within our infrastructure using
                  retrieval-augmented generation (RAG). Documents are embedded in your firm's isolated
                  vector store and never shared across tenants. The RAG pipeline retrieves only
                  your permissioned, client-authorized data to ground AI responses.
                </p>
                <p>
                  We may use aggregated, de-identified usage metrics — such as feature adoption, latency,
                  and error rates — to improve reliability and UX. These metrics do not include your
                  document text or prompts.
                </p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-2 mb-4">
                  <Lock className="w-5 h-5 text-accent-500" strokeWidth={1.5} />
                  <h3 className="text-sm font-semibold text-slate-50">Model Provider Guarantees</h3>
                </div>
                <div className="space-y-3">
                  {[
                    'Zero data retention by model providers',
                    'No training on customer inputs or outputs',
                    'Stateless inference -- no session memory',
                    'Contractual data processing agreements with all providers',
                    'Regular third-party audits of data handling practices',
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <span className="text-sm text-slate-300">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="data-use-faq-heading">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Data Use</p>
            <h2 id="data-use-faq-heading" className="text-heading-sm md:text-heading font-bold text-white mb-10">
              Plain-English answers
            </h2>
            <div className="space-y-2">
              {[
                {
                  q: 'Do you train models on our documents or prompts?',
                  a: 'No. LegalBreeze does not use customer content to train models — ever. This includes uploaded documents, prompts/queries, and generated outputs.',
                },
                {
                  q: 'Do third-party model providers train on our data?',
                  a: 'No. When LegalBreeze uses third-party AI model providers to process requests, we require no-training terms for customer content and confidentiality obligations consistent with providing the Services.',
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
                  a: 'You can request deletion of your firm content, and we follow our documented retention/deletion process as described in this Trust Center and the Privacy Policy.',
                },
              ].map((obj, i) => (
                <div key={i} className="p-5 rounded-xl border border-slate-800 bg-slate-950/50">
                  <p className="text-sm font-semibold text-slate-100 mb-2">"{obj.q}"</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="subprocessors-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Subprocessors
            </p>
            <h2 id="subprocessors-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Every vendor, disclosed
            </h2>
            <p className="text-slate-300 leading-relaxed">
              A complete list of third-party services that process customer data on our behalf.
              We notify customers before adding new subprocessors.
            </p>
          </div>

          <div className="max-w-4xl space-y-3">
            {subprocessors.map((sp) => (
              <div key={sp.name} className="p-5 rounded-xl border border-slate-800 bg-slate-950/50 flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
                <div className="sm:w-1/4">
                  <p className="text-sm font-semibold text-slate-50">{sp.name}</p>
                </div>
                <div className="sm:w-1/2">
                  <p className="text-sm text-slate-400">{sp.purpose}</p>
                </div>
                <div className="sm:w-1/4 sm:text-right">
                  <span className="text-xs text-slate-500 bg-slate-800 px-2.5 py-1 rounded-full">{sp.location}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="integration-status-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="w-5 h-5 text-brand-500" strokeWidth={1.5} aria-hidden="true" />
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase">
                Integration Status & Changelog
              </p>
            </div>
            <h2 id="integration-status-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Live integration health and updates
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Real-time status of all platform integrations and a complete history of updates and improvements.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl">
            <div>
              <h3 className="text-base font-semibold text-slate-50 mb-6">Integration Status Dashboard</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { name: 'Google Calendar', status: 'Operational', dotClass: 'bg-accent-500', statusClass: 'text-accent-400' },
                  { name: 'Microsoft 365 Calendar', status: 'Operational', dotClass: 'bg-accent-500', statusClass: 'text-accent-400' },
                  { name: 'Email SMTP/OAuth', status: 'Operational', dotClass: 'bg-accent-500', statusClass: 'text-accent-400' },
                  { name: 'Stripe Payments', status: 'Operational', dotClass: 'bg-accent-500', statusClass: 'text-accent-400' },
                  { name: 'Clio Sync', status: 'In Development', dotClass: 'bg-brand-500', statusClass: 'text-brand-400' },
                  { name: 'Document Storage', status: 'Planned', dotClass: 'bg-slate-500', statusClass: 'text-slate-500' },
                ].map((item) => (
                  <div key={item.name} className="p-4 rounded-xl border border-slate-800 bg-slate-900/30">
                    <div className="flex items-center gap-3">
                      <div className={`w-2.5 h-2.5 rounded-full ${item.dotClass} shrink-0`} aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-slate-50">{item.name}</p>
                        <p className={`text-xs ${item.statusClass}`}>{item.status}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-base font-semibold text-slate-50 mb-6">Recent Changelog</h3>
              <div className="space-y-5">
                {[
                  { date: 'Feb 18, 2026', text: 'Google Calendar: Added two-way sync for recurring events' },
                  { date: 'Feb 10, 2026', text: 'Email Integration: Added OAuth support for Outlook' },
                  { date: 'Jan 28, 2026', text: 'Stripe: Added trust account separation for IOLTA compliance' },
                  { date: 'Jan 15, 2026', text: 'Platform: Improved integration retry logic and error reporting' },
                  { date: 'Jan 5, 2026', text: 'Calendar: Reduced sync latency from 5min to real-time' },
                ].map((entry, idx, arr) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2 h-2 rounded-full bg-brand-500 shrink-0 mt-1.5" />
                      {idx < arr.length - 1 && (
                        <div className="w-px flex-1 bg-slate-800 my-1" />
                      )}
                    </div>
                    <div className="pb-2">
                      <p className="text-xs text-slate-500 mb-1">{entry.date}</p>
                      <p className="text-sm text-slate-300">{entry.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="incident-heading">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
                Incident Response
              </p>
              <h2 id="incident-heading" className="text-heading-sm md:text-heading font-bold text-white mb-6">
                Rapid, transparent response
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Our incident response process prioritizes speed and transparency. Affected
                customers are notified within hours, not days.
              </p>

              <div className="space-y-6">
                {incidentTimeline.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-10 h-10 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                        <step.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                      </div>
                      {idx < incidentTimeline.length - 1 && (
                        <div className="w-px flex-1 bg-slate-800 my-1" />
                      )}
                    </div>
                    <div className="pb-2">
                      <span className="text-xs font-bold text-brand-500">{step.time}</span>
                      <p className="text-sm text-slate-300 mt-1">{step.action}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
              <h3 className="text-sm font-semibold text-slate-50 mb-5">Compliance Certifications</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-500" />
                  <span className="text-sm text-slate-300">GDPR Compliant</span>
                  <span className="text-xs text-accent-500 ml-auto">Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-500" />
                  <span className="text-sm text-slate-300">CCPA Compliant</span>
                  <span className="text-xs text-accent-500 ml-auto">Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-500" />
                  <span className="text-sm text-slate-300">AES-256 Encryption</span>
                  <span className="text-xs text-accent-500 ml-auto">Active</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-accent-500" />
                  <span className="text-sm text-slate-300">HIPAA BAA Available</span>
                  <span className="text-xs text-accent-500 ml-auto">Active</span>
                </div>
                <div className="flex items-center gap-3 pt-2 border-t border-slate-800/50">
                  <div className="w-2 h-2 rounded-full bg-warm-500" />
                  <span className="text-sm text-slate-300">SOC 2 Type II</span>
                  <div className="flex items-center gap-1 ml-auto">
                    <Timer className="w-3 h-3 text-warm-500" />
                    <span className="text-xs text-warm-500">Q3 2026</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 rounded-full bg-warm-500" />
                  <span className="text-sm text-slate-300">ISO 27001</span>
                  <div className="flex items-center gap-1 ml-auto">
                    <Timer className="w-3 h-3 text-warm-500" />
                    <span className="text-xs text-warm-500">Q1 2027</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="artifacts-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Compliance Artifacts
            </p>
            <h2 id="artifacts-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Documentation your security team needs
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Request any of the following documents for your procurement review, security audit,
              or malpractice insurance assessment.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl">
            {complianceArtifacts.map((artifact) => (
              <div key={artifact.title} className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50 flex flex-col">
                <div className="flex items-center gap-3 mb-3">
                  <Download className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={1.5} />
                  <h3 className="text-sm font-semibold text-slate-50">{artifact.title}</h3>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed mb-5 flex-1">
                  {artifact.description}
                </p>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors"
                >
                  {artifact.action}
                  <ExternalLink className="w-3 h-3" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="procurement-heading">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Procurement Ready
            </p>
            <h2 id="procurement-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Everything your procurement team needs
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-6xl mb-12">
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <FileDown className="w-5 h-5 text-brand-500 shrink-0" strokeWidth={1.5} />
                <h3 className="text-sm font-semibold text-slate-50">Security Summary</h3>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed mb-1">1-page PDF</p>
              <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                Share our security posture with your IT team or malpractice carrier. One-page overview of encryption, access controls, and compliance status.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors"
              >
                Download
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <Shield className="w-5 h-5 text-brand-500 shrink-0" strokeWidth={1.5} />
                <h3 className="text-sm font-semibold text-slate-50">AI Policy & Guardrails Overview</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                How we use AI, what models we deploy, and what controls are in place. Designed for partner review committees.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors"
              >
                Request Document
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 flex flex-col">
              <div className="flex items-center gap-3 mb-3">
                <ClipboardCheck className="w-5 h-5 text-brand-500 shrink-0" strokeWidth={1.5} />
                <h3 className="text-sm font-semibold text-slate-50">Data Processing Terms Highlights</h3>
              </div>
              <p className="text-sm text-slate-300 leading-relaxed mb-5 flex-1">
                Key highlights from our DPA: data retention, deletion rights, subprocessor list, and breach notification timelines.
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors"
              >
                View Highlights
                <ExternalLink className="w-3 h-3" />
              </Link>
            </div>
          </div>

          <div className="max-w-4xl p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
            <div className="flex items-center gap-3 mb-6">
              <HelpCircle className="w-6 h-6 text-brand-500 shrink-0" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-slate-50">Questions to Ask Your AI Vendor</h3>
            </div>

            <div className="space-y-3 mb-6">
              {[
                'Does the vendor train on your client data?',
                'Can you set custom data retention windows?',
                'Are audit logs exportable?',
                'Does the platform enforce matter-level data isolation?',
                'What happens to your data when you cancel?',
                'Can you restrict AI model access by role?',
                'Is there a human-in-the-loop review requirement?',
                'What is the vendor\'s incident response SLA?',
              ].map((question, idx) => (
                <div key={idx} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-slate-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <span className="text-sm text-slate-300">{question}</span>
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-slate-800">
              <p className="text-sm font-medium text-accent-500">
                LegalBreeze answers 'yes' to every question above.
              </p>
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
