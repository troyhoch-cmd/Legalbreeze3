import { supabase } from './supabase';

const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL;
const SUPABASE_ANON_KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;

async function getAuthHeaders(): Promise<Record<string, string>> {
  const { data } = await supabase.auth.getSession();
  const token = data.session?.access_token;
  return {
    Authorization: `Bearer ${token || SUPABASE_ANON_KEY}`,
    'Content-Type': 'application/json',
    apikey: SUPABASE_ANON_KEY,
  };
}

async function callEdgeFunction<T = unknown>(
  fnName: string,
  body?: unknown
): Promise<{ data: T | null; error: string | null }> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${SUPABASE_URL}/functions/v1/${fnName}`, {
      method: 'POST',
      headers,
      body: body ? JSON.stringify(body) : undefined,
    });
    const json = await res.json();
    if (!res.ok) {
      return { data: null, error: json.error || `HTTP ${res.status}` };
    }
    return { data: json as T, error: null };
  } catch (err) {
    return { data: null, error: err instanceof Error ? err.message : 'Network error' };
  }
}

export interface AnalyzeResult {
  success: boolean;
  document_id: string;
  risk_score: number;
  summary: string;
  clauses: string[];
  risk_factors: string[];
  recommendations: string[];
  latency_ms: number;
}

export function analyzeDocument(documentId: string, content?: string) {
  return callEdgeFunction<AnalyzeResult>('analyze-document', {
    document_id: documentId,
    content
  });
}

export function analyzeText(content: string, name?: string, type?: string) {
  return callEdgeFunction<AnalyzeResult>('analyze-document', {
    content,
    name: name || 'Pasted Document',
    type: type || 'contract'
  });
}

export interface ResearchResult {
  response: string;
  citations: string[];
  model: string;
  latency_ms: number;
}

export function legalResearch(query: string) {
  return callEdgeFunction<ResearchResult>('legal-research', { query });
}

export interface DraftResult {
  id: string;
  title: string;
  content: string;
  draft_type: string;
  model: string;
  latency_ms: number;
}

export function draftDocument(prompt: string, draftType: string, title?: string) {
  return callEdgeFunction<DraftResult>('draft-document', { prompt, draft_type: draftType, title });
}

export interface ModelHealth {
  model: string;
  status: 'operational' | 'degraded' | 'down';
  total_calls: number;
  avg_latency_ms: number;
  success_rate: number;
}

export interface HealthResult {
  overall_status: 'operational' | 'degraded' | 'down';
  models: ModelHealth[];
  checked_at: string;
  period: string;
}

export function checkAiHealth() {
  return callEdgeFunction<HealthResult>('ai-health', {});
}
