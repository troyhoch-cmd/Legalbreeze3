import { useState, useRef, useEffect, useId } from 'react';
import { Shield, FileText, Lock, CheckCircle2, ExternalLink, X, HelpCircle } from 'lucide-react';
import { useFocusTrap } from '../../lib/accessibility';
import { trackEvent } from '../../lib/analytics';

export type ComplianceFramework =
  | 'soc2-type2'
  | 'gdpr'
  | 'ccpa'
  | 'hipaa'
  | 'iso27001'
  | 'aba-ethics'
  | 'data-encryption'
  | 'access-controls';

interface FrameworkConfig {
  id: ComplianceFramework;
  label: string;
  shortLabel: string;
  description: string;
  scope: string;
  lastReviewed: string;
  evidenceTypes: string[];
  learnMoreUrl?: string;
  icon: typeof Shield;
}

const FRAMEWORK_CONFIGS: Record<ComplianceFramework, FrameworkConfig> = {
  'soc2-type2': {
    id: 'soc2-type2',
    label: 'SOC 2 Type II',
    shortLabel: 'SOC 2',
    description: 'Independent audit of security, availability, and confidentiality controls',
    scope: 'All production systems and data handling processes',
    lastReviewed: '2025-12-15',
    evidenceTypes: ['Audit Report Summary', 'Bridge Letter', 'Control Matrix'],
    learnMoreUrl: '/trust-center#soc2',
    icon: Shield,
  },
  'gdpr': {
    id: 'gdpr',
    label: 'GDPR Compliant',
    shortLabel: 'GDPR',
    description: 'EU General Data Protection Regulation compliance for data privacy',
    scope: 'All personal data processing for EU residents',
    lastReviewed: '2025-11-20',
    evidenceTypes: ['Data Processing Agreement', 'Privacy Impact Assessment', 'DPIA Summary'],
    learnMoreUrl: '/policies/gdpr',
    icon: Lock,
  },
  'ccpa': {
    id: 'ccpa',
    label: 'CCPA Compliant',
    shortLabel: 'CCPA',
    description: 'California Consumer Privacy Act compliance',
    scope: 'Personal information of California residents',
    lastReviewed: '2025-11-20',
    evidenceTypes: ['Privacy Notice', 'Data Inventory', 'Consumer Rights Process'],
    learnMoreUrl: '/policies/privacy',
    icon: Lock,
  },
  'hipaa': {
    id: 'hipaa',
    label: 'HIPAA Ready',
    shortLabel: 'HIPAA',
    description: 'Health Insurance Portability and Accountability Act readiness',
    scope: 'Available for healthcare clients requiring PHI handling',
    lastReviewed: '2025-10-01',
    evidenceTypes: ['BAA Template', 'Security Policies', 'Risk Assessment'],
    learnMoreUrl: '/trust-center#hipaa',
    icon: Shield,
  },
  'iso27001': {
    id: 'iso27001',
    label: 'ISO 27001 Aligned',
    shortLabel: 'ISO 27001',
    description: 'Information security management system alignment',
    scope: 'Enterprise security controls and processes',
    lastReviewed: '2025-09-15',
    evidenceTypes: ['Control Mapping', 'Security Policies', 'Risk Register'],
    learnMoreUrl: '/trust-center#iso27001',
    icon: FileText,
  },
  'aba-ethics': {
    id: 'aba-ethics',
    label: 'ABA Ethics Aligned',
    shortLabel: 'ABA Ethics',
    description: 'Designed with ABA Model Rules and ethics opinions in mind',
    scope: 'AI assistance features and attorney supervision workflows',
    lastReviewed: '2025-12-01',
    evidenceTypes: ['Ethics Opinion Summary', 'Supervision Framework', 'Disclosure Guidelines'],
    learnMoreUrl: '/ethical-ai',
    icon: CheckCircle2,
  },
  'data-encryption': {
    id: 'data-encryption',
    label: 'AES-256 Encryption',
    shortLabel: 'Encrypted',
    description: 'Data encrypted at rest and in transit using AES-256',
    scope: 'All client data, documents, and communications',
    lastReviewed: '2025-12-15',
    evidenceTypes: ['Encryption Standards Document', 'Key Management Policy'],
    learnMoreUrl: '/security#encryption',
    icon: Lock,
  },
  'access-controls': {
    id: 'access-controls',
    label: 'Role-Based Access',
    shortLabel: 'RBAC',
    description: 'Granular role-based access controls with audit logging',
    scope: 'All user authentication and authorization',
    lastReviewed: '2025-12-15',
    evidenceTypes: ['Access Control Policy', 'Audit Log Samples'],
    learnMoreUrl: '/security#access',
    icon: Shield,
  },
};

interface TrustBadgeProps {
  framework: ComplianceFramework;
  variant?: 'compact' | 'standard' | 'detailed';
  showRequestEvidence?: boolean;
  onRequestEvidence?: (framework: ComplianceFramework, evidenceTypes: string[]) => void;
  className?: string;
}

export function TrustBadge({
  framework,
  variant = 'standard',
  showRequestEvidence = true,
  onRequestEvidence,
  className = '',
}: TrustBadgeProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [showEvidenceRequest, setShowEvidenceRequest] = useState(false);
  const [selectedEvidence, setSelectedEvidence] = useState<string[]>([]);
  const [requestSubmitted, setRequestSubmitted] = useState(false);

  const modalRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipId = useId();
  const modalId = useId();

  const config = FRAMEWORK_CONFIGS[framework];
  const Icon = config.icon;

  useFocusTrap(showDetails, modalRef, () => setShowDetails(false));

  function handleBadgeClick() {
    trackEvent({
      category: 'trust',
      action: 'compliance_badge_click',
      label: framework,
    });
    setShowDetails(true);
  }

  function handleRequestEvidence() {
    trackEvent({
      category: 'trust',
      action: 'security_request',
      label: 'evidence_request_start',
      metadata: { framework },
    });
    setShowEvidenceRequest(true);
  }

  function handleSubmitRequest() {
    if (selectedEvidence.length === 0) return;

    trackEvent({
      category: 'trust',
      action: 'security_request',
      label: 'evidence_request_submit',
      metadata: { framework, evidenceTypes: selectedEvidence },
    });

    onRequestEvidence?.(framework, selectedEvidence);
    setRequestSubmitted(true);

    setTimeout(() => {
      setShowEvidenceRequest(false);
      setRequestSubmitted(false);
      setSelectedEvidence([]);
    }, 2000);
  }

  function toggleEvidenceType(type: string) {
    setSelectedEvidence(prev =>
      prev.includes(type) ? prev.filter(t => t !== type) : [...prev, type]
    );
  }

  if (variant === 'compact') {
    return (
      <button
        ref={triggerRef}
        onClick={handleBadgeClick}
        className={`inline-flex items-center gap-1 px-2 py-1 rounded bg-slate-800 border border-slate-700 text-xs text-slate-300 hover:border-slate-600 hover:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 ${className}`}
        aria-describedby={tooltipId}
      >
        <Icon className="w-3 h-3 text-accent-500" aria-hidden="true" />
        <span>{config.shortLabel}</span>
      </button>
    );
  }

  return (
    <>
      <button
        ref={triggerRef}
        onClick={handleBadgeClick}
        className={`group flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-accent-500/30 hover:bg-slate-800 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 min-h-[44px] ${className}`}
        aria-expanded={showDetails}
        aria-controls={modalId}
      >
        <div className="w-8 h-8 rounded-lg bg-accent-500/10 flex items-center justify-center shrink-0">
          <Icon className="w-4 h-4 text-accent-500" aria-hidden="true" />
        </div>
        <div className="text-left">
          <p className="text-sm font-medium text-slate-200 group-hover:text-white transition-colors">
            {config.label}
          </p>
          {variant === 'detailed' && (
            <p className="text-xs text-slate-500">{config.scope}</p>
          )}
        </div>
        <HelpCircle className="w-4 h-4 text-slate-500 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" aria-hidden="true" />
      </button>

      {showDetails && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby={`${modalId}-title`}
          onClick={() => setShowDetails(false)}
        >
          <div
            ref={modalRef}
            id={modalId}
            className="w-full max-w-md bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-5 border-b border-slate-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-accent-500" aria-hidden="true" />
                </div>
                <div>
                  <h3 id={`${modalId}-title`} className="text-lg font-semibold text-slate-50" data-autofocus tabIndex={-1}>
                    {config.label}
                  </h3>
                  <p className="text-xs text-slate-500">
                    Last reviewed: {new Date(config.lastReviewed).toLocaleDateString()}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setShowDetails(false)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <p className="text-sm text-slate-300">{config.description}</p>
              </div>

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Scope</p>
                <p className="text-sm text-slate-400">{config.scope}</p>
              </div>

              {!showEvidenceRequest ? (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Available Evidence
                  </p>
                  <ul className="space-y-1">
                    {config.evidenceTypes.map((type) => (
                      <li key={type} className="flex items-center gap-2 text-sm text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" aria-hidden="true" />
                        {type}
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                    Select Evidence to Request
                  </p>
                  {requestSubmitted ? (
                    <div className="flex items-center gap-2 p-3 rounded-lg bg-accent-500/10 border border-accent-500/20">
                      <CheckCircle2 className="w-5 h-5 text-accent-500" aria-hidden="true" />
                      <p className="text-sm text-accent-400">Request submitted! We'll be in touch shortly.</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      {config.evidenceTypes.map((type) => (
                        <label
                          key={type}
                          className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors"
                        >
                          <input
                            type="checkbox"
                            checked={selectedEvidence.includes(type)}
                            onChange={() => toggleEvidenceType(type)}
                            className="w-4 h-4 rounded border-slate-600 bg-slate-800 text-brand-500 focus:ring-brand-500/50"
                          />
                          <span className="text-sm text-slate-300">{type}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="p-5 border-t border-slate-800 flex flex-col xs:flex-row gap-2">
              {showRequestEvidence && !showEvidenceRequest && (
                <button
                  onClick={handleRequestEvidence}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-brand-500 text-white hover:bg-brand-600 transition-colors min-h-[44px]"
                >
                  Request Evidence
                </button>
              )}
              {showEvidenceRequest && !requestSubmitted && (
                <button
                  onClick={handleSubmitRequest}
                  disabled={selectedEvidence.length === 0}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors min-h-[44px]"
                >
                  Submit Request ({selectedEvidence.length})
                </button>
              )}
              {config.learnMoreUrl && (
                <a
                  href={config.learnMoreUrl}
                  className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-700 text-slate-300 hover:bg-slate-800 transition-colors min-h-[44px]"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  Learn More
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
}

interface TrustBadgeGroupProps {
  frameworks: ComplianceFramework[];
  variant?: 'compact' | 'standard';
  maxVisible?: number;
  onRequestEvidence?: (framework: ComplianceFramework, evidenceTypes: string[]) => void;
  className?: string;
}

export function TrustBadgeGroup({
  frameworks,
  variant = 'compact',
  maxVisible = 4,
  onRequestEvidence,
  className = '',
}: TrustBadgeGroupProps) {
  const visibleFrameworks = frameworks.slice(0, maxVisible);
  const hiddenCount = frameworks.length - maxVisible;

  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`} role="list" aria-label="Compliance certifications">
      {visibleFrameworks.map((framework) => (
        <div key={framework} role="listitem">
          <TrustBadge
            framework={framework}
            variant={variant}
            showRequestEvidence={variant === 'standard'}
            onRequestEvidence={onRequestEvidence}
          />
        </div>
      ))}
      {hiddenCount > 0 && (
        <span className="text-xs text-slate-500">+{hiddenCount} more</span>
      )}
    </div>
  );
}

export { FRAMEWORK_CONFIGS };
export type { FrameworkConfig };
