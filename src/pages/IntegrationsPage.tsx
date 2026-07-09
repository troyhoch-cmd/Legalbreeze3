import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight, ArrowLeftRight, ArrowLeft, Calendar, Mail, CreditCard,
  Code, Download, Link2, Workflow, MessagesSquare, FileText, Globe,
  PenTool, Folder, Clock, Zap, Shield, Lock, Eye, CheckCircle2, Bell
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

type SyncDirection = 'two-way' | 'one-way-import' | 'one-way-export';
type SyncFrequency = 'real-time' | 'scheduled' | 'on-demand';
type IntegrationStatus = 'live' | 'beta' | 'manual-import' | 'roadmap';

interface Integration {
  icon: React.ElementType;
  name: string;
  status: IntegrationStatus;
  syncDirection: SyncDirection;
  syncFrequency: SyncFrequency;
  objectsSynced: string[];
  currentCapability?: string;
  worksWith: string;
}

interface Category {
  id: string;
  title: string;
  integrations: Integration[];
}

const categories: Category[] = [
  {
    id: 'practice-management',
    title: 'Practice Management',
    integrations: [
      {
        icon: FileText,
        name: 'Clio',
        status: 'manual-import',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Matters', 'Contacts'],
        currentCapability: 'CSV import available now. Full API integration on roadmap.',
        worksWith: 'Import your Clio data via CSV export, then use LegalBreeze AI on top',
      },
      {
        icon: FileText,
        name: 'MyCase',
        status: 'manual-import',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Matters', 'Contacts'],
        currentCapability: 'CSV import available now. Full API integration on roadmap.',
        worksWith: 'Use LegalBreeze AI alongside your existing MyCase workflows',
      },
      {
        icon: FileText,
        name: 'PracticePanther',
        status: 'manual-import',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Matters', 'Contacts'],
        currentCapability: 'CSV import available now. Full API integration on roadmap.',
        worksWith: 'Import data from PracticePanther and access AI-powered workflows',
      },
    ],
  },
  {
    id: 'email-calendar',
    title: 'Email & Calendar',
    integrations: [
      {
        icon: Calendar,
        name: 'Google Calendar',
        status: 'live',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Appointments', 'Court Dates', 'Deadlines'],
        worksWith: 'Works with your existing booking links and conflict detection',
      },
      {
        icon: Calendar,
        name: 'Microsoft 365 Calendar',
        status: 'live',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Events', 'Reminders', 'Scheduling Links'],
        worksWith: 'Full Outlook and Teams integration for Microsoft ecosystem firms',
      },
      {
        icon: Mail,
        name: 'Email SMTP/OAuth',
        status: 'live',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Client Communications', 'Audit Logs'],
        worksWith: 'Send through your own domain with Gmail and Outlook OAuth support',
      },
    ],
  },
  {
    id: 'esign',
    title: 'E-sign',
    integrations: [
      {
        icon: PenTool,
        name: 'DocuSign',
        status: 'roadmap',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Signature Requests', 'Completed Documents', 'Status Updates'],
        currentCapability: 'Manual upload of signed documents available now.',
        worksWith: 'Automate retainer and engagement letter workflows',
      },
      {
        icon: PenTool,
        name: 'HelloSign',
        status: 'roadmap',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Signature Requests', 'Signed Documents'],
        currentCapability: 'Manual upload of signed documents available now.',
        worksWith: 'Streamline client onboarding with automated signature collection',
      },
    ],
  },
  {
    id: 'payments',
    title: 'Payments',
    integrations: [
      {
        icon: CreditCard,
        name: 'Stripe',
        status: 'live',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Invoices', 'Payments', 'Refunds', 'Payment Methods'],
        worksWith: 'Accept cards and ACH with automated invoicing and trust account separation',
      },
    ],
  },
  {
    id: 'document-storage',
    title: 'Document Storage',
    integrations: [
      {
        icon: Folder,
        name: 'Google Drive',
        status: 'roadmap',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Documents', 'Folders', 'Permissions'],
        currentCapability: 'Manual upload to LegalBreeze document vault available now.',
        worksWith: 'Keep documents in Drive while accessing AI-powered search and analysis',
      },
      {
        icon: Folder,
        name: 'OneDrive/SharePoint',
        status: 'roadmap',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Documents', 'Libraries', 'Access Controls'],
        currentCapability: 'Manual upload to LegalBreeze document vault available now.',
        worksWith: 'Microsoft 365 document workflows with LegalBreeze AI capabilities',
      },
    ],
  },
  {
    id: 'forms-intake',
    title: 'Forms & Intake',
    integrations: [
      {
        icon: Globe,
        name: 'Web Intake Embed',
        status: 'beta',
        syncDirection: 'one-way-import',
        syncFrequency: 'real-time',
        objectsSynced: ['Lead Information', 'Form Submissions', 'Attachments'],
        currentCapability: 'Shareable intake form links available. Embed widget in beta.',
        worksWith: 'Embed forms on your website for automatic lead capture in dashboard',
      },
    ],
  },
];

const dataFeatures = [
  { icon: Code, title: 'API Access', text: 'RESTful API for custom integrations and workflow automation. Available on Firm plans.' },
  { icon: Link2, title: 'Webhook Support', text: 'Real-time event notifications for new leads, document uploads, payment receipts, and more.' },
  { icon: Download, title: 'Full Data Export', text: 'Export all your data in standard formats (CSV, JSON) at any time. No vendor lock-in.' },
  { icon: Workflow, title: 'Zapier (Planned)', text: 'Connect LegalBreeze to 5,000+ apps through Zapier for no-code automation.' },
];

const governanceFeatures = [
  {
    icon: Shield,
    title: 'Matter-Level Isolation',
    text: 'Every integration respects matter boundaries. Data from one matter is never accessible through another, even within the same external system.',
  },
  {
    icon: Lock,
    title: 'Least-Privilege Token Scopes',
    text: 'Each connection requests only the minimum permissions needed. Admins review and approve scopes before any data flows.',
  },
  {
    icon: Eye,
    title: 'Full Audit Trail',
    text: 'Every sync event, connection change, and data access is logged with who, what, when, and which matter. Exportable for compliance.',
  },
  {
    icon: CheckCircle2,
    title: 'Admin-Only Connection Control',
    text: 'Only workspace admins can establish, modify, or revoke integration connections. Role-based access governs who sees synced data.',
  },
];

const getSyncIcon = (direction: SyncDirection) => {
  switch (direction) {
    case 'two-way':
      return ArrowLeftRight;
    case 'one-way-import':
      return ArrowRight;
    case 'one-way-export':
      return ArrowLeft;
  }
};

const getSyncDirectionLabel = (direction: SyncDirection) => {
  switch (direction) {
    case 'two-way':
      return 'Two-way sync';
    case 'one-way-import':
      return 'One-way import';
    case 'one-way-export':
      return 'One-way export';
  }
};

const getSyncFrequencyLabel = (frequency: SyncFrequency) => {
  switch (frequency) {
    case 'real-time':
      return 'Real-time';
    case 'scheduled':
      return 'Scheduled (every 15min)';
    case 'on-demand':
      return 'On-demand';
  }
};

const getStatusBadgeClass = (status: IntegrationStatus) => {
  switch (status) {
    case 'live':
      return 'text-accent-500 bg-accent-500/10 border border-accent-500/20';
    case 'beta':
      return 'text-brand-400 bg-brand-500/10 border border-brand-500/20';
    case 'manual-import':
      return 'text-sky-400 bg-sky-500/10 border border-sky-500/20';
    case 'roadmap':
      return 'text-slate-400 bg-slate-500/10 border border-slate-500/20';
  }
};

const getStatusLabel = (status: IntegrationStatus) => {
  switch (status) {
    case 'live':
      return 'Live';
    case 'beta':
      return 'Beta';
    case 'manual-import':
      return 'Manual Import';
    case 'roadmap':
      return 'Roadmap';
  }
};

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const scrollToCategory = (categoryId: string) => {
    const element = document.getElementById(categoryId);
    if (element) {
      const offset = 140;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth',
      });
      setActiveCategory(categoryId);
    }
  };

  const liveCount = categories.reduce(
    (sum, cat) => sum + cat.integrations.filter((i) => i.status === 'live').length,
    0
  );
  const betaCount = categories.reduce(
    (sum, cat) => sum + cat.integrations.filter((i) => i.status === 'beta').length,
    0
  );
  const manualCount = categories.reduce(
    (sum, cat) => sum + cat.integrations.filter((i) => i.status === 'manual-import').length,
    0
  );
  const roadmapCount = categories.reduce(
    (sum, cat) => sum + cat.integrations.filter((i) => i.status === 'roadmap').length,
    0
  );

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Integrations
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              Fits into your stack — no rip and replace.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-4">
              Use LegalBreeze alongside your practice management and document tools. Start
              with the workflows that create immediate ROI, then expand integrations as needed.
            </p>
            <p className="text-base text-slate-400 leading-relaxed mb-8">
              No migration headaches. No retraining on a new PMS. Connect your existing tools,
              add AI intelligence, and start seeing results the same day.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline text-sm px-8 py-3.5">
                Request an Integration
              </Link>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Built for 5–25 attorney firms. Kickoff call included. No obligation.
            </p>
            <p className="text-xs text-slate-500 mb-8">
              Add AI without changing your system of record — and without training on your data.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent-500/10 border border-accent-500/20">
                <span className="text-xl font-extrabold text-accent-400">{liveCount}</span>
                <span className="text-sm text-accent-400/80">Live</span>
              </div>
              {betaCount > 0 && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-500/10 border border-brand-500/20">
                  <span className="text-xl font-extrabold text-brand-400">{betaCount}</span>
                  <span className="text-sm text-brand-400/80">Beta</span>
                </div>
              )}
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
                <span className="text-xl font-extrabold text-sky-400">{manualCount}</span>
                <span className="text-sm text-sky-400/80">Manual Import</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700">
                <span className="text-xl font-extrabold text-slate-300">{roadmapCount}</span>
                <span className="text-sm text-slate-400">Roadmap</span>
              </div>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-brand-500/20 bg-brand-500/5">
              <span className="text-sm text-slate-300">
                <span className="text-white font-semibold">Augment, never replace.</span>{' '}
                Keep Clio. Keep Outlook. Keep DocuSign. Add AI intelligence on top.
              </span>
            </div>
          </div>
        </div>
      </section>

      <nav
        className="py-4 bg-slate-900/80 border-y border-slate-800/50 sticky top-16 md:top-20 z-40 backdrop-blur-xl"
        aria-label="Integration categories"
      >
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 flex-wrap justify-center">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => scrollToCategory(category.id)}
                className={`px-4 py-2 rounded-lg border transition-all duration-200 text-sm font-medium min-h-[44px] ${
                  activeCategory === category.id
                    ? 'border-brand-500 bg-brand-500/10 text-brand-400'
                    : 'border-slate-700 bg-slate-800/50 text-slate-300 hover:border-slate-600 hover:text-slate-100'
                }`}
                aria-current={activeCategory === category.id ? 'true' : undefined}
              >
                {category.title}
                <span className="ml-1.5 text-xs text-slate-500">
                  ({category.integrations.length})
                </span>
              </button>
            ))}
          </div>
        </div>
      </nav>

      {categories.map((category) => (
        <section
          key={category.id}
          id={category.id}
          className="section-padding bg-slate-950 border-t border-slate-800/50"
          aria-labelledby={`heading-${category.id}`}
        >
          <div className="container-max mx-auto">
            <div className="max-w-2xl mb-12">
              <h2
                id={`heading-${category.id}`}
                className="text-heading-sm md:text-heading font-bold text-white mb-2"
              >
                {category.title}
              </h2>
            </div>
            <div className="grid md:grid-cols-2 gap-6">
              {category.integrations.map((integration) => {
                const SyncIcon = getSyncIcon(integration.syncDirection);
                return (
                  <div
                    key={integration.name}
                    className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50 transition-all duration-300"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-800 group-hover:bg-slate-700/80 flex items-center justify-center transition-colors">
                          <integration.icon
                            className="w-5 h-5 text-brand-500"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="text-base font-semibold text-slate-50">
                          {integration.name}
                        </h3>
                      </div>
                      <span
                        className={`text-xs font-medium px-2.5 py-1 rounded-full ${getStatusBadgeClass(integration.status)}`}
                        role="status"
                      >
                        {getStatusLabel(integration.status)}
                      </span>
                    </div>

                    <div className="space-y-3 mb-4">
                      <div className="flex items-center gap-2 text-sm">
                        <SyncIcon
                          className="w-4 h-4 text-slate-400"
                          strokeWidth={1.5}
                          aria-hidden="true"
                        />
                        <span className="text-slate-300 font-medium">
                          {getSyncDirectionLabel(integration.syncDirection)}
                        </span>
                      </div>

                      <div className="flex items-center gap-2 text-sm">
                        {integration.syncFrequency === 'real-time' ? (
                          <Zap className="w-4 h-4 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
                        ) : (
                          <Clock className="w-4 h-4 text-slate-400" strokeWidth={1.5} aria-hidden="true" />
                        )}
                        <span className="text-slate-300">
                          {getSyncFrequencyLabel(integration.syncFrequency)}
                        </span>
                      </div>

                      <div className="text-sm">
                        <span className="text-slate-500 text-xs font-medium uppercase tracking-wider">
                          Objects synced
                        </span>
                        <div className="flex flex-wrap gap-1.5 mt-1.5">
                          {integration.objectsSynced.map((obj) => (
                            <span
                              key={obj}
                              className="text-xs bg-slate-800 text-slate-300 px-2 py-0.5 rounded"
                            >
                              {obj}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>

                    {integration.currentCapability && (
                      <p className="text-xs text-sky-400/90 mb-3 pb-3 border-b border-slate-800">
                        {integration.currentCapability}
                      </p>
                    )}

                    <p className="text-xs text-brand-400 font-medium mb-4">
                      {integration.worksWith}
                    </p>

                    <div className="pt-4 border-t border-slate-800">
                      {integration.status === 'live' ? (
                        <Link
                          to="/dashboard/integrations"
                          className="w-full btn-primary text-xs py-2.5 justify-center gap-2"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          Connect Now
                        </Link>
                      ) : integration.status === 'beta' ? (
                        <Link
                          to="/contact"
                          className="w-full btn-outline text-xs py-2.5 justify-center gap-2 border-brand-500/30 text-brand-400 hover:bg-brand-500/10"
                        >
                          Request Beta Access
                        </Link>
                      ) : integration.status === 'manual-import' ? (
                        <Link
                          to="/dashboard/documents"
                          className="w-full btn-outline text-xs py-2.5 justify-center gap-2"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Import via CSV
                        </Link>
                      ) : (
                        <button
                          onClick={() => {
                            const email = `integrations@legalbreeze.ai?subject=Integration Request: ${integration.name}`;
                            window.location.href = `mailto:${email}`;
                          }}
                          className="w-full btn-outline text-xs py-2.5 justify-center gap-2 border-slate-700 text-slate-400 hover:text-slate-300"
                        >
                          Notify Me on Launch
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      ))}

      <section
        className="section-padding bg-slate-900/30 border-t border-slate-800/50"
        aria-labelledby="governance-heading"
      >
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Governance & Security
            </p>
            <h2
              id="governance-heading"
              className="text-heading-sm md:text-heading font-bold text-white mb-4"
            >
              Integrations your compliance team can approve
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Every connection is governed by matter-level isolation, least-privilege
              permissions, and a complete audit trail. No data leaks across matters.
              No silent failures.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-6 max-w-5xl">
            {governanceFeatures.map((feat) => (
              <div
                key={feat.title}
                className="flex items-start gap-4 p-6 rounded-2xl border border-slate-800 bg-slate-950/50"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <feat.icon
                    className="w-5 h-5 text-brand-500"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-50 mb-1">{feat.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feat.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-slate-950 border-t border-slate-800/50"
        aria-labelledby="devtools-heading"
      >
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Developer Tools
            </p>
            <h2
              id="devtools-heading"
              className="text-heading-sm md:text-heading font-bold text-white"
            >
              Data portability & custom workflows
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-6">
            {dataFeatures.map((feat) => (
              <div
                key={feat.title}
                className="flex items-start gap-4 p-6 rounded-2xl border border-slate-800 bg-slate-900/30"
              >
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <feat.icon
                    className="w-5 h-5 text-brand-500"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <h3 className="text-base font-semibold text-slate-50 mb-1">{feat.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{feat.text}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-16 p-8 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-brand-500/30 transition-all duration-300 flex flex-col items-center justify-center text-center max-w-xl mx-auto">
            <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mb-4">
              <MessagesSquare
                className="w-6 h-6 text-brand-500"
                strokeWidth={1.5}
                aria-hidden="true"
              />
            </div>
            <h3 className="text-base font-semibold text-slate-50 mb-2">
              Don't see your tool?
            </h3>
            <p className="text-sm text-slate-400 mb-5">
              Request an integration and we will prioritize it for early access
            </p>
            <Link
              to="/contact"
              className="btn-outline text-sm px-6 py-2.5 gap-2"
            >
              Request integration
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Integrations shouldn't block ROI
            </h2>
            <div className="space-y-2">
              {[
                { q: 'We can\'t pause work to migrate systems.', a: 'Start with LegalBreeze on real documents immediately. Connect deeper integrations over time — no migration required to get value.' },
                { q: 'Does it sync everything?', a: 'We are explicit about what is available now vs. limited vs. planned. No surprises. Current available integrations are listed with full sync specs above.' },
                { q: 'Will this duplicate our PMS?', a: 'No. LegalBreeze is the AI workflow layer — not your system of record. It works alongside your PMS, not instead of it.' },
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
