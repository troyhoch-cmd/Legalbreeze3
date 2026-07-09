import { supabase } from './supabase';
import type {
  IntegrationConnection,
  IntegrationAuditLog,
  IntegrationSyncError,
  IntegrationProvider,
  IntegrationEventType,
} from './types';

export async function getConnections(firmId: string) {
  const { data, error } = await supabase
    .from('integration_connections')
    .select('*')
    .eq('firm_id', firmId)
    .order('created_at', { ascending: true });

  return { data: data as IntegrationConnection[] | null, error };
}

export async function getAuditLogs(firmId: string, limit = 20) {
  const { data, error } = await supabase
    .from('integration_audit_logs')
    .select('*')
    .eq('firm_id', firmId)
    .order('created_at', { ascending: false })
    .limit(limit);

  return { data: data as IntegrationAuditLog[] | null, error };
}

export async function getUnresolvedErrors(firmId: string) {
  const { data, error } = await supabase
    .from('integration_sync_errors')
    .select('*')
    .eq('firm_id', firmId)
    .eq('resolved', false)
    .order('created_at', { ascending: false });

  return { data: data as IntegrationSyncError[] | null, error };
}

export async function connectIntegration(
  firmId: string,
  userId: string,
  provider: IntegrationProvider,
  displayName: string,
  permissions: string[],
  adminOnly: boolean
) {
  const { data: existing } = await supabase
    .from('integration_connections')
    .select('id')
    .eq('firm_id', firmId)
    .eq('provider', provider)
    .maybeSingle();

  if (existing) {
    const { data, error } = await supabase
      .from('integration_connections')
      .update({
        status: 'connected',
        last_sync_at: new Date().toISOString(),
        last_error: '',
        updated_at: new Date().toISOString(),
      })
      .eq('id', existing.id)
      .select()
      .maybeSingle();

    if (!error) {
      await logIntegrationEvent(firmId, existing.id, userId, 'connected', provider, `Reconnected ${displayName}`);
    }

    return { data: data as IntegrationConnection | null, error };
  }

  const { data, error } = await supabase
    .from('integration_connections')
    .insert({
      firm_id: firmId,
      created_by: userId,
      provider,
      display_name: displayName,
      status: 'connected',
      permissions,
      admin_only: adminOnly,
      last_sync_at: new Date().toISOString(),
    })
    .select()
    .maybeSingle();

  if (!error && data) {
    await logIntegrationEvent(firmId, data.id, userId, 'connected', provider, `Connected ${displayName}`);
  }

  return { data: data as IntegrationConnection | null, error };
}

export async function disconnectIntegration(
  connectionId: string,
  firmId: string,
  userId: string,
  provider: string,
  displayName: string
) {
  const { data, error } = await supabase
    .from('integration_connections')
    .update({
      status: 'disconnected',
      updated_at: new Date().toISOString(),
    })
    .eq('id', connectionId)
    .select()
    .maybeSingle();

  if (!error) {
    await logIntegrationEvent(firmId, connectionId, userId, 'disconnected', provider, `Disconnected ${displayName}`);
  }

  return { data: data as IntegrationConnection | null, error };
}

export async function testConnection(connectionId: string) {
  const { data, error } = await supabase
    .from('integration_connections')
    .update({
      last_sync_at: new Date().toISOString(),
      last_error: '',
      updated_at: new Date().toISOString(),
    })
    .eq('id', connectionId)
    .select()
    .maybeSingle();

  return { data: data as IntegrationConnection | null, error };
}

export async function retryError(errorId: string, firmId: string) {
  const { error } = await supabase
    .from('integration_sync_errors')
    .update({
      resolved: true,
      resolved_at: new Date().toISOString(),
    })
    .eq('id', errorId)
    .eq('firm_id', firmId);

  return { error };
}

async function logIntegrationEvent(
  firmId: string,
  connectionId: string | null,
  userId: string,
  eventType: IntegrationEventType,
  provider: string,
  details: string
) {
  await supabase.from('integration_audit_logs').insert({
    firm_id: firmId,
    connection_id: connectionId,
    user_id: userId,
    event_type: eventType,
    provider,
    details,
  });
}

export const PROVIDER_META: Record<
  string,
  { displayName: string; permissions: string[]; adminOnly: boolean }
> = {
  google_calendar: {
    displayName: 'Google Calendar',
    permissions: ['Read and write calendar events', 'Access event attendees and details'],
    adminOnly: false,
  },
  microsoft_365: {
    displayName: 'Microsoft 365 Calendar',
    permissions: ['Read and write calendar events', 'Access scheduling links'],
    adminOnly: false,
  },
  email_smtp: {
    displayName: 'Email SMTP',
    permissions: ['Send emails on your behalf', 'Access email templates'],
    adminOnly: true,
  },
  stripe: {
    displayName: 'Stripe Payments',
    permissions: ['Create and manage invoices', 'Process payments', 'View transaction history'],
    adminOnly: true,
  },
  clio: {
    displayName: 'Clio',
    permissions: ['Read and write contacts, matters, and documents', 'Sync time entries and billing'],
    adminOnly: false,
  },
  mycase: {
    displayName: 'MyCase',
    permissions: ['Import matters and contacts', 'Sync billing data'],
    adminOnly: false,
  },
  practicepanther: {
    displayName: 'PracticePanther',
    permissions: ['Import matters and contacts'],
    adminOnly: false,
  },
  docusign: {
    displayName: 'DocuSign',
    permissions: ['Send signature requests', 'Receive signed documents'],
    adminOnly: true,
  },
  hellosign: {
    displayName: 'HelloSign',
    permissions: ['Send signature requests', 'Receive signed documents'],
    adminOnly: true,
  },
  google_drive: {
    displayName: 'Google Drive',
    permissions: ['Read and write documents', 'Manage folder structure'],
    adminOnly: false,
  },
  onedrive: {
    displayName: 'OneDrive/SharePoint',
    permissions: ['Read and write documents', 'Manage libraries'],
    adminOnly: false,
  },
};
