import { supabase } from './supabase';
import { PROVIDER_META } from './integrations';

export type OAuthProvider =
  | 'google_calendar'
  | 'microsoft_365'
  | 'stripe'
  | 'clio'
  | 'mycase'
  | 'practicepanther'
  | 'docusign'
  | 'hellosign'
  | 'google_drive'
  | 'onedrive';

export type ApiKeyProvider = 'email_smtp';

export interface OAuthConfig {
  provider: OAuthProvider;
  displayName: string;
  authorizeUrl: string;
  tokenUrl: string;
  scopes: string[];
  clientIdEnvVar: string;
  clientSecretEnvVar: string;
  instructions: string[];
}

export interface ApiKeyConfig {
  provider: ApiKeyProvider;
  displayName: string;
  fields: { key: string; label: string; type: 'text' | 'password'; placeholder: string }[];
  instructions: string[];
}

export const OAUTH_CONFIGS: Record<OAuthProvider, OAuthConfig> = {
  google_calendar: {
    provider: 'google_calendar',
    displayName: 'Google Calendar',
    authorizeUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenUrl: 'https://oauth2.googleapis.com/token',
    scopes: [
      'https://www.googleapis.com/auth/calendar',
      'https://www.googleapis.com/auth/calendar.events',
    ],
    clientIdEnvVar: 'GOOGLE_CLIENT_ID',
    clientSecretEnvVar: 'GOOGLE_CLIENT_SECRET',
    instructions: [
      'Click Connect to authorize LegalBreeze to access your Google Calendar',
      'You will be redirected to Google to sign in and grant permission',
      'Once authorized, your calendar events will sync automatically',
    ],
  },
  microsoft_365: {
    provider: 'microsoft_365',
    displayName: 'Microsoft 365',
    authorizeUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
    scopes: ['Calendars.ReadWrite', 'User.Read', 'offline_access'],
    clientIdEnvVar: 'MICROSOFT_CLIENT_ID',
    clientSecretEnvVar: 'MICROSOFT_CLIENT_SECRET',
    instructions: [
      'Click Connect to authorize LegalBreeze to access your Microsoft 365 Calendar',
      'Sign in with your Microsoft account and grant the requested permissions',
      'Your Outlook calendar events will sync with LegalBreeze',
    ],
  },
  stripe: {
    provider: 'stripe',
    displayName: 'Stripe',
    authorizeUrl: 'https://connect.stripe.com/oauth/authorize',
    tokenUrl: 'https://connect.stripe.com/oauth/token',
    scopes: ['read_write'],
    clientIdEnvVar: 'STRIPE_CLIENT_ID',
    clientSecretEnvVar: 'STRIPE_SECRET_KEY',
    instructions: [
      'Connect your Stripe account to enable invoice and payment processing',
      'You will be redirected to Stripe to authorize the connection',
      'LegalBreeze will be able to create invoices and process payments on your behalf',
    ],
  },
  clio: {
    provider: 'clio',
    displayName: 'Clio',
    authorizeUrl: 'https://app.clio.com/oauth/authorize',
    tokenUrl: 'https://app.clio.com/oauth/token',
    scopes: ['read', 'write'],
    clientIdEnvVar: 'CLIO_CLIENT_ID',
    clientSecretEnvVar: 'CLIO_CLIENT_SECRET',
    instructions: [
      'Connect your Clio account to sync matters, contacts, and time entries',
      'Sign in to Clio and authorize LegalBreeze access',
      'Your Clio data will be available within LegalBreeze for seamless workflows',
    ],
  },
  mycase: {
    provider: 'mycase',
    displayName: 'MyCase',
    authorizeUrl: 'https://app.mycase.com/oauth/authorize',
    tokenUrl: 'https://app.mycase.com/oauth/token',
    scopes: ['read', 'write'],
    clientIdEnvVar: 'MYCASE_CLIENT_ID',
    clientSecretEnvVar: 'MYCASE_CLIENT_SECRET',
    instructions: [
      'Connect your MyCase account to sync matters and contacts',
      'Sign in to MyCase and authorize LegalBreeze access',
      'Your case data will be available for AI-assisted workflows',
    ],
  },
  practicepanther: {
    provider: 'practicepanther',
    displayName: 'PracticePanther',
    authorizeUrl: 'https://app.practicepanther.com/oauth/authorize',
    tokenUrl: 'https://app.practicepanther.com/oauth/token',
    scopes: ['read', 'write'],
    clientIdEnvVar: 'PRACTICEPANTHER_CLIENT_ID',
    clientSecretEnvVar: 'PRACTICEPANTHER_CLIENT_SECRET',
    instructions: [
      'Connect your PracticePanther account to import matters and contacts',
      'Sign in to PracticePanther and authorize LegalBreeze access',
      'Your practice management data will sync automatically',
    ],
  },
  docusign: {
    provider: 'docusign',
    displayName: 'DocuSign',
    authorizeUrl: 'https://account.docusign.com/oauth/auth',
    tokenUrl: 'https://account.docusign.com/oauth/token',
    scopes: ['signature', 'extended'],
    clientIdEnvVar: 'DOCUSIGN_CLIENT_ID',
    clientSecretEnvVar: 'DOCUSIGN_CLIENT_SECRET',
    instructions: [
      'Connect DocuSign to send documents for electronic signature',
      'Sign in to DocuSign and authorize LegalBreeze access',
      'You can send signature requests and receive signed documents directly in LegalBreeze',
    ],
  },
  hellosign: {
    provider: 'hellosign',
    displayName: 'HelloSign',
    authorizeUrl: 'https://app.hellosign.com/oauth/authorize',
    tokenUrl: 'https://app.hellosign.com/oauth/token',
    scopes: ['basic_account_info', 'signature_request_access'],
    clientIdEnvVar: 'HELLOSIGN_CLIENT_ID',
    clientSecretEnvVar: 'HELLOSIGN_CLIENT_SECRET',
    instructions: [
      'Connect HelloSign to send documents for electronic signature',
      'Sign in to HelloSign and authorize LegalBreeze access',
      'You can send signature requests and track signing status in LegalBreeze',
    ],
  },
  google_drive: {
    provider: 'google_drive',
    displayName: 'Google Drive',
    authorizeUrl: 'https://accounts.google.com/o/oauth2/v2/auth',
    tokenUrl: 'https://oauth2.googleapis.com/token',
    scopes: [
      'https://www.googleapis.com/auth/drive.file',
      'https://www.googleapis.com/auth/drive.readonly',
    ],
    clientIdEnvVar: 'GOOGLE_CLIENT_ID',
    clientSecretEnvVar: 'GOOGLE_CLIENT_SECRET',
    instructions: [
      'Connect Google Drive to access and manage your documents',
      'Sign in to Google and grant LegalBreeze access to your Drive files',
      'You can import documents from Drive and save outputs back to your folders',
    ],
  },
  onedrive: {
    provider: 'onedrive',
    displayName: 'OneDrive / SharePoint',
    authorizeUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/authorize',
    tokenUrl: 'https://login.microsoftonline.com/common/oauth2/v2.0/token',
    scopes: ['Files.ReadWrite', 'Sites.ReadWrite.All', 'User.Read', 'offline_access'],
    clientIdEnvVar: 'MICROSOFT_CLIENT_ID',
    clientSecretEnvVar: 'MICROSOFT_CLIENT_SECRET',
    instructions: [
      'Connect OneDrive or SharePoint to access your documents',
      'Sign in with your Microsoft account and grant the requested permissions',
      'You can import documents and save outputs to your cloud storage',
    ],
  },
};

export const API_KEY_CONFIGS: Record<ApiKeyProvider, ApiKeyConfig> = {
  email_smtp: {
    provider: 'email_smtp',
    displayName: 'Email SMTP',
    fields: [
      { key: 'smtp_host', label: 'SMTP Host', type: 'text', placeholder: 'smtp.gmail.com' },
      { key: 'smtp_port', label: 'SMTP Port', type: 'text', placeholder: '587' },
      { key: 'smtp_user', label: 'Username', type: 'text', placeholder: 'your-email@domain.com' },
      { key: 'smtp_password', label: 'Password', type: 'password', placeholder: 'App password or API key' },
      { key: 'from_email', label: 'From Email', type: 'text', placeholder: 'noreply@yourfirm.com' },
      { key: 'from_name', label: 'From Name', type: 'text', placeholder: 'Your Firm Name' },
    ],
    instructions: [
      'Enter your SMTP server details to enable email sending',
      'For Gmail, use smtp.gmail.com with port 587 and an App Password',
      'For Microsoft 365, use smtp.office365.com with port 587',
    ],
  },
};

export function isOAuthProvider(provider: string): provider is OAuthProvider {
  return provider in OAUTH_CONFIGS;
}

export function isApiKeyProvider(provider: string): provider is ApiKeyProvider {
  return provider in API_KEY_CONFIGS;
}

export async function initiateOAuth(
  provider: OAuthProvider,
  firmId: string,
  userId: string
): Promise<{ oauthUrl: string; state: string } | { error: string }> {
  const config = OAUTH_CONFIGS[provider];
  if (!config) {
    return { error: 'Unknown OAuth provider' };
  }

  const state = crypto.randomUUID();
  const redirectUrl = `${window.location.origin}/dashboard/integrations/callback`;

  const meta = PROVIDER_META[provider];
  const adminOnly = meta?.adminOnly ?? false;

  const { error: dbError } = await supabase.from('integration_connections').upsert(
    {
      firm_id: firmId,
      created_by: userId,
      provider,
      display_name: config.displayName,
      status: 'disconnected',
      permissions: meta?.permissions || [],
      admin_only: adminOnly,
      config: { oauth_state: state, redirect_url: redirectUrl, initiated_at: new Date().toISOString() },
    },
    { onConflict: 'firm_id,provider', ignoreDuplicates: false }
  );

  if (dbError) {
    return { error: 'Failed to initiate OAuth flow' };
  }

  const params = new URLSearchParams({
    response_type: 'code',
    scope: config.scopes.join(' '),
    state,
    redirect_uri: redirectUrl,
    access_type: 'offline',
    prompt: 'consent',
  });

  return {
    oauthUrl: `${config.authorizeUrl}?${params.toString()}`,
    state,
  };
}

export async function saveApiKeyConfig(
  provider: ApiKeyProvider,
  firmId: string,
  userId: string,
  configData: Record<string, string>
): Promise<{ success: boolean; error?: string }> {
  const meta = API_KEY_CONFIGS[provider];
  if (!meta) {
    return { success: false, error: 'Unknown provider' };
  }

  const { error } = await supabase.from('integration_connections').upsert(
    {
      firm_id: firmId,
      created_by: userId,
      provider,
      display_name: meta.displayName,
      status: 'connected',
      permissions: ['Send emails on your behalf'],
      admin_only: true,
      config: { ...configData, configured_at: new Date().toISOString() },
      last_sync_at: new Date().toISOString(),
    },
    { onConflict: 'firm_id,provider', ignoreDuplicates: false }
  );

  if (error) {
    return { success: false, error: 'Failed to save configuration' };
  }

  await supabase.from('integration_audit_logs').insert({
    firm_id: firmId,
    user_id: userId,
    event_type: 'connected',
    provider,
    details: `Configured ${meta.displayName} with API credentials`,
  });

  return { success: true };
}
