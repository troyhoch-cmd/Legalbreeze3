import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, Upload, Search, TrendingUp, Clock, AlertTriangle,
  ArrowRight, BarChart3, CheckCircle2, Loader2, PenTool, Sparkles,
  BookOpen, Users, Settings, Zap, Target, Shield, Link2, Eye,
  FileSearch, FolderOpen, ExternalLink, Play, AlertCircle, History
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { checkAiHealth } from '../../lib/api';
import type { Document } from '../../lib/types';
import type { ModelHealth } from '../../lib/api';

interface Stats {
  totalDocs: number;
  analyzedDocs: number;
  avgRiskScore: number;
  recentActivity: number;
}

const starterTasks = [
  {
    id: 'upload',
    title: 'Upload your first document',
    desc: 'Upload a contract, brief, or other legal document to analyze with AI',
    icon: Upload,
    href: '/dashboard/documents',
    cta: 'Upload Document',
    priority: 1,
  },
  {
    id: 'research',
    title: 'Run an AI research query',
    desc: 'Ask a legal question and get source-linked answers from case law',
    icon: Search,
    href: '/dashboard/research',
    cta: 'Start Research',
    priority: 2,
  },
  {
    id: 'draft',
    title: 'Generate your first draft',
    desc: 'Use AI to draft a motion, letter, or agreement from a template',
    icon: PenTool,
    href: '/dashboard/drafting',
    cta: 'Start Drafting',
    priority: 3,
  },
];

const roleQuickActions = {
  attorney: [
    { label: 'Review a Contract', icon: FileText, href: '/dashboard/documents', desc: 'AI-powered clause analysis', badge: 'Most Used' },
    { label: 'Legal Research', icon: Search, href: '/dashboard/research', desc: 'Source-linked answers', badge: null },
    { label: 'Draft Document', icon: PenTool, href: '/dashboard/drafting', desc: 'AI-assisted drafting', badge: null },
    { label: 'Matter Summary', icon: FileSearch, href: '/dashboard/documents', desc: 'Extract key facts', badge: 'New' },
  ],
  paralegal: [
    { label: 'Upload Documents', icon: Upload, href: '/dashboard/documents', desc: 'Add to knowledge base', badge: null },
    { label: 'Research Support', icon: Search, href: '/dashboard/research', desc: 'Find relevant case law', badge: null },
    { label: 'Prepare Draft', icon: PenTool, href: '/dashboard/drafting', desc: 'First-pass document prep', badge: null },
    { label: 'Knowledge Search', icon: FolderOpen, href: '/dashboard/documents', desc: 'Find firm precedent', badge: null },
  ],
  admin: [
    { label: 'Team Settings', icon: Users, href: '/dashboard/settings', desc: 'Manage permissions', badge: null },
    { label: 'Usage Analytics', icon: BarChart3, href: '/dashboard/analytics', desc: 'Track adoption', badge: null },
    { label: 'Integrations', icon: Settings, href: '/dashboard/integrations', desc: 'Connect tools', badge: null },
    { label: 'Audit Logs', icon: History, href: '/dashboard/settings', desc: 'Review activity', badge: null },
  ],
};

const matterWidgets = [
  { label: 'Pending Review', count: 0, icon: AlertCircle, color: 'text-amber-400 bg-amber-500/10', href: '/dashboard/documents' },
  { label: 'Drafts in Progress', count: 0, icon: PenTool, color: 'text-blue-400 bg-blue-500/10', href: '/dashboard/drafting' },
  { label: 'Research Active', count: 0, icon: Search, color: 'text-emerald-400 bg-emerald-500/10', href: '/dashboard/research' },
];

const trustIndicators = [
  { icon: Link2, label: 'Source-linked', desc: 'All citations verified' },
  { icon: Eye, label: 'Review required', desc: 'Before client delivery' },
  { icon: Shield, label: 'Audit trail', desc: 'Every action logged' },
];

export default function DashboardOverview() {
  const { profile } = useAuth();
  const [stats, setStats] = useState<Stats>({ totalDocs: 0, analyzedDocs: 0, avgRiskScore: 0, recentActivity: 0 });
  const [recentDocs, setRecentDocs] = useState<Document[]>([]);
  const [models, setModels] = useState<ModelHealth[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const [docsRes, countRes, healthRes] = await Promise.all([
        supabase.from('documents').select('*').order('created_at', { ascending: false }).limit(5),
        supabase.from('documents').select('*', { count: 'exact', head: true }),
        checkAiHealth(),
      ]);

      const allDocs = docsRes.data || [];
      const analyzed = allDocs.filter((d) => d.status === 'analyzed');
      const avgRisk = analyzed.length > 0
        ? Math.round(analyzed.reduce((sum, d) => sum + (d.ai_risk_score || 0), 0) / analyzed.length)
        : 0;

      setStats({
        totalDocs: countRes.count || 0,
        analyzedDocs: analyzed.length,
        avgRiskScore: avgRisk,
        recentActivity: allDocs.length,
      });
      setRecentDocs(allDocs as Document[]);
      if (healthRes.data?.models) setModels(healthRes.data.models);
      setLoading(false);
    }
    load();
  }, []);

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
      </div>
    );
  }

  const statCards = [
    { label: 'Total Documents', value: stats.totalDocs, icon: FileText, color: 'bg-blue-500/10 text-blue-400 border-blue-500/20' },
    { label: 'AI Analyzed', value: stats.analyzedDocs, icon: CheckCircle2, color: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20' },
    { label: 'Avg Risk Score', value: stats.avgRiskScore, icon: AlertTriangle, color: 'bg-amber-500/10 text-amber-400 border-amber-500/20' },
    { label: 'This Week', value: stats.recentActivity, icon: TrendingUp, color: 'bg-slate-800 text-slate-300 border-slate-700' },
  ];

  const isNewUser = stats.totalDocs === 0;
  const userRole = profile?.role || 'user';
  const isPlatformAdmin = userRole === 'platform_admin';
  const isAdmin = userRole === 'admin' || isPlatformAdmin;
  const isParalegal = userRole === 'paralegal';

  const quickActions = isAdmin ? roleQuickActions.admin :
                       isParalegal ? roleQuickActions.paralegal :
                       roleQuickActions.attorney;

  const roleLabel = isAdmin ? 'Admin' : isParalegal ? 'Paralegal' : 'Attorney';

  if (isNewUser) {
    return (
      <div className="space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-white">
              Welcome, {profile?.full_name?.split(' ')[0] || 'there'}
            </h1>
            <p className="text-sm text-slate-400 mt-1">Let's get you set up with LegalBreeze AI.</p>
          </div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-brand-500/10 text-brand-400 border border-brand-500/20">
            {roleLabel} View
          </span>
        </div>

        <div className="p-6 rounded-2xl border border-brand-500/30 bg-gradient-to-br from-brand-500/10 to-transparent">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-brand-500/20 flex items-center justify-center shrink-0">
              <Sparkles className="w-6 h-6 text-brand-400" />
            </div>
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-50 mb-2">
                Get your first AI-powered output in 5 minutes
              </h2>
              <p className="text-sm text-slate-300 mb-4">
                Complete these starter tasks to activate your workspace and see LegalBreeze in action.
              </p>
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Target className="w-4 h-4 text-brand-500" />
                <span>Most firms complete setup in under 15 minutes</span>
              </div>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4">
          {starterTasks.map((task) => (
            <Link
              key={task.id}
              to={task.href}
              className="group p-6 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-brand-500/30 hover:bg-slate-900/70 transition-all duration-200"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-lg bg-slate-800 group-hover:bg-brand-500/20 flex items-center justify-center shrink-0 transition-colors">
                  <task.icon className="w-5 h-5 text-slate-400 group-hover:text-brand-400 transition-colors" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-xs font-semibold text-brand-500 bg-brand-500/10 px-2 py-0.5 rounded">
                      Step {task.priority}
                    </span>
                  </div>
                  <h3 className="text-sm font-semibold text-slate-100 mb-1">{task.title}</h3>
                  <p className="text-xs text-slate-400 leading-relaxed mb-3">{task.desc}</p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-medium text-brand-400 group-hover:text-brand-300">
                    {task.cta}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        <div className="p-5 rounded-xl border border-slate-800 bg-slate-900/30">
          <div className="flex items-center gap-2 mb-4">
            <Shield className="w-4 h-4 text-brand-500" />
            <h3 className="text-sm font-semibold text-slate-100">Trust & Defensibility Built In</h3>
          </div>
          <div className="grid sm:grid-cols-3 gap-4">
            {trustIndicators.map((item) => (
              <div key={item.label} className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <item.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-200">{item.label}</p>
                  <p className="text-xs text-slate-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-brand-500" />
              <h3 className="text-sm font-semibold text-slate-100">Quick Actions for {roleLabel}s</h3>
            </div>
            <div className="space-y-2">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  to={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors group"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 group-hover:border-brand-500/20 transition-colors">
                    <action.icon className="w-4 h-4 text-brand-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-50">{action.label}</p>
                      {action.badge && (
                        <span className={`text-[0.6rem] font-bold px-1.5 py-0.5 rounded ${
                          action.badge === 'New' ? 'bg-accent-500/10 text-accent-400' : 'bg-brand-500/10 text-brand-400'
                        }`}>
                          {action.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">{action.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
            <div className="flex items-center gap-2 mb-4">
              <BookOpen className="w-4 h-4 text-brand-500" />
              <h3 className="text-sm font-semibold text-slate-100">Getting Started Resources</h3>
            </div>
            <div className="space-y-3">
              <a
                href="https://docs.legalbreeze.ai"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 transition-colors">
                  <FileText className="w-4 h-4 text-slate-400 group-hover:text-brand-500" />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-slate-50">Documentation</p>
                  <p className="text-xs text-slate-400">Learn how to use all features</p>
                </div>
                <ExternalLink className="w-4 h-4 text-slate-500" />
              </a>
              <Link
                to="/contact"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 transition-colors">
                  <Users className="w-4 h-4 text-slate-400 group-hover:text-brand-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-50">Schedule Onboarding Call</p>
                  <p className="text-xs text-slate-400">15-min walkthrough with our team</p>
                </div>
              </Link>
              <Link
                to="/demo/contract"
                className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors group"
              >
                <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 transition-colors">
                  <Play className="w-4 h-4 text-slate-400 group-hover:text-brand-500" />
                </div>
                <div>
                  <p className="text-sm font-medium text-slate-50">Try Interactive Demo</p>
                  <p className="text-xs text-slate-400">See contract review in action</p>
                </div>
              </Link>
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
          <div className="flex items-center gap-2 mb-3">
            <Clock className="w-4 h-4 text-brand-500" />
            <h3 className="text-sm font-semibold text-slate-50">AI Models Status</h3>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {(models.length > 0 ? models : [
              { model: 'Contract Analysis', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
              { model: 'Legal Research RAG', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
              { model: 'Document Drafting', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
            ]).map((m) => (
              <div key={m.model} className="flex items-center gap-2">
                <span className={`w-2 h-2 rounded-full ${
                  m.status === 'operational' ? 'bg-green-400' :
                  m.status === 'degraded' ? 'bg-amber-400' : 'bg-red-400'
                }`} />
                <span className="text-xs text-slate-300">{m.model}</span>
                <span className={`text-xs ${
                  m.status === 'operational' ? 'text-green-400' :
                  m.status === 'degraded' ? 'text-amber-400' : 'text-red-400'
                }`}>
                  {m.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">
            {greeting()}, {profile?.full_name?.split(' ')[0] || 'there'}
          </h1>
          <p className="text-sm text-slate-400 mt-1">Here's what's happening in your practice today.</p>
        </div>
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-slate-800 text-slate-300 border border-slate-700">
            {roleLabel} View
          </span>
          <Link to="/dashboard/documents" className="btn-outline text-xs px-4 py-2 gap-1.5">
            <Upload className="w-3.5 h-3.5" />
            Upload Document
          </Link>
          <Link to="/dashboard/research" className="btn-primary text-xs px-4 py-2 gap-1.5">
            <Search className="w-3.5 h-3.5" />
            AI Research
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div key={card.label} className={`bg-slate-900 rounded-xl border p-5 hover:border-slate-600 transition-colors ${card.color.includes('border') ? card.color : 'border-slate-800'}`}>
            <div className="flex items-center justify-between mb-3">
              <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${card.color.split(' ').slice(0, 2).join(' ')}`}>
                <card.icon className="w-4.5 h-4.5" />
              </div>
            </div>
            <p className="text-2xl font-bold text-white">{card.value}</p>
            <p className="text-xs text-slate-400 mt-0.5">{card.label}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {matterWidgets.map((widget) => (
          <Link
            key={widget.label}
            to={widget.href}
            className="p-4 rounded-xl border border-slate-800 bg-slate-900/50 hover:border-slate-700 hover:bg-slate-900/70 transition-all group"
          >
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${widget.color}`}>
                <widget.icon className="w-5 h-5" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-lg font-bold text-white">{widget.count}</p>
                <p className="text-xs text-slate-400">{widget.label}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-600 ml-auto group-hover:text-brand-500 transition-colors" />
            </div>
          </Link>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 rounded-xl border border-slate-800">
          <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
            <h2 className="text-sm font-semibold text-slate-50">Recent Documents</h2>
            <Link to="/dashboard/documents" className="text-xs font-medium text-brand-500 hover:text-brand-400 flex items-center gap-1">
              View All <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          {recentDocs.length === 0 ? (
            <div className="p-10 text-center">
              <FileText className="w-10 h-10 text-slate-600 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-50 mb-1">No documents yet</p>
              <p className="text-xs text-slate-400 mb-4">Upload your first document to get started with AI analysis.</p>
              <Link to="/dashboard/documents" className="btn-primary text-xs px-4 py-2">
                Upload Document
              </Link>
            </div>
          ) : (
            <div className="divide-y divide-slate-800/50">
              {recentDocs.map((doc) => (
                <div key={doc.id} className="flex items-center justify-between px-5 py-3.5 hover:bg-slate-800/30 transition-colors">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                      <FileText className="w-4 h-4 text-slate-300" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-slate-50 truncate">{doc.name}</p>
                      <p className="text-xs text-slate-500 capitalize">{doc.type}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      doc.status === 'analyzed' ? 'bg-green-500/10 text-green-400' :
                      doc.status === 'processing' ? 'bg-amber-500/10 text-amber-400' :
                      doc.status === 'error' ? 'bg-red-500/10 text-red-400' :
                      'bg-slate-800 text-slate-300'
                    }`}>
                      {doc.status === 'error' ? 'needs retry' : doc.status}
                    </span>
                    {doc.ai_risk_score > 0 && (
                      <span className={`text-xs font-semibold ${
                        doc.ai_risk_score >= 70 ? 'text-red-400' :
                        doc.ai_risk_score >= 40 ? 'text-amber-400' :
                        'text-green-400'
                      }`}>
                        {doc.ai_risk_score}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="space-y-6">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Zap className="w-4 h-4 text-brand-500" />
              <h2 className="text-sm font-semibold text-slate-50">Quick Actions</h2>
              <span className="ml-auto text-[0.6rem] font-semibold text-slate-500 bg-slate-800 px-1.5 py-0.5 rounded">
                {roleLabel}
              </span>
            </div>
            <div className="space-y-2">
              {quickActions.slice(0, 4).map((action) => (
                <Link
                  key={action.label}
                  to={action.href}
                  className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-800 transition-colors group focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/50"
                >
                  <div className="w-9 h-9 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center shrink-0 group-hover:bg-brand-500/10 group-hover:border-brand-500/20 transition-colors">
                    <action.icon className="w-4 h-4 text-brand-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-slate-50">{action.label}</p>
                      {action.badge && (
                        <span className={`text-[0.6rem] font-bold px-1.5 py-0.5 rounded ${
                          action.badge === 'New' ? 'bg-accent-500/10 text-accent-400' : 'bg-brand-500/10 text-brand-400'
                        }`}>
                          {action.badge}
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-slate-400">{action.desc}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
            <div className="flex items-center gap-2 mb-3">
              <Clock className="w-4 h-4 text-brand-500" />
              <h3 className="text-sm font-semibold text-slate-50">AI Models Status</h3>
            </div>
            <div className="space-y-3">
              {(models.length > 0 ? models : [
                { model: 'Contract Analysis', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
                { model: 'Legal Research RAG', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
                { model: 'Document Drafting', status: 'operational' as const, total_calls: 0, avg_latency_ms: 0, success_rate: 100 },
              ]).map((m) => (
                <div key={m.model} className="flex items-center justify-between">
                  <span className="text-xs text-slate-300">{m.model}</span>
                  <span className={`flex items-center gap-1.5 text-xs ${
                    m.status === 'operational' ? 'text-green-400' :
                    m.status === 'degraded' ? 'text-amber-400' : 'text-red-400'
                  }`}>
                    <span className={`w-1.5 h-1.5 rounded-full ${
                      m.status === 'operational' ? 'bg-green-400' :
                      m.status === 'degraded' ? 'bg-amber-400' : 'bg-red-400'
                    }`} />
                    {m.status.charAt(0).toUpperCase() + m.status.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="p-4 rounded-xl border border-slate-800 bg-slate-900/50">
            <div className="flex items-center gap-2 mb-3">
              <Shield className="w-4 h-4 text-brand-500" />
              <h3 className="text-xs font-semibold text-slate-300">Defensibility</h3>
            </div>
            <div className="space-y-2">
              {trustIndicators.map((item) => (
                <div key={item.label} className="flex items-center gap-2">
                  <item.icon className="w-3.5 h-3.5 text-slate-500" strokeWidth={1.5} />
                  <span className="text-xs text-slate-400">{item.label}</span>
                </div>
              ))}
            </div>
            <Link to="/security" className="text-xs font-medium text-brand-500 hover:text-brand-400 mt-3 inline-flex items-center gap-1">
              View Security
              <ExternalLink className="w-3 h-3" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
