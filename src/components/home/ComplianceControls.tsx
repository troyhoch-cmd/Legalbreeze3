import { Link } from 'react-router-dom';
import {
  Shield, Lock, Eye, Database, Users, Clock, FileText,
  Server, Globe, AlertTriangle, CheckCircle2, ArrowRight, Key
} from 'lucide-react';

const controlCategories = [
  {
    title: 'Data Security',
    icon: Lock,
    controls: [
      { label: 'AES-256 encryption at rest', status: 'active' },
      { label: 'TLS 1.3 encryption in transit', status: 'active' },
      { label: 'SOC 2 Type II in progress', status: 'planned' },
      { label: 'Annual penetration testing', status: 'active' },
    ],
  },
  {
    title: 'Access Controls',
    icon: Users,
    controls: [
      { label: 'Role-based access control (RBAC)', status: 'active' },
      { label: 'SSO via SAML 2.0 / OIDC', status: 'active' },
      { label: 'MFA enforcement options', status: 'active' },
      { label: 'IP allowlisting available', status: 'active' },
    ],
  },
  {
    title: 'Audit & Monitoring',
    icon: Eye,
    controls: [
      { label: 'Comprehensive audit logs', status: 'active' },
      { label: 'Real-time usage analytics', status: 'active' },
      { label: 'Admin activity tracking', status: 'active' },
      { label: 'Export logs for compliance', status: 'active' },
    ],
  },
  {
    title: 'Data Governance',
    icon: Database,
    controls: [
      { label: 'Configurable retention policies', status: 'active' },
      { label: 'Right to deletion (GDPR Art. 17)', status: 'active' },
      { label: 'Data portability on request', status: 'active' },
      { label: 'Matter-level data isolation', status: 'active' },
    ],
  },
];

const complianceDocs = [
  { name: 'Data Processing Agreement (DPA)', desc: 'GDPR-compliant terms', icon: FileText, href: '/security#docs' },
  { name: 'Subprocessor List', desc: 'AWS, OpenAI (no training)', icon: Server, href: '/trust-center#subprocessors' },
  { name: 'Data Residency Options', desc: 'US default, EU available', icon: Globe, href: '/trust-center#residency' },
  { name: 'Incident Response Policy', desc: '24-hour notification SLA', icon: AlertTriangle, href: '/trust-center#incident' },
  { name: 'Security Questionnaire', desc: 'Pre-filled SIG Lite available', icon: Shield, href: '/security#questionnaire' },
  { name: 'API & Integration Security', desc: 'OAuth 2.0, encrypted tokens', icon: Key, href: '/security#api' },
];

const complianceFrameworks = [
  { name: 'GDPR', status: 'Compliant' },
  { name: 'CCPA', status: 'Compliant' },
  { name: 'HIPAA', status: 'BAA available' },
  { name: 'SOC 2 Type II', status: 'In progress' },
];

export default function ComplianceControls() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="compliance-heading">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Compliance & Controls
          </p>
          <h2 id="compliance-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
            Enterprise-ready security for legal workflows
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Built with the controls legal teams and IT security require. Request full documentation under NDA.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mb-12">
          {controlCategories.map((cat) => (
            <div key={cat.title} className="p-5 rounded-2xl border border-slate-800 bg-slate-900/30">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                  <cat.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-white">{cat.title}</h3>
              </div>
              <div className="space-y-2">
                {cat.controls.map((ctrl) => (
                  <div key={ctrl.label} className="flex items-start gap-2">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        ctrl.status === 'active' ? 'text-accent-500' : 'text-slate-600'
                      }`}
                      strokeWidth={2}
                    />
                    <span className="text-sm text-slate-300">
                      {ctrl.label}
                      {ctrl.status === 'planned' && (
                        <span className="ml-1.5 text-xs text-slate-500">(Q2 2025)</span>
                      )}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
            <p className="text-sm font-semibold text-slate-100 mb-4">Security & Compliance Documentation</p>
            <div className="grid sm:grid-cols-2 gap-3">
              {complianceDocs.map((doc) => (
                <Link
                  key={doc.name}
                  to={doc.href}
                  className="group flex items-start gap-3 p-3 rounded-xl bg-slate-950/50 hover:bg-slate-800/50 transition-colors"
                >
                  <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 transition-colors">
                    <doc.icon className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">{doc.name}</p>
                    <p className="text-xs text-slate-500">{doc.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
            <p className="text-sm font-semibold text-slate-100 mb-4">Compliance Frameworks</p>
            <div className="grid grid-cols-2 gap-4 mb-6">
              {complianceFrameworks.map((fw) => (
                <div key={fw.name} className="flex items-center justify-between p-3 rounded-xl bg-slate-950/50">
                  <span className="text-sm font-medium text-slate-200">{fw.name}</span>
                  <span className={`text-xs px-2 py-0.5 rounded-full ${
                    fw.status === 'Compliant'
                      ? 'bg-accent-500/10 text-accent-400 border border-accent-500/20'
                      : fw.status === 'BAA available'
                      ? 'bg-brand-500/10 text-brand-400 border border-brand-500/20'
                      : 'bg-slate-800 text-slate-400 border border-slate-700'
                  }`}>
                    {fw.status}
                  </span>
                </div>
              ))}
            </div>
            <div className="pt-4 border-t border-slate-800">
              <p className="text-sm text-slate-400 mb-4">
                Need security documentation for your procurement process?
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  className="btn-primary text-sm px-5 py-2.5 gap-2"
                >
                  Request Security Package
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/trust-center"
                  className="btn-outline text-sm px-5 py-2.5"
                >
                  Visit Trust Center
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
