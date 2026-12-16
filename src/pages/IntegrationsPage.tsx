import { demoBookingHref } from '../lib/demo-booking';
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
type IntegrationStatus = 'reader' | 'needs-setup' | 'manual-import' | 'roadmap';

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
        currentCapability: 'CSV mappings can be previewed before the host application imports approved records.',
        worksWith: 'Start with a Clio matter or contact export',
      },
      {
        icon: FileText,
        name: 'MyCase',
        status: 'manual-import',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Matters', 'Contacts'],
        currentCapability: 'CSV mappings can be previewed before the host application imports approved records.',
        worksWith: 'Use LegalBreeze AI alongside your existing MyCase workflows',
      },
      {
        icon: FileText,
        name: 'PracticePanther',
        status: 'manual-import',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Matters', 'Contacts'],
        currentCapability: 'CSV mappings can be previewed before the host application imports approved records.',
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
        status: 'reader',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Calendar events'],
        worksWith: 'Read events after connecting an approved Google account',
      },
      {
        icon: Calendar,
        name: 'Microsoft 365 Calendar',
        status: 'reader',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Outlook calendar events'],
        worksWith: 'Read events after connecting an approved Microsoft account',
      },
      {
        icon: Mail,
        name: 'Email SMTP/OAuth',
        status: 'needs-setup',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Client Communications', 'Audit Logs'],
        worksWith: 'Confirm the existing email service and sender permissions before enabling email.',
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
        currentCapability: 'Confirm the signed-document upload process with your workspace administrator.',
        worksWith: 'Automate retainer and engagement letter workflows',
      },
      {
        icon: PenTool,
        name: 'HelloSign',
        status: 'roadmap',
        syncDirection: 'two-way',
        syncFrequency: 'real-time',
        objectsSynced: ['Signature Requests', 'Signed Documents'],
        currentCapability: 'Confirm the signed-document upload process with your workspace administrator.',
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
        status: 'reader',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['Invoices', 'Amounts due', 'Invoice status'],
        worksWith: 'Read invoice status after connecting an approved Stripe account',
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
        status: 'reader',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['File and folder metadata'],
        currentCapability: 'Read API available for deployment verification.',
        worksWith: 'List accessible files and folders without downloading file contents',
      },
      {
        icon: Folder,
        name: 'OneDrive/SharePoint',
        status: 'reader',
        syncDirection: 'one-way-import',
        syncFrequency: 'on-demand',
        objectsSynced: ['OneDrive root file and folder metadata'],
        currentCapability: 'Read API available for deployment verification.',
        worksWith: 'Read OneDrive root metadata. SharePoint library access is planned.',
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
        status: 'needs-setup',
        syncDirection: 'one-way-import',
        syncFrequency: 'real-time',
        objectsSynced: ['Lead Information', 'Form Submissions', 'Attachments'],
        currentCapability: 'Draft intake summaries from submitted facts. Form capture awaits the host application.',
        worksWith: 'Connect an approved form and intake destination in your application.',
      },
    ],
  },
];

const dataFeatures = [
  { icon: Code, title: 'API Access', text: 'Authenticated workflow endpoints support Word exports and approved data reads.' },
  { icon: Link2, title: 'Webhooks', text: 'Planned for approved provider events and workspace notifications.' },
  { icon: Download, title: 'Workflow Downloads', text: 'Export a tracked Word redline and a separate cited owner memo from the Word workflow.' },
  { icon: Workflow, title: 'Zapier (Planned)', text: 'Connect LegalBreeze to 5,000+ apps through Zapier for no-code automation.' },
];

const governanceFeatures = [
  {
    icon: Shield,
    title: 'Matter-Level Isolation',
    text: 'The host application authorizes access to each matter and filters provider results before returning them.',
  },
  {
    icon: Lock,
    title: 'Least-Privilege Token Scopes',
    text: 'Configure provider credentials for the read scopes required by the workflow.',
  },
  {
    icon: Eye,
    title: 'Audit Events',
    text: 'Use the host application’s audit store for connection changes and document access.',
  },
  {
    icon: CheckCircle2,
    title: 'Admin-Only Connection Control',
    text: 'Assign connection and data-access permissions in the host application.',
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
    case 'reader':
      return 'text-accent-500 bg-accent-500/10 border border-accent-500/20';
    case 'needs-setup':
      return 'text-brand-400 bg-brand-500/10 border border-brand-500/20';
    case 'manual-import':
      return 'text-sky-400 bg-sky-500/10 border border-sky-500/20';
    case 'roadmap':
      return 'text-slate-400 bg-slate-500/10 border border-slate-500/20';
  }
};

const getStatusLabel = (status: IntegrationStatus) => {
  switch (status) {
    case 'reader':
      return 'Read API';
    case 'needs-setup':
      return 'Needs setup';
    case 'manual-import':
      return 'CSV preview';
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

  const readCount = categories.reduce(
    (sum, cat) => sum + cat.integrations.filter((i) => i.status === 'reader').length,
    0
  );
  const setupCount = categories.reduce(
    (sum, cat) => sum + cat.integrations.filter((i) => i.status === 'needs-setup').length,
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
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Integrations
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              Connect your practice tools.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-4">
              Use LegalBreeze alongside your practice management and document tools. Start
              with the workflows that create immediate ROI, then expand integrations as needed.
            </p>
            <p className="text-base text-slate-400 leading-relaxed mb-8">
              Read APIs and CSV previews can be connected to the existing application. Confirm provider access and data permissions during setup.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to={demoBookingHref} className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/contact" className="btn-outline text-sm px-8 py-3.5">
                Request an Integration
              </Link>
            </div>
            <p className="text-xs text-slate-500 mb-4">
              Ask about setup for your workspace.
            </p>
            <p className="text-xs text-slate-500 mb-8">
              Confirm how your workspace and provider handle connection data.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-accent-500/10 border border-accent-500/20">
                <span className="text-xl font-extrabold text-accent-400">{readCount}</span>
                <span className="text-sm text-accent-400/80">Read APIs</span>
              </div>
              {setupCount > 0 && (
                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-brand-500/10 border border-brand-500/20">
                  <span className="text-xl font-extrabold text-brand-400">{setupCount}</span>
                  <span className="text-sm text-brand-400/80">Needs setup</span>
                </div>
              )}
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-500/10 border border-sky-500/20">
                <span className="text-xl font-extrabold text-sky-400">{manualCount}</span>
                <span className="text-sm text-sky-400/80">CSV preview</span>
              </div>
              <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-800/50 border border-slate-700">
                <span className="text-xl font-extrabold text-slate-300">{roadmapCount}</span>
                <span className="text-sm text-slate-400">Roadmap</span>
              </div>
            </div>
            <div className="mt-8 inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-brand-500/20 bg-brand-500/5">
              <span className="text-sm text-slate-300">
                <span className="text-white font-semibold">Keep your existing system of record.</span>{' '}
                Choose a workflow and confirm which connections your workspace needs.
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
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {category.integrations.map((integration) => {
                const SyncIcon = getSyncIcon(integration.syncDirection);
                return (
                  <div
                    key={integration.name}
                    className="group p-6 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 hover:bg-slate-900/50 transition-all duration-300"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-slate-800 group-hover:bg-slate-700/80 flex items-center justify-center transition-colors">
                          <integration.icon
                            className="w-5 h-5 text-brand-500"
                            strokeWidth={1.5}
                            aria-hidden="true"
                          />
                        </div>
                        <h3 className="text-base font-semibold text-slate-50 break-words">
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
                          {integration.status === 'reader' ? 'Read-only' : getSyncDirectionLabel(integration.syncDirection)}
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
                          Data scope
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
                      {integration.status === 'reader' ? (
                        <Link
                          to="/contact"
                          className="w-full btn-outline text-xs py-2.5 justify-center gap-2"
                        >
                          Request connection setup
                        </Link>
                      ) : integration.status === 'needs-setup' ? (
                        <Link
                          to="/contact"
                          className="w-full btn-outline text-xs py-2.5 justify-center gap-2 border-brand-500/30 text-brand-400 hover:bg-brand-500/10"
                        >
                          Discuss setup
                        </Link>
                      ) : integration.status === 'manual-import' ? (
                        <Link
                          to="/contact"
                          className="w-full btn-outline text-xs py-2.5 justify-center gap-2"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Discuss CSV import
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
                { q: 'Does it sync everything?', a: 'Read APIs return one page of data on demand. Confirm your workspace’s enabled providers and whether it supports additional sync operations.' },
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
