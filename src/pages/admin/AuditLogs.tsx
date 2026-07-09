import { useState, useEffect } from 'react';
import {
  Activity, Search, Filter, Loader2, Clock, User,
  Settings, LogIn, LogOut, Upload, Trash2, Eye, ChevronLeft, ChevronRight
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { AuditLog } from '../../lib/types';

interface AuditLogWithUser extends AuditLog {
  user_email?: string;
  user_name?: string;
  firm_name?: string;
}

const ACTION_ICONS: Record<string, typeof Activity> = {
  login: LogIn,
  logout: LogOut,
  document_upload: Upload,
  document_delete: Trash2,
  document_view: Eye,
  settings_change: Settings,
  user_create: User,
  default: Activity,
};

const ACTION_COLORS: Record<string, string> = {
  login: 'bg-green-500/10 text-green-400',
  logout: 'bg-slate-700 text-slate-400',
  document_upload: 'bg-brand-500/10 text-brand-400',
  document_delete: 'bg-red-500/10 text-red-400',
  document_view: 'bg-blue-500/10 text-blue-400',
  settings_change: 'bg-amber-500/10 text-amber-400',
  user_create: 'bg-accent-500/10 text-accent-400',
  default: 'bg-slate-800 text-slate-400',
};

type TimeFilter = '1h' | '24h' | '7d' | '30d' | 'all';

export default function AuditLogs() {
  const [logs, setLogs] = useState<AuditLogWithUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [actionFilter, setActionFilter] = useState('all');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('24h');
  const [page, setPage] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const pageSize = 50;

  useEffect(() => {
    loadLogs();
  }, [page, actionFilter, timeFilter]);

  function getTimeFilterDate(filter: TimeFilter): string | null {
    if (filter === 'all') return null;
    const now = new Date();
    switch (filter) {
      case '1h': return new Date(now.getTime() - 60 * 60 * 1000).toISOString();
      case '24h': return new Date(now.getTime() - 24 * 60 * 60 * 1000).toISOString();
      case '7d': return new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000).toISOString();
      case '30d': return new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000).toISOString();
      default: return null;
    }
  }

  async function loadLogs() {
    setLoading(true);

    let query = supabase
      .from('audit_logs')
      .select('*', { count: 'exact' })
      .order('created_at', { ascending: false })
      .range(page * pageSize, (page + 1) * pageSize - 1);

    if (actionFilter !== 'all') {
      query = query.eq('action', actionFilter);
    }

    const timeDate = getTimeFilterDate(timeFilter);
    if (timeDate) {
      query = query.gte('created_at', timeDate);
    }

    const { data, count } = await query;

    if (data) {
      const userIds = [...new Set(data.map(log => log.user_id).filter(Boolean))];
      const firmIds = [...new Set(data.map(log => log.firm_id).filter(Boolean))];

      const [usersRes, firmsRes] = await Promise.all([
        userIds.length > 0 ? supabase.from('profiles').select('id, email, full_name').in('id', userIds) : { data: [] },
        firmIds.length > 0 ? supabase.from('firms').select('id, name').in('id', firmIds) : { data: [] },
      ]);

      const usersMap = new Map((usersRes.data || []).map(u => [u.id, u]));
      const firmsMap = new Map((firmsRes.data || []).map(f => [f.id, f]));

      const logsWithUsers = data.map(log => ({
        ...log,
        user_email: usersMap.get(log.user_id)?.email,
        user_name: usersMap.get(log.user_id)?.full_name,
        firm_name: firmsMap.get(log.firm_id)?.name,
      }));

      setLogs(logsWithUsers as AuditLogWithUser[]);
      setTotalCount(count || 0);
    }
    setLoading(false);
  }

  const filtered = logs.filter((log) => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return (
        log.action.toLowerCase().includes(q) ||
        log.user_email?.toLowerCase().includes(q) ||
        log.user_name?.toLowerCase().includes(q) ||
        log.resource_type?.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const totalPages = Math.ceil(totalCount / pageSize);

  function formatAction(action: string): string {
    return action.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Audit Logs</h1>
          <p className="text-sm text-slate-400 mt-1">Track all platform activity and user actions.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Activity className="w-4 h-4" />
          {totalCount.toLocaleString()} total entries
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by action, user, or resource..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
          />
        </div>
        <div className="relative">
          <select
            value={timeFilter}
            onChange={(e) => { setTimeFilter(e.target.value as TimeFilter); setPage(0); }}
            className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          >
            <option value="1h">Last Hour</option>
            <option value="24h">Last 24 Hours</option>
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>
          <Clock className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
        </div>
        <div className="relative">
          <select
            value={actionFilter}
            onChange={(e) => { setActionFilter(e.target.value); setPage(0); }}
            className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          >
            <option value="all">All Actions</option>
            <option value="login">Login</option>
            <option value="logout">Logout</option>
            <option value="document_upload">Document Upload</option>
            <option value="document_delete">Document Delete</option>
            <option value="document_view">Document View</option>
            <option value="settings_change">Settings Change</option>
          </select>
          <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
        </div>
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 px-6">
            <Activity className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-50 mb-1">
              {logs.length === 0 ? 'No audit logs yet' : 'No logs match your search'}
            </p>
          </div>
        ) : (
          <>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-slate-800/50 border-b border-slate-800">
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Action</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">User</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Firm</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Resource</th>
                    <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Timestamp</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/50">
                  {filtered.map((log) => {
                    const Icon = ACTION_ICONS[log.action] || ACTION_ICONS.default;
                    const colorClass = ACTION_COLORS[log.action] || ACTION_COLORS.default;
                    return (
                      <tr key={log.id} className="hover:bg-slate-800/30 transition-colors">
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-3">
                            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${colorClass}`}>
                              <Icon className="w-4 h-4" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-slate-50">{formatAction(log.action)}</p>
                              {log.ip_address && (
                                <p className="text-xs text-slate-500">{log.ip_address}</p>
                              )}
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 hidden md:table-cell">
                          <div>
                            <p className="text-sm text-slate-300 truncate max-w-[150px]">
                              {log.user_name || 'Unknown'}
                            </p>
                            <p className="text-xs text-slate-500 truncate max-w-[150px]">
                              {log.user_email || log.user_id?.slice(0, 8)}
                            </p>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 hidden lg:table-cell">
                          <span className="text-sm text-slate-400 truncate max-w-[120px] block">
                            {log.firm_name || 'N/A'}
                          </span>
                        </td>
                        <td className="px-5 py-3.5 hidden lg:table-cell">
                          {log.resource_type && (
                            <span className="text-xs text-slate-400 bg-slate-800 px-2 py-1 rounded capitalize">
                              {log.resource_type}
                            </span>
                          )}
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-1.5 text-xs text-slate-400">
                            <Clock className="w-3 h-3" />
                            <span>{new Date(log.created_at).toLocaleString()}</span>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between px-5 py-3 border-t border-slate-800">
              <p className="text-xs text-slate-500">
                Showing {page * pageSize + 1} - {Math.min((page + 1) * pageSize, totalCount)} of {totalCount}
              </p>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setPage(Math.max(0, page - 1))}
                  disabled={page === 0}
                  className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-slate-50 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs text-slate-400">
                  Page {page + 1} of {totalPages || 1}
                </span>
                <button
                  onClick={() => setPage(Math.min(totalPages - 1, page + 1))}
                  disabled={page >= totalPages - 1}
                  className="p-1.5 rounded-lg border border-slate-700 text-slate-400 hover:text-slate-50 hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
