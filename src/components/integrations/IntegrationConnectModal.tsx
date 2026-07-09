import { useState } from 'react';
import {
  X,
  ExternalLink,
  CheckCircle2,
  Loader2,
  Shield,
  AlertTriangle,
  Calendar,
  Mail,
  CreditCard,
  Scale,
} from 'lucide-react';
import {
  OAUTH_CONFIGS,
  API_KEY_CONFIGS,
  isOAuthProvider,
  isApiKeyProvider,
  initiateOAuth,
  saveApiKeyConfig,
  type OAuthProvider,
  type ApiKeyProvider,
} from '../../lib/integration-oauth';
import { PROVIDER_META } from '../../lib/integrations';
import type { IntegrationProvider } from '../../lib/types';

interface IntegrationConnectModalProps {
  provider: IntegrationProvider;
  firmId: string;
  userId: string;
  onClose: () => void;
  onSuccess: () => void;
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
      return Scale;
    default:
      return Shield;
  }
}

export default function IntegrationConnectModal({
  provider,
  firmId,
  userId,
  onClose,
  onSuccess,
}: IntegrationConnectModalProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [apiKeyValues, setApiKeyValues] = useState<Record<string, string>>({});

  const meta = PROVIDER_META[provider];
  const Icon = getProviderIcon(provider);
  const isOAuth = isOAuthProvider(provider);
  const isApiKey = isApiKeyProvider(provider);

  const oauthConfig = isOAuth ? OAUTH_CONFIGS[provider as OAuthProvider] : null;
  const apiKeyConfig = isApiKey ? API_KEY_CONFIGS[provider as ApiKeyProvider] : null;

  const handleOAuthConnect = async () => {
    if (!isOAuth) return;
    setLoading(true);
    setError(null);

    const result = await initiateOAuth(provider as OAuthProvider, firmId, userId);

    if ('error' in result) {
      setError(result.error);
      setLoading(false);
      return;
    }

    window.location.href = result.oauthUrl;
  };

  const handleApiKeySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isApiKey || !apiKeyConfig) return;

    const missingFields = apiKeyConfig.fields.filter((f) => !apiKeyValues[f.key]?.trim());
    if (missingFields.length > 0) {
      setError(`Please fill in: ${missingFields.map((f) => f.label).join(', ')}`);
      return;
    }

    setLoading(true);
    setError(null);

    const result = await saveApiKeyConfig(provider as ApiKeyProvider, firmId, userId, apiKeyValues);

    if (!result.success) {
      setError(result.error || 'Failed to save configuration');
      setLoading(false);
      return;
    }

    onSuccess();
  };

  const handleSimulatedConnect = async () => {
    setLoading(true);
    setError(null);

    await new Promise((resolve) => setTimeout(resolve, 1500));

    onSuccess();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-surface-raised border border-surface-border rounded-xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface-raised border-b border-surface-border px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
              <Icon className="w-5 h-5 text-brand-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-slate-100">Connect {meta?.displayName}</h2>
              <p className="text-sm text-slate-400">Set up your integration</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-200 hover:bg-surface-overlay rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {meta?.adminOnly && (
            <div className="flex items-start gap-3 p-4 bg-warning-500/10 border border-warning-500/20 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-warning-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-warning-300">Admin Only Integration</p>
                <p className="text-sm text-warning-400/80 mt-1">
                  This integration can only be configured by firm administrators.
                </p>
              </div>
            </div>
          )}

          <div>
            <h3 className="text-sm font-medium text-slate-300 mb-3">Permissions Required</h3>
            <ul className="space-y-2">
              {meta?.permissions.map((permission, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-slate-400">
                  <CheckCircle2 className="w-4 h-4 text-success-400 flex-shrink-0 mt-0.5" />
                  {permission}
                </li>
              ))}
            </ul>
          </div>

          {(oauthConfig || apiKeyConfig) && (
            <div>
              <h3 className="text-sm font-medium text-slate-300 mb-3">How to Connect</h3>
              <ol className="space-y-2">
                {(oauthConfig?.instructions || apiKeyConfig?.instructions)?.map((step, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-400">
                    <span className="flex-shrink-0 w-5 h-5 rounded-full bg-brand-500/20 text-brand-400 text-xs flex items-center justify-center font-medium">
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>
          )}

          {isApiKey && apiKeyConfig && (
            <form onSubmit={handleApiKeySubmit} className="space-y-4">
              <h3 className="text-sm font-medium text-slate-300">Configuration</h3>
              {apiKeyConfig.fields.map((field) => (
                <div key={field.key}>
                  <label className="block text-sm font-medium text-slate-400 mb-1.5">
                    {field.label}
                  </label>
                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    value={apiKeyValues[field.key] || ''}
                    onChange={(e) =>
                      setApiKeyValues((prev) => ({ ...prev, [field.key]: e.target.value }))
                    }
                    className="w-full px-4 py-2.5 bg-surface-base border border-surface-border rounded-lg text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
                  />
                </div>
              ))}

              {error && (
                <div className="p-3 bg-error-500/10 border border-error-500/20 rounded-lg">
                  <p className="text-sm text-error-400">{error}</p>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 bg-surface-overlay hover:bg-surface-elevated border border-surface-border text-slate-200 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Save Configuration
                </button>
              </div>
            </form>
          )}

          {isOAuth && (
            <div className="space-y-4">
              {error && (
                <div className="p-3 bg-error-500/10 border border-error-500/20 rounded-lg">
                  <p className="text-sm text-error-400">{error}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 bg-surface-overlay hover:bg-surface-elevated border border-surface-border text-slate-200 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleOAuthConnect}
                  disabled={loading}
                  className="flex-1 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <ExternalLink className="w-4 h-4" />
                  )}
                  Connect with {meta?.displayName.split(' ')[0]}
                </button>
              </div>

              <p className="text-xs text-slate-500 text-center">
                You will be redirected to {meta?.displayName.split(' ')[0]} to authorize the connection
              </p>
            </div>
          )}

          {!isOAuth && !isApiKey && (
            <div className="space-y-4">
              <div className="p-4 bg-surface-overlay border border-surface-border rounded-lg">
                <p className="text-sm text-slate-300">
                  This integration will be connected using your LegalBreeze account credentials.
                  No additional configuration is required.
                </p>
              </div>

              {error && (
                <div className="p-3 bg-error-500/10 border border-error-500/20 rounded-lg">
                  <p className="text-sm text-error-400">{error}</p>
                </div>
              )}

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={onClose}
                  className="flex-1 px-4 py-2.5 bg-surface-overlay hover:bg-surface-elevated border border-surface-border text-slate-200 rounded-lg font-medium transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSimulatedConnect}
                  disabled={loading}
                  className="flex-1 px-4 py-2.5 bg-brand-600 hover:bg-brand-500 disabled:opacity-50 text-white rounded-lg font-medium transition-colors inline-flex items-center justify-center gap-2"
                >
                  {loading && <Loader2 className="w-4 h-4 animate-spin" />}
                  Connect {meta?.displayName}
                </button>
              </div>
            </div>
          )}
        </div>

        <div className="px-6 py-4 bg-surface-overlay/30 border-t border-surface-border">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <Shield className="w-3.5 h-3.5" />
            Your data is encrypted and securely stored. You can disconnect at any time.
          </div>
        </div>
      </div>
    </div>
  );
}
