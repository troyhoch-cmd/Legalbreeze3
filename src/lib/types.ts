export interface Profile {
  id: string;
  firm_id: string | null;
  email: string;
  full_name: string;
  role: 'admin' | 'attorney' | 'paralegal' | 'support';
  title: string;
  phone: string;
  avatar_url: string;
  is_platform_admin: boolean;
  onboarding_completed: boolean;
  last_active_at: string;
  created_at: string;
  updated_at: string;
}

export interface Firm {
  id: string;
  name: string;
  size: 'solo' | 'small' | 'midsize';
  practice_areas: string[];
  subscription_tier: 'free' | 'professional' | 'enterprise';
  subscription_status: 'active' | 'trial' | 'expired' | 'cancelled';
  trial_ends_at: string;
  created_at: string;
  updated_at: string;
}

export interface Document {
  id: string;
  firm_id: string;
  uploaded_by: string;
  name: string;
  type: 'contract' | 'brief' | 'memo' | 'discovery' | 'intake' | 'other';
  status: 'uploaded' | 'processing' | 'analyzed' | 'error';
  file_url: string;
  file_size: number;
  page_count: number;
  ai_summary: string;
  ai_risk_score: number;
  metadata: Record<string, unknown>;
  created_at: string;
  updated_at: string;
}

export interface AuditLog {
  id: string;
  user_id: string;
  firm_id: string | null;
  action: string;
  resource_type: string;
  resource_id: string | null;
  details: Record<string, unknown>;
  ip_address: string;
  created_at: string;
}

export type IntegrationProvider =
  | 'google_calendar'
  | 'microsoft_365'
  | 'email_smtp'
  | 'stripe'
  | 'clio'
  | 'mycase'
  | 'practicepanther'
  | 'docusign'
  | 'hellosign'
  | 'google_drive'
  | 'onedrive';

export type IntegrationStatus = 'connected' | 'disconnected' | 'error';

export interface IntegrationConnection {
  id: string;
  firm_id: string;
  created_by: string | null;
  provider: IntegrationProvider;
  display_name: string;
  status: IntegrationStatus;
  config: Record<string, unknown>;
  permissions: string[];
  admin_only: boolean;
  last_sync_at: string | null;
  last_error: string;
  created_at: string;
  updated_at: string;
}

export type IntegrationEventType =
  | 'connected'
  | 'synced'
  | 'error'
  | 'disconnected'
  | 'config_changed';

export interface IntegrationAuditLog {
  id: string;
  firm_id: string;
  connection_id: string | null;
  user_id: string | null;
  event_type: IntegrationEventType;
  provider: string;
  details: string;
  metadata: Record<string, unknown>;
  created_at: string;
}

export interface IntegrationSyncError {
  id: string;
  firm_id: string;
  connection_id: string | null;
  provider: string;
  message: string;
  remediation: string[];
  resolved: boolean;
  resolved_at: string | null;
  created_at: string;
}
