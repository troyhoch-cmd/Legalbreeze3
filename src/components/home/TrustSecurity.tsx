import { useState, useEffect, useRef, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Shield, Lock, Server, Eye, Award, FileCheck, ArrowRight,
  Search, Globe, ToggleLeft, CheckCircle2, Calendar, FileText,
  ExternalLink, X, Send, Building2, Mail
} from 'lucide-react';
import { trackSecurityRequest, trackComplianceBadgeClick } from '../../lib/analytics';

interface ComplianceBadge {
  id: string;
  icon: typeof Lock;
  label: string;
  status: string;
  scope: string;
  lastReviewed?: string;
  coveredServices: string[];
  documentationUrl?: string;
}

const certifiedToday: ComplianceBadge[] = [
  {
    id: 'gdpr',
    icon: Lock,
    label: 'GDPR',
    status: 'Compliant',
    scope: 'All EU user data processing',
    lastReviewed: 'March 2026',
    coveredServices: ['Document storage', 'User authentication', 'AI processing', 'Analytics'],
    documentationUrl: '/policies/gdpr',
  },
  {
    id: 'aes256',
    icon: Server,
    label: 'AES-256',
    status: 'Active',
    scope: 'Data at rest and in transit',
    lastReviewed: 'February 2026',
    coveredServices: ['Document storage', 'Database encryption', 'API communications', 'File transfers'],
  },
  {
    id: 'ccpa',
    icon: Eye,
    label: 'CCPA',
    status: 'Compliant',
    scope: 'California resident data rights',
    lastReviewed: 'March 2026',
    coveredServices: ['User data handling', 'Data deletion', 'Opt-out mechanisms', 'Privacy disclosures'],
    documentationUrl: '/policies/privacy',
  },
  {
    id: 'hipaa',
    icon: FileCheck,
    label: 'HIPAA',
    status: 'BAA Available',
    scope: 'Healthcare data (with BAA)',
    lastReviewed: 'January 2026',
    coveredServices: ['PHI processing', 'Secure document handling', 'Access controls', 'Audit logging'],
  },
];

interface RoadmapItem {
  icon: typeof Shield;
  label: string;
  status: string;
  description: string;
}

const roadmap: RoadmapItem[] = [
  {
    icon: Shield,
    label: 'SOC 2 Type II',
    status: 'Q3 2026',
    description: 'Independent audit of security controls',
  },
  {
    icon: Award,
    label: 'ISO 27001',
    status: 'Q1 2027',
    description: 'Information security management certification',
  },
];

const aiControls = [
  { icon: Search, label: 'Citations & source links on every response' },
  { icon: Globe, label: 'Jurisdiction filter for research outputs' },
  { icon: ToggleLeft, label: 'Client-safe mode blocks speculative language' },
  { icon: Shield, label: 'Required citation mode for research' },
];

const securityFeatures = [
  'End-to-end encryption for all data in transit and at rest',
  'Never trains on customer documents, prompts, or outputs',
  'Role-based access controls with full audit logging',
  'Multi-tenancy with firm-level data isolation',
  'Matter-scoped knowledge boundaries',
];

function useFocusTrap(isActive: boolean, containerRef: React.RefObject<HTMLDivElement>) {
  useEffect(() => {
    if (!isActive || !containerRef.current) return;

    const container = containerRef.current;
    const focusableElements = container.querySelectorAll<HTMLElement>(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    firstElement?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      if (e.shiftKey) {
        if (document.activeElement === firstElement) {
          e.preventDefault();
          lastElement?.focus();
        }
      } else {
        if (document.activeElement === lastElement) {
          e.preventDefault();
          firstElement?.focus();
        }
      }
    };

    container.addEventListener('keydown', handleKeyDown);
    return () => container.removeEventListener('keydown', handleKeyDown);
  }, [isActive, containerRef]);
}

export default function TrustSecurity() {
  const [selectedBadge, setSelectedBadge] = useState<ComplianceBadge | null>(null);
  const [showSecurityRequest, setShowSecurityRequest] = useState(false);
  const [requestEmail, setRequestEmail] = useState('');
  const [requestFirm, setRequestFirm] = useState('');
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const badgeModalRef = useRef<HTMLDivElement>(null);
  const securityModalRef = useRef<HTMLDivElement>(null);

  useFocusTrap(!!selectedBadge, badgeModalRef);
  useFocusTrap(showSecurityRequest, securityModalRef);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (showSecurityRequest) {
          setShowSecurityRequest(false);
        } else if (selectedBadge) {
          setSelectedBadge(null);
        }
      }
    };

    if (selectedBadge || showSecurityRequest) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = '';
    };
  }, [selectedBadge, showSecurityRequest]);

  useEffect(() => {
    if (!selectedBadge && !showSecurityRequest && triggerRef.current) {
      triggerRef.current.focus();
    }
  }, [selectedBadge, showSecurityRequest]);

  const handleBadgeClick = useCallback((badge: ComplianceBadge, buttonRef: HTMLButtonElement) => {
    trackComplianceBadgeClick(badge.label);
    triggerRef.current = buttonRef;
    setSelectedBadge(badge);
  }, []);

  const handleSecurityRequest = async (e: React.FormEvent) => {
    e.preventDefault();
    trackSecurityRequest('security_package', selectedBadge?.label);
    setRequestSubmitted(true);
    setTimeout(() => {
      setShowSecurityRequest(false);
      setRequestSubmitted(false);
      setRequestEmail('');
      setRequestFirm('');
    }, 3000);
  };

  const openSecurityRequestModal = useCallback((buttonRef?: HTMLButtonElement) => {
    trackSecurityRequest('modal_open');
    if (buttonRef) triggerRef.current = buttonRef;
    setShowSecurityRequest(true);
  }, []);

  const closeBadgeModal = useCallback(() => {
    setSelectedBadge(null);
  }, []);

  const closeSecurityModal = useCallback(() => {
    setShowSecurityRequest(false);
  }, []);

  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="trust-heading">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          <div>
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Security & Compliance
            </p>
            <h2 id="trust-heading" className="text-heading-sm md:text-heading font-bold text-white mb-6">
              Legal-grade security from day one
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              LegalBreeze was architected from the ground up for attorney-client privilege
              protection. Your client data never leaves your control.
            </p>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-accent-500/5 border border-accent-500/15 mb-8">
              <div className="w-2 h-2 rounded-full bg-accent-500 shrink-0" aria-hidden="true" />
              <p className="text-sm font-semibold text-accent-400">
                No training on customer data. Ever.
              </p>
              <Link to="/trust-center" className="ml-auto text-xs text-slate-500 hover:text-slate-300 transition-colors whitespace-nowrap focus:outline-none focus:ring-2 focus:ring-brand-500/50 rounded">
                See Trust Center
              </Link>
            </div>

            <ul className="space-y-3 mb-8" aria-label="Security features">
              {securityFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <CheckCircle2 className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-sm text-slate-300">{feature}</span>
                </li>
              ))}
            </ul>

            <h3 className="text-sm font-semibold text-slate-50 mb-4">AI Output Controls</h3>
            <ul className="space-y-2.5 mb-8" aria-label="AI output controls">
              {aiControls.map((ctrl) => (
                <li key={ctrl.label} className="flex items-center gap-3">
                  <ctrl.icon className="w-4 h-4 text-brand-400 shrink-0" strokeWidth={1.5} aria-hidden="true" />
                  <span className="text-sm text-slate-400">{ctrl.label}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3">
              <Link to="/security" className="btn-primary text-sm px-6 py-3 gap-2 focus:outline-none focus:ring-2 focus:ring-brand-500/50">
                Security Details
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <button
                onClick={(e) => openSecurityRequestModal(e.currentTarget)}
                className="btn-outline text-sm px-6 py-3 gap-2 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              >
                <FileText className="w-4 h-4" aria-hidden="true" />
                Request Security Package
              </button>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-accent-500" aria-hidden="true" />
                  <h3 className="text-sm font-semibold text-slate-50">Certified & Available Today</h3>
                </div>
                <button
                  onClick={(e) => openSecurityRequestModal(e.currentTarget)}
                  className="text-xs text-brand-400 hover:text-brand-300 transition-colors flex items-center gap-1 focus:outline-none focus:ring-2 focus:ring-brand-500/50 rounded"
                >
                  Request docs
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </button>
              </div>
              <div className="grid grid-cols-2 gap-3" role="list" aria-label="Compliance certifications">
                {certifiedToday.map((cert) => (
                  <button
                    key={cert.id}
                    onClick={(e) => handleBadgeClick(cert, e.currentTarget)}
                    className="flex flex-col items-center text-center p-4 sm:p-5 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-600 hover:bg-slate-900/50 transition-all duration-300 group focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                    aria-label={`${cert.label}: ${cert.status}. ${cert.scope}. Click for details.`}
                  >
                    <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center mb-3 group-hover:bg-accent-500/20 group-focus:bg-accent-500/20 transition-colors">
                      <cert.icon className="w-5 h-5 text-accent-500" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-slate-50">{cert.label}</p>
                    <p className="text-xs font-medium text-accent-500">{cert.status}</p>
                    <p className="text-xs text-slate-500 mt-1 line-clamp-1">{cert.scope}</p>
                    {cert.lastReviewed && (
                      <p className="text-xs text-slate-600 mt-1 flex items-center gap-1">
                        <Calendar className="w-3 h-3" aria-hidden="true" />
                        <span>Reviewed {cert.lastReviewed}</span>
                      </p>
                    )}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="w-2 h-2 rounded-full bg-warm-500" aria-hidden="true" />
                <h3 className="text-sm font-semibold text-slate-50">Roadmap</h3>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {roadmap.map((cert) => (
                  <div
                    key={cert.label}
                    className="flex flex-col items-center text-center p-4 sm:p-5 rounded-2xl border border-dashed border-slate-800 bg-slate-900/30"
                  >
                    <div className="w-10 h-10 rounded-xl bg-warm-500/10 flex items-center justify-center mb-3">
                      <cert.icon className="w-5 h-5 text-warm-500" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <p className="text-sm font-semibold text-slate-50">{cert.label}</p>
                    <p className="text-xs font-medium text-warm-500">Target: {cert.status}</p>
                    <p className="text-xs text-slate-500 mt-1">{cert.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/30">
              <p className="text-xs text-slate-500 leading-relaxed">
                Compliance certifications apply to specified services and data flows only.
                For detailed scope information and supporting documentation, please request
                our security package or contact our security team.
              </p>
            </div>
          </div>
        </div>
      </div>

      {selectedBadge && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="badge-modal-title"
          onClick={closeBadgeModal}
        >
          <div
            ref={badgeModalRef}
            className="w-full max-w-lg bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <selectedBadge.icon className="w-5 h-5 text-accent-500" strokeWidth={1.5} aria-hidden="true" />
                </div>
                <div>
                  <h3 id="badge-modal-title" className="text-lg font-semibold text-slate-50">{selectedBadge.label}</h3>
                  <p className="text-sm text-accent-500">{selectedBadge.status}</p>
                </div>
              </div>
              <button
                onClick={closeBadgeModal}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2" id="scope-label">Scope</p>
                <p className="text-sm text-slate-300" aria-labelledby="scope-label">{selectedBadge.scope}</p>
              </div>

              {selectedBadge.lastReviewed && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2" id="reviewed-label">Last Reviewed</p>
                  <p className="text-sm text-slate-300 flex items-center gap-2" aria-labelledby="reviewed-label">
                    <Calendar className="w-4 h-4 text-slate-500" aria-hidden="true" />
                    {selectedBadge.lastReviewed}
                  </p>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2" id="services-label">Covered Services</p>
                <ul className="space-y-1.5" aria-labelledby="services-label">
                  {selectedBadge.coveredServices.map((service) => (
                    <li key={service} className="flex items-center gap-2 text-sm text-slate-300">
                      <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" aria-hidden="true" />
                      {service}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-slate-800 flex flex-wrap gap-3">
                {selectedBadge.documentationUrl && (
                  <Link
                    to={selectedBadge.documentationUrl}
                    className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium text-brand-400 hover:text-brand-300 hover:bg-brand-500/5 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  >
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    View Policy
                  </Link>
                )}
                <button
                  onClick={() => {
                    closeBadgeModal();
                    setTimeout(() => openSecurityRequestModal(), 100);
                  }}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-brand-500 text-white hover:bg-brand-600 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  <FileText className="w-4 h-4" aria-hidden="true" />
                  Request Documentation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {showSecurityRequest && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="security-modal-title"
          onClick={closeSecurityModal}
        >
          <div
            ref={securityModalRef}
            className="w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div>
                <h3 id="security-modal-title" className="text-lg font-semibold text-slate-50">Request Security Package</h3>
                <p className="text-sm text-slate-400 mt-1">Get our complete security documentation</p>
              </div>
              <button
                onClick={closeSecurityModal}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {requestSubmitted ? (
              <div className="p-8 text-center" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-full bg-accent-500/10 flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6 text-accent-500" aria-hidden="true" />
                </div>
                <h4 className="text-lg font-semibold text-slate-50 mb-2">Request Submitted</h4>
                <p className="text-sm text-slate-400">
                  Our security team will send the documentation within 1 business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSecurityRequest} className="p-5 space-y-4">
                <div>
                  <label htmlFor="request-email" className="block text-sm font-medium text-slate-300 mb-1.5">
                    Work Email
                  </label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" aria-hidden="true" />
                    <input
                      id="request-email"
                      type="email"
                      required
                      autoComplete="email"
                      value={requestEmail}
                      onChange={(e) => setRequestEmail(e.target.value)}
                      placeholder="you@lawfirm.com"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="request-firm" className="block text-sm font-medium text-slate-300 mb-1.5">
                    Firm / Organization
                  </label>
                  <div className="relative">
                    <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" aria-hidden="true" />
                    <input
                      id="request-firm"
                      type="text"
                      required
                      autoComplete="organization"
                      value={requestFirm}
                      onChange={(e) => setRequestFirm(e.target.value)}
                      placeholder="Smith & Associates LLP"
                      className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-slate-700 bg-slate-800 text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
                    />
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                  <p className="text-xs font-medium text-slate-400 mb-2">Package includes:</p>
                  <ul className="space-y-1" aria-label="Security package contents">
                    {['SOC 2 readiness report', 'Penetration test summary', 'Data processing agreement', 'Compliance questionnaire responses'].map((item) => (
                      <li key={item} className="flex items-center gap-2 text-xs text-slate-500">
                        <CheckCircle2 className="w-3 h-3 text-accent-500" aria-hidden="true" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-lg text-sm font-semibold bg-brand-500 text-white hover:bg-brand-600 transition-colors focus:outline-none focus:ring-2 focus:ring-white/50"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  Request Security Package
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
