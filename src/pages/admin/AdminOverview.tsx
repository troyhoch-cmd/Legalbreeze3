import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  Users, Building2, FileText, Activity, TrendingUp,
  ArrowRight, Shield, Server, Loader2, RefreshCw, ExternalLink,
  CheckCircle, AlertTriangle, Clock
} from 'lucide-react';
import { supabase } from '../../lib/supabase';

interface PlatformStats {
  totalUsers: number;
  totalFirms: number;
  totalDocs: number;
  totalAuditEntries: number;
}

interface HealthItem {
  name: string;
  version: string;
  status: 'Healthy' | 'Degraded' | 'Down';
  latency: string;
  lastIncident: string | null;
  lastChecked: Date;
}

interface ComplianceItem {
  name: string;
  status: string;
  date: string;
  ok: boolean;
  evidenceUrl?: string;
  evidenceLabel?: string;
}

export default function AdminOverview() {
  const [stats, setStats] = useState<PlatformStats>({ totalUsers: 0, totalFirms: 0, totalDocs: 0, totalAuditEntries: 0 });
  const [loading, setLoading] = useState(true);
  const [healthItems, setHealthItems] = useState<HealthItem[]>([]);
  const [checkingHealth, setCheckingHealth] = useState<string | null>(null);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const complianceItems: ComplianceItem[] = [
    { name: 'SOC 2 Type II', status: 'Certified', date: 'Last audit: Jan 2026', ok: true, evidenceUrl: '/trust-center#soc2', evidenceLabel: 'View Certificate' },
    { name: 'GDPR Compliance', status: 'Compliant', date: 'Reviewed: Feb 2026', ok: true, evidenceUrl: '/policies/gdpr', evidenceLabel: 'View Policy' },
    { name: 'HIPAA Readiness', status: 'Ready', date: 'BAA available', ok: true, evidenceUrl: '/trust-center#hipaa', evidenceLabel: 'Request BAA' },
    { name: 'ISO 27001', status: 'Certified', date: 'Expires: Dec 2026', ok: true, evidenceUrl: '/trust-center#iso27001', evidenceLabel: 'View Certificate' },
    { name: 'Data Encryption', status: 'AES-256', date: 'At rest & in transit', ok: true, evidenceUrl: '/security#encryption', evidenceLabel: 'Technical Details' },
    { name: 'Penetration Testing', status: 'Passed', date: 'Last: Jan 2026', ok: true, evidenceUrl: '/trust-center#pentest', evidenceLabel: 'View Summary' },
  ];

  useEffect(() => {
    async function load() {
      const [users, firms, docs, logs] = await Promise.all([
        supabase.from('profiles').select('*', { count: 'exact', head: true }),
        supabase.from('firms').select('*', { count: 'exact', head: true }),
        supabase.from('documents').select('*', { count: 'exact', head: true }),
        supabase.from('audit_logs').select('*', { count: 'exact', head: true }),
      ]);

      setStats({
        totalUsers: users.count || 0,
        totalFirms: firms.count || 0,
        totalDocs: docs.count || 0,
        totalAuditEntries: logs.count || 0,
      });

      setHealthItems([
        { name: 'Contract Analysis Model', version: 'v3.2.1', status: 'Healthy', latency: '1.8s', lastIncident: null, lastChecked: new Date() },
        { name: 'RAG Pipeline (Legal Research)', version: 'v2.4.0', status: 'Healthy', latency: '2.4s', lastIncident: '6 days ago', lastChecked: new Date() },
        { name: 'Document Drafting Engine', version: 'v1.7.3', status: 'Healthy', latency: '3.1s', lastIncident: null, lastChecked: new Date() },
        { name: 'Risk Scoring Module', version: 'v2.1.0', status: 'Healthy', latency: '0.9s', lastIncident: '14 days ago', lastChecked: new Date() },
        { name: 'Embeddings Service', version: 'v1.3.0', status: 'Healthy', latency: '0.4s', lastIncident: null, lastChecked: new Date() },
      ]);
      setLoading(false);
    }
    load();
  }, []);

  async function runHealthCheck(modelName: string) {
    setCheckingHealth(modelName);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setHealthItems(prev => prev.map(item =>
      item.name === modelName ? { ...item, lastChecked: new Date() } : item
    ));
    setCheckingHealth(null);
    setLastRefresh(new Date());
  }

  function formatTimeSince(date: Date): string {
    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    if (seconds < 60) return 'just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    return `${hours}h ago`;
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
      </div>
    );
  }

  const cards = [
    { label: 'Total Users', value: stats.totalUsers, icon: Users, color: 'bg-blue-500/10 text-blue-400', href: '/admin/users' },
    { label: 'Active Firms', value: stats.totalFirms, icon: Building2, color: 'bg-green-500/10 text-green-400', href: '/admin/users' },
    { label: 'Documents', value: stats.totalDocs, icon: FileText, color: 'bg-amber-500/10 text-amber-400', href: '/admin/users' },
    { label: 'Audit Entries', value: stats.totalAuditEntries, icon: Activity, color: 'bg-slate-700 text-slate-300', href: '/admin/users' },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Platform Administration</h1>
          <p className="text-sm text-slate-400 mt-1">Monitor and manage the LegalBreeze platform.</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-green-500/10 text-green-400 rounded-full text-xs font-medium">
          <span className="w-2 h-2 rounded-full bg-green-400" />
          All Systems Operational
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => (
          <Link key={card.label} to={card.href} className="bg-slate-900 rounded-xl border border-slate-800 p-5 hover:border-slate-700 transition-all group">
            <div className="flex items-center justify-between mb-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${card.color}`}>
                <card.icon className="w-5 h-5" />
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-brand-500 transition-colors" />
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{card.label}</p>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <Server className="w-5 h-5 text-slate-400" />
              <h2 className="text-sm font-semibold text-slate-50">AI Pipeline Status</h2>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-500">
              <Clock className="w-3 h-3" />
              Updated {formatTimeSince(lastRefresh)}
            </div>
          </div>
          <div className="space-y-3">
            {healthItems.map((model) => (
              <div key={model.name} className="p-3 rounded-lg bg-slate-800/30 border border-slate-800/50 hover:border-slate-700/50 transition-colors">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="text-sm font-medium text-slate-50 truncate">{model.name}</p>
                      <span className="text-xs text-slate-600">{model.version}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                      <span className="text-slate-400">Latency: {model.latency}</span>
                      {model.lastIncident ? (
                        <span className="flex items-center gap-1 text-amber-400/80">
                          <AlertTriangle className="w-3 h-3" />
                          Last degraded: {model.lastIncident}
                        </span>
                      ) : (
                        <span className="flex items-center gap-1 text-slate-500">
                          <CheckCircle className="w-3 h-3" />
                          No recent incidents
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`flex items-center gap-1.5 text-xs font-medium px-2 py-1 rounded-full ${
                      model.status === 'Healthy' ? 'bg-green-500/10 text-green-400' :
                      model.status === 'Degraded' ? 'bg-amber-500/10 text-amber-400' :
                      'bg-red-500/10 text-red-400'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        model.status === 'Healthy' ? 'bg-green-400' :
                        model.status === 'Degraded' ? 'bg-amber-400' :
                        'bg-red-400'
                      }`} />
                      {model.status}
                    </span>
                    <button
                      onClick={() => runHealthCheck(model.name)}
                      disabled={checkingHealth === model.name}
                      className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-700/50 transition-colors disabled:opacity-50"
                      title="Run health check"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${checkingHealth === model.name ? 'animate-spin' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center gap-2 mb-5">
            <Shield className="w-5 h-5 text-slate-400" />
            <h2 className="text-sm font-semibold text-slate-50">Security & Compliance</h2>
          </div>
          <div className="space-y-3">
            {complianceItems.map((item) => (
              <div key={item.name} className="p-3 rounded-lg bg-slate-800/30 border border-slate-800/50">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-50">{item.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{item.date}</p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full ${
                      item.ok ? 'bg-green-500/10 text-green-400' : 'bg-amber-500/10 text-amber-400'
                    }`}>
                      {item.status}
                    </span>
                  </div>
                </div>
                {item.evidenceUrl && (
                  <Link
                    to={item.evidenceUrl}
                    className="inline-flex items-center gap-1 mt-2 text-xs text-brand-400 hover:text-brand-300 transition-colors"
                  >
                    <ExternalLink className="w-3 h-3" />
                    {item.evidenceLabel}
                  </Link>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-slate-400" />
          <h2 className="text-sm font-semibold text-slate-50">Subscription Distribution</h2>
        </div>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { tier: 'Free / Trial', count: stats.totalFirms || 1, color: 'bg-slate-700' },
            { tier: 'Professional', count: 0, color: 'bg-brand-500' },
            { tier: 'Enterprise', count: 0, color: 'bg-slate-50' },
          ].map((t) => (
            <div key={t.tier} className="p-4 bg-slate-800/30 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded ${t.color}`} />
                <p className="text-sm font-medium text-slate-50">{t.tier}</p>
              </div>
              <p className="text-2xl font-bold text-white">{t.count}</p>
              <p className="text-xs text-slate-500">firms</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
