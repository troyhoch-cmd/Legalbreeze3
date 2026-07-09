import { useState, useEffect } from 'react';
import {
  BarChart3, TrendingUp, Clock, FileText, Users, AlertTriangle,
  ArrowUp, ArrowDown, Loader2
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { checkAiHealth } from '../../lib/api';
import type { ModelHealth } from '../../lib/api';

interface WeekDay {
  day: string;
  docs: number;
  queries: number;
  drafts: number;
}

interface DocTypeStat {
  type: string;
  count: number;
  pct: number;
}

interface Stats {
  docCount: number;
  researchCount: number;
  draftCount: number;
  riskAlerts: number;
  avgLatencyMs: number;
}

const DAY_LABELS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function AnalyticsPage() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<Stats>({ docCount: 0, researchCount: 0, draftCount: 0, riskAlerts: 0, avgLatencyMs: 0 });
  const [weeklyData, setWeeklyData] = useState<WeekDay[]>([]);
  const [docTypes, setDocTypes] = useState<DocTypeStat[]>([]);
  const [models, setModels] = useState<ModelHealth[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (profile?.firm_id) load();
  }, [profile?.firm_id]);

  async function load() {
    const firmId = profile!.firm_id;

    const [
      docCountRes,
      researchCountRes,
      draftCountRes,
      riskAlertRes,
      analyticsEventsRes,
      docTypesRes,
      healthRes,
    ] = await Promise.all([
      supabase.from('documents').select('*', { count: 'exact', head: true }).eq('firm_id', firmId),
      supabase.from('research_queries').select('*', { count: 'exact', head: true }).eq('firm_id', firmId),
      supabase.from('document_drafts').select('*', { count: 'exact', head: true }).eq('firm_id', firmId),
      supabase.from('documents').select('*', { count: 'exact', head: true }).eq('firm_id', firmId).gte('ai_risk_score', 70),
      supabase.from('analytics_events')
        .select('event_type, metadata, created_at')
        .eq('firm_id', firmId)
        .gte('created_at', new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString()),
      supabase.from('documents').select('type').eq('firm_id', firmId),
      checkAiHealth(),
    ]);

    const events = analyticsEventsRes.data || [];

    const weekMap: Record<string, WeekDay> = {};
    for (let i = 6; i >= 0; i--) {
      const d = new Date(Date.now() - i * 24 * 60 * 60 * 1000);
      const key = d.toISOString().split('T')[0];
      weekMap[key] = { day: DAY_LABELS[d.getDay()], docs: 0, queries: 0, drafts: 0 };
    }
    let totalLatency = 0;
    let latencyCount = 0;
    for (const ev of events) {
      const key = ev.created_at.split('T')[0];
      if (!weekMap[key]) continue;
      if (ev.event_type === 'document_upload' || ev.event_type === 'document_analysis') weekMap[key].docs++;
      if (ev.event_type === 'research_query') weekMap[key].queries++;
      if (ev.event_type === 'document_draft') weekMap[key].drafts++;
      const latency = (ev.metadata as Record<string, unknown>)?.latency_ms;
      if (typeof latency === 'number' && latency > 0) {
        totalLatency += latency;
        latencyCount++;
      }
    }
    const avgLatencyMs = latencyCount > 0 ? Math.round(totalLatency / latencyCount) : 0;

    const allDocs = docTypesRes.data || [];
    const typeMap: Record<string, number> = {};
    for (const d of allDocs) {
      typeMap[d.type] = (typeMap[d.type] || 0) + 1;
    }
    const total = allDocs.length || 1;
    const dtStats: DocTypeStat[] = Object.entries(typeMap)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 5)
      .map(([type, count]) => ({
        type: type.charAt(0).toUpperCase() + type.slice(1),
        count,
        pct: Math.round((count / total) * 100),
      }));

    setStats({
      docCount: docCountRes.count || 0,
      researchCount: researchCountRes.count || 0,
      draftCount: draftCountRes.count || 0,
      riskAlerts: riskAlertRes.count || 0,
      avgLatencyMs,
    });
    setWeeklyData(Object.values(weekMap));
    setDocTypes(dtStats.length > 0 ? dtStats : [
      { type: 'Contract', count: 0, pct: 0 },
      { type: 'Brief', count: 0, pct: 0 },
      { type: 'Memo', count: 0, pct: 0 },
    ]);
    if (healthRes.data?.models) setModels(healthRes.data.models);
    setLoading(false);
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
      </div>
    );
  }

  const maxDocs = Math.max(...weeklyData.map((d) => d.docs), 1);
  const maxQueries = Math.max(...weeklyData.map((d) => d.queries + d.drafts), 1);

  const avgLatencyDisplay = stats.avgLatencyMs > 0
    ? `${(stats.avgLatencyMs / 1000).toFixed(1)}s`
    : '--';

  const metrics = [
    { label: 'Documents Processed', value: String(stats.docCount), icon: FileText, positive: true },
    { label: 'Research Queries', value: String(stats.researchCount), icon: BarChart3, positive: true },
    { label: 'Drafts Generated', value: String(stats.draftCount), icon: TrendingUp, positive: true },
    { label: 'Risk Alerts', value: String(stats.riskAlerts), icon: AlertTriangle, positive: false },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white">Practice Analytics</h1>
        <p className="text-sm text-slate-400 mt-1">Track your AI usage, document analysis, and practice insights.</p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {metrics.map((m) => (
          <div key={m.label} className="bg-slate-900 rounded-xl border border-slate-800 p-5 hover:border-slate-700 transition-colors">
            <div className="flex items-center justify-between mb-3">
              <m.icon className="w-5 h-5 text-slate-400" />
            </div>
            <p className="text-2xl font-bold text-white">{m.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{m.label}</p>
          </div>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-sm font-semibold text-slate-50">Weekly Activity (Last 7 Days)</h2>
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded bg-slate-50" />
                <span className="text-xs text-slate-400">Documents</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded bg-brand-500" />
                <span className="text-xs text-slate-400">AI Queries</span>
              </div>
            </div>
          </div>
          <div className="flex items-end gap-3 h-48">
            {weeklyData.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-1">
                <div className="w-full flex items-end gap-1 h-40">
                  <div className="flex-1 flex flex-col justify-end">
                    <div
                      className="bg-slate-50 rounded-t w-full transition-all duration-500"
                      style={{ height: `${(d.docs / maxDocs) * 100}%`, minHeight: d.docs > 0 ? '4px' : '0' }}
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-end">
                    <div
                      className="bg-brand-500 rounded-t w-full transition-all duration-500"
                      style={{ height: `${((d.queries + d.drafts) / maxQueries) * 100}%`, minHeight: (d.queries + d.drafts) > 0 ? '4px' : '0' }}
                    />
                  </div>
                </div>
                <span className="text-xs text-slate-500">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
          <h2 className="text-sm font-semibold text-slate-50 mb-6">Document Types</h2>
          <div className="space-y-4">
            {docTypes.map((dt) => (
              <div key={dt.type}>
                <div className="flex items-center justify-between text-sm mb-1.5">
                  <span className="font-medium text-slate-200">{dt.type}</span>
                  <span className="text-xs text-slate-500">{dt.count} ({dt.pct}%)</span>
                </div>
                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-slate-50 to-slate-300 rounded-full transition-all duration-500"
                    style={{ width: `${dt.pct}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-slate-50">AI Model Performance</h2>
          {stats.avgLatencyMs > 0 && (
            <span className="text-xs text-slate-400">
              Avg latency: <span className="text-slate-200 font-medium">{avgLatencyDisplay}</span>
            </span>
          )}
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {(models.length > 0 ? models : [
            { model: 'Contract Analysis', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
            { model: 'Legal Research RAG', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
            { model: 'Document Drafting', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
          ]).map((m) => (
            <div key={m.model} className="p-4 bg-slate-800/30 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-brand-500" />
                  <p className="text-sm font-semibold text-slate-50">{m.model}</p>
                </div>
                <span className={`w-2 h-2 rounded-full ${
                  m.status === 'operational' ? 'bg-green-400' :
                  m.status === 'degraded' ? 'bg-amber-400' : 'bg-red-400'
                }`} />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <p className="text-lg font-bold text-white">{m.success_rate.toFixed(0)}%</p>
                  <p className="text-xs text-slate-500">Success</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">
                    {m.avg_latency_ms > 0 ? `${(m.avg_latency_ms / 1000).toFixed(1)}s` : '--'}
                  </p>
                  <p className="text-xs text-slate-500">Latency</p>
                </div>
                <div>
                  <p className="text-lg font-bold text-white">{m.total_calls}</p>
                  <p className="text-xs text-slate-500">Calls</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
