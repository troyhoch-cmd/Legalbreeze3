import { useState, useEffect, useCallback } from 'react';
import { CheckCircle2, AlertCircle, XCircle, RefreshCw, Shield, Clock, Plus, Loader2, Plug, Calendar, Mail, CreditCard, Scale, Ligature as FileSignature, HardDrive, Briefcase } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import {
  getConnections,
  getAuditLogs,
  getUnresolvedErrors,
  disconnectIntegration,
  testConnection,
  retryError,
  PROVIDER_META,
} from '../../lib/integrations';
import IntegrationConnectModal from '../../components/integrations/IntegrationConnectModal';
import type {
  IntegrationConnection,
  IntegrationAuditLog,
  IntegrationSyncError,
  IntegrationProvider,
  IntegrationStatus,
  IntegrationEventType,
} from '../../lib/types';

const AVAILABLE_PROVIDERS: IntegrationProvider[] = [
  'google_calendar',
  'microsoft_365',
  'email_smtp',
  'stripe',
  'clio',
  'mycase',
  'practicepanther',
  'docusign',
  'hellosign',
  'google_drive',
  'onedrive',
];

function formatTimestamp(ts: string | null) {
  if (!ts) return 'Never';
  const d = new Date(ts);
  const now = new Date();
  const diffMs = now.getTime() - d.getTime();
  const diffMin = Math.floor(diffMs / 60000);
  if (diffMin < 1) return 'Just now';
  if (diffMin < 60) return `${diffMin}m ago`;
  const diffHrs = Math.floor(diffMin / 60);
  if (diffHrs < 24) return `${diffHrs}h ago`;
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
}

function formatAuditTimestamp(ts: string) {
  return new Date(ts).toLocaleString('en-US', {
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
  });
}

function StatusIcon({ status }: { status: IntegrationStatus }) {
  switch (status) {
    case 'connected':
      return <CheckCircle2 className="w-5 h-5 text-success-500" />;
    case 'error':
      return <AlertCircle className="w-5 h-5 text-error-400" />;
    case 'disconnected':
      return <XCircle className="w-5 h-5 text-slate-500" />;
  }
}

function StatusDot({ status }: { status: IntegrationStatus }) {
  const cls =
    status === 'connected' ? 'bg-success-500' : status === 'error' ? 'bg-error-400' : 'bg-slate-500';
  return <div className={`w-2 h-2 rounded-full ${cls}`} />;
}

function EventBadge({ eventType }: { eventType: IntegrationEventType }) {
  const colorMap: Record<IntegrationEventType, string> = {
    connected: 'text-success-400',
    synced: 'text-success-400',
    error: 'text-error-400',
    disconnected: 'text-slate-400',
    config_changed: 'text-brand-400',
  };
  return (
    <span className={`font-medium capitalize ${colorMap[eventType]}`}>
      {eventType.replace('_', ' ')}
    </span>
  );
}

function getProviderIcon(provider: string) {
  switch (provider) {
    case 'google_calendar':
    case 'microsoft_365':
      return Calendar;
    case 'email_smtp':
      return Mail;
    case 'stripe':
      return CreditCard;
    case 'clio':
    case 'mycase':
    case 'practicepanther':
      return Briefcase;
    case 'docusign':
    case 'hellosign':
      return FileSignature;
    case 'google_drive':
    case 'onedrive':
      return HardDrive;
    default:
      return Plug;
  }
}

const LEGALBREEZE_INTERNAL_FIRM_ID = '00000000-0000-0000-0000-000000000001';

export default function IntegrationsSettingsPage() {
  const { user, profile } = useAuth();
  const firmId = profile?.firm_id || (profile?.is_platform_admin ? LEGALBREEZE_INTERNAL_FIRM_ID : null);
  const isAdmin = profile?.role === 'admin' || profile?.is_platform_admin;

  const [connections, setConnections] = useState<IntegrationConnection[]>([]);
  const [auditLogs, setAuditLogs] = useState<IntegrationAuditLog[]>([]);
  const [syncErrors, setSyncErrors] = useState<IntegrationSyncError[]>([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState<string | null>(null);
  const [showAddPanel, setShowAddPanel] = useState(false);
  const [connectingProvider, setConnectingProvider] = useState<IntegrationProvider | null>(null);

  const loadData = useCallback(async () => {
    if (!firmId) return;
    const [connRes, logsRes, errRes] = await Promise.all([
      getConnections(firmId),
      getAuditLogs(firmId),
      getUnresolvedErrors(firmId),
    ]);
    if (connRes.data) setConnections(connRes.data);
    if (logsRes.data) setAuditLogs(logsRes.data);
    if (errRes.data) setSyncErrors(errRes.data);
    setLoading(false);
  }, [firmId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleConnect = (provider: IntegrationProvider) => {
    if (!firmId || !user || !isAdmin) return;
    setConnectingProvider(provider);
  };

  const handleConnectSuccess = async () => {
    setConnectingProvider(null);
    setShowAddPanel(false);
    await loadData();
  };

  const handleDisconnect = async (conn: IntegrationConnection) => {
    if (!firmId || !user || !isAdmin) return;
    setActionLoading(conn.id);
    await disconnectIntegration(conn.id, firmId, user.id, conn.provider, conn.display_name);
    await loadData();
    setActionLoading(null);
  };

  const handleTest = async (conn: IntegrationConnection) => {
    setActionLoading(conn.id);
    await testConnection(conn.id);
    await loadData();
    setActionLoading(null);
  };

  const handleRetry = async (err: IntegrationSyncError) => {
    if (!firmId) return;
    setActionLoading(err.id);
    await retryError(err.id, firmId);
    await loadData();
    setActionLoading(null);
  };

  const connectedProviders = new Set(connections.map((c) => c.provider));
  const addableProviders = AVAILABLE_PROVIDERS.filter((p) => !connectedProviders.has(p));

  if (!firmId) {
    return (
      <div className="p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-surface-raised border border-surface-border rounded-lg p-8 text-center">
            <Plug className="w-8 h-8 text-slate-500 mx-auto mb-3" />
            <h2 className="text-lg font-semibold text-slate-200 mb-2">No firm connected</h2>
            <p className="text-sm text-slate-400">
              Integrations are managed at the firm level. Complete onboarding to set up your workspace.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="p-6 lg:p-8 flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
      </div>
    );
  }

  return (
    <div className="p-6 lg:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-slate-100 mb-2">Integrations</h1>
            <p className="text-slate-400">
              Connect and manage external services to streamline your workflow
            </p>
          </div>
          {isAdmin && addableProviders.length > 0 && (
            <button
              onClick={() => setShowAddPanel(!showAddPanel)}
              className="min-h-[44px] px-4 py-2 bg-brand-500 hover:bg-brand-600 text-white rounded-lg font-medium transition-colors inline-flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add Integration
            </button>
          )}
        </div>

        {showAddPanel && (
          <section className="bg-surface-raised border border-brand-500/30 rounded-lg p-6">
            <h2 className="text-lg font-semibold text-slate-100 mb-4">Available Integrations</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {addableProviders.map((provider) => {
                const meta = PROVIDER_META[provider];
                const Icon = getProviderIcon(provider);
                return (
                  <button
                    key={provider}
                    onClick={() => handleConnect(provider)}
                    className="p-5 rounded-lg border border-surface-border bg-surface-base hover:border-brand-500/50 hover:bg-surface-overlay transition-all text-left group"
                  >
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center flex-shrink-0 group-hover:bg-brand-500/20 transition-colors">
                        <Icon className="w-6 h-6 text-brand-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-slate-100">{meta.displayName}</span>
                          <Plus className="w-4 h-4 text-brand-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </div>
                        <p className="text-xs text-slate-400 line-clamp-2">{meta.permissions[0]}</p>
                        {meta.adminOnly && (
                          <span className="inline-flex items-center gap-1 mt-2 px-2 py-0.5 text-xs font-medium text-warning-400 bg-warning-500/10 rounded border border-warning-500/20">
                            <Shield className="w-3 h-3" />
                            Admin
                          </span>
                        )}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold text-slate-100 mb-4">
            Connected Integrations
            {connections.length > 0 && (
              <span className="ml-2 text-sm font-normal text-slate-500">
                ({connections.filter((c) => c.status === 'connected').length} active)
              </span>
            )}
          </h2>
          {connections.length === 0 ? (
            <div className="bg-surface-raised border border-surface-border rounded-lg p-8 text-center">
              <Plug className="w-8 h-8 text-slate-500 mx-auto mb-3" />
              <p className="text-sm text-slate-400">
                No integrations connected yet. Click "Add Integration" to get started.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              {connections.map((conn) => {
                const Icon = getProviderIcon(conn.provider);
                return (
                <div
                  key={conn.id}
                  className="bg-surface-raised border border-surface-border rounded-lg p-6 space-y-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-brand-400" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-lg font-semibold text-slate-100">
                            {conn.display_name}
                          </h3>
                          {conn.admin_only && (
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs font-medium text-warning-400 bg-warning-500/10 rounded border border-warning-500/20">
                              <Shield className="w-3 h-3" />
                              Admin Only
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <StatusDot status={conn.status} />
                          <span className="text-sm text-slate-400 capitalize">{conn.status}</span>
                        </div>
                      </div>
                    </div>
                    <StatusIcon status={conn.status} />
                  </div>

                  {conn.permissions.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-xs font-medium text-slate-400 uppercase tracking-wide">
                        Permissions
                      </p>
                      <ul className="space-y-1">
                        {conn.permissions.map((p, i) => (
                          <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                            <CheckCircle2 className="w-4 h-4 text-brand-400 mt-0.5 flex-shrink-0" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-2 border-t border-surface-border">
                    <div className="flex items-center gap-2 text-sm text-slate-400 mb-3">
                      <Clock className="w-4 h-4" />
                      <span>Last sync: {formatTimestamp(conn.last_sync_at)}</span>
                    </div>
                    {isAdmin && (
                      <div className="flex gap-2">
                        {conn.status === 'disconnected' ? (
                          <button
                            onClick={() => handleConnect(conn.provider as IntegrationProvider)}
                            disabled={actionLoading === conn.provider}
                            className="flex-1 min-h-[44px] px-4 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                          >
                            {actionLoading === conn.provider && <Loader2 className="w-4 h-4 animate-spin" />}
                            Reconnect
                          </button>
                        ) : (
                          <>
                            <button
                              onClick={() => handleTest(conn)}
                              disabled={actionLoading === conn.id}
                              className="flex-1 min-h-[44px] px-4 py-2 bg-surface-overlay hover:bg-surface-elevated disabled:opacity-50 text-slate-200 rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2 border border-surface-border"
                            >
                              {actionLoading === conn.id && <Loader2 className="w-4 h-4 animate-spin" />}
                              Test
                            </button>
                            <button
                              onClick={() => handleDisconnect(conn)}
                              disabled={actionLoading === conn.id}
                              className="flex-1 min-h-[44px] px-4 py-2 bg-surface-overlay hover:bg-surface-elevated disabled:opacity-50 text-slate-200 rounded-lg font-medium transition-colors border border-surface-border"
                            >
                              Disconnect
                            </button>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              )})}
            </div>
          )}
        </section>

        {auditLogs.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold text-slate-100 mb-4">Integration Audit Log</h2>
            <div className="bg-surface-raised border border-surface-border rounded-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-surface-border bg-surface-overlay/50">
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Timestamp
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Event
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Integration
                      </th>
                      <th className="text-left px-6 py-3 text-xs font-medium text-slate-400 uppercase tracking-wider">
                        Details
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-surface-border/50">
                    {auditLogs.map((entry) => (
                      <tr key={entry.id} className="hover:bg-surface-overlay/30 transition-colors">
                        <td className="px-6 py-4 text-sm text-slate-400 font-mono whitespace-nowrap">
                          {formatAuditTimestamp(entry.created_at)}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <EventBadge eventType={entry.event_type} />
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-300">
                          {PROVIDER_META[entry.provider]?.displayName || entry.provider}
                        </td>
                        <td className="px-6 py-4 text-sm text-slate-400">{entry.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-xl font-semibold text-slate-100 mb-4">Sync Errors & Diagnostics</h2>
          {syncErrors.length > 0 ? (
            <div className="space-y-4">
              {syncErrors.map((err) => (
                <div
                  key={err.id}
                  className="bg-surface-raised border border-error-500/20 rounded-lg p-6 space-y-4"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle className="w-6 h-6 text-error-400 mt-0.5 flex-shrink-0" />
                    <div className="flex-1 space-y-3">
                      <div>
                        <h3 className="text-lg font-semibold text-slate-100 mb-1">
                          {PROVIDER_META[err.provider]?.displayName || err.provider} Sync Error
                        </h3>
                        <p className="text-slate-300">{err.message}</p>
                      </div>
                      {err.remediation.length > 0 && (
                        <div>
                          <p className="text-sm font-medium text-slate-400 mb-2">
                            Suggested remediation steps:
                          </p>
                          <ol className="list-decimal list-inside space-y-1">
                            {err.remediation.map((step, i) => (
                              <li key={i} className="text-sm text-slate-300">
                                {step}
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                      {isAdmin && (
                        <div className="flex gap-2 pt-2">
                          <button
                            onClick={() => handleRetry(err)}
                            disabled={actionLoading === err.id}
                            className="min-h-[44px] px-4 py-2 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors inline-flex items-center gap-2"
                          >
                            <RefreshCw
                              className={`w-4 h-4 ${actionLoading === err.id ? 'animate-spin' : ''}`}
                            />
                            {actionLoading === err.id ? 'Resolving...' : 'Mark Resolved'}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="bg-surface-raised border border-surface-border rounded-lg p-6">
              <div className="flex items-center gap-3 text-success-400">
                <CheckCircle2 className="w-6 h-6" />
                <p className="text-slate-300">All integrations are syncing successfully</p>
              </div>
            </div>
          )}
        </section>
      </div>

      {connectingProvider && firmId && user && (
        <IntegrationConnectModal
          provider={connectingProvider}
          firmId={firmId}
          userId={user.id}
          onClose={() => setConnectingProvider(null)}
          onSuccess={handleConnectSuccess}
        />
      )}
    </div>
  );
}
