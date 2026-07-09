import { useState, useEffect } from 'react';
import {
  Building2, Search, Filter, Loader2, MoreVertical, Users, FileText,
  X, Calendar, TrendingUp, AlertCircle, CheckCircle2, Clock
} from 'lucide-react';
import { supabase } from '../../lib/supabase';
import type { Firm } from '../../lib/types';

interface FirmWithStats extends Firm {
  user_count?: number;
  document_count?: number;
}

export default function FirmManagement() {
  const [firms, setFirms] = useState<FirmWithStats[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [tierFilter, setTierFilter] = useState('all');
  const [selectedFirm, setSelectedFirm] = useState<FirmWithStats | null>(null);

  useEffect(() => {
    loadFirms();
  }, []);

  async function loadFirms() {
    setLoading(true);
    const { data: firmsData } = await supabase
      .from('firms')
      .select('*')
      .order('created_at', { ascending: false });

    if (firmsData) {
      const firmsWithStats = await Promise.all(
        firmsData.map(async (firm) => {
          const [users, docs] = await Promise.all([
            supabase.from('profiles').select('*', { count: 'exact', head: true }).eq('firm_id', firm.id),
            supabase.from('documents').select('*', { count: 'exact', head: true }).eq('firm_id', firm.id),
          ]);
          return {
            ...firm,
            user_count: users.count || 0,
            document_count: docs.count || 0,
          };
        })
      );
      setFirms(firmsWithStats as FirmWithStats[]);
    }
    setLoading(false);
  }

  async function updateFirmTier(firmId: string, newTier: string) {
    await supabase.from('firms').update({ subscription_tier: newTier }).eq('id', firmId);
    await loadFirms();
    setSelectedFirm(null);
  }

  async function updateFirmStatus(firmId: string, newStatus: string) {
    await supabase.from('firms').update({ subscription_status: newStatus }).eq('id', firmId);
    await loadFirms();
    setSelectedFirm(null);
  }

  const filtered = firms.filter((f) => {
    if (tierFilter !== 'all' && f.subscription_tier !== tierFilter) return false;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      return f.name.toLowerCase().includes(q);
    }
    return true;
  });

  const tierColors: Record<string, string> = {
    free: 'bg-slate-700 text-slate-300',
    professional: 'bg-brand-500/20 text-brand-400',
    enterprise: 'bg-accent-500/20 text-accent-400',
  };

  const statusColors: Record<string, string> = {
    active: 'text-green-400',
    trial: 'text-amber-400',
    expired: 'text-red-400',
    cancelled: 'text-slate-500',
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Firm Management</h1>
          <p className="text-sm text-slate-400 mt-1">Manage all registered firms, subscriptions, and usage.</p>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Building2 className="w-4 h-4" />
          {firms.length} total firms
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by firm name..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
          />
        </div>
        <div className="relative">
          <select
            value={tierFilter}
            onChange={(e) => setTierFilter(e.target.value)}
            className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
          >
            <option value="all">All Tiers</option>
            <option value="free">Free / Trial</option>
            <option value="professional">Professional</option>
            <option value="enterprise">Enterprise</option>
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
            <Building2 className="w-12 h-12 text-slate-600 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-50 mb-1">
              {firms.length === 0 ? 'No firms registered yet' : 'No firms match your search'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-slate-800/50 border-b border-slate-800">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Firm</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Tier</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Users</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Docs</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Created</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/50">
                {filtered.map((firm) => (
                  <tr key={firm.id} className="hover:bg-slate-800/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-lg bg-slate-700 flex items-center justify-center shrink-0">
                          <Building2 className="w-4 h-4 text-slate-400" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-50 truncate">{firm.name}</p>
                          <p className="text-xs text-slate-500 capitalize">{firm.size} firm</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className={`text-xs font-medium capitalize px-2 py-1 rounded ${tierColors[firm.subscription_tier]}`}>
                        {firm.subscription_tier}
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className={`inline-flex items-center gap-1.5 text-xs font-medium ${statusColors[firm.subscription_status]}`}>
                        {firm.subscription_status === 'active' && <CheckCircle2 className="w-3 h-3" />}
                        {firm.subscription_status === 'trial' && <Clock className="w-3 h-3" />}
                        {firm.subscription_status === 'expired' && <AlertCircle className="w-3 h-3" />}
                        <span className="capitalize">{firm.subscription_status}</span>
                      </span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-slate-300">{firm.user_count}</span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-sm text-slate-300">{firm.document_count}</span>
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      <span className="text-xs text-slate-400">{new Date(firm.created_at).toLocaleDateString()}</span>
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <button
                        onClick={() => setSelectedFirm(firm)}
                        className="p-1.5 text-slate-400 hover:text-slate-50 hover:bg-slate-800 rounded-lg transition-colors"
                      >
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedFirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/60" onClick={() => setSelectedFirm(null)} />
          <div className="relative bg-slate-900 rounded-2xl shadow-xl border border-slate-800 max-w-lg w-full p-6 animate-fade-in-up max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-white">Firm Details</h3>
              <button onClick={() => setSelectedFirm(null)} className="text-slate-400 hover:text-slate-50">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-slate-800/30 rounded-xl">
                <div className="w-14 h-14 rounded-xl bg-slate-700 flex items-center justify-center">
                  <Building2 className="w-7 h-7 text-slate-400" />
                </div>
                <div>
                  <p className="text-base font-semibold text-slate-50">{selectedFirm.name}</p>
                  <p className="text-sm text-slate-400 capitalize">{selectedFirm.size} firm</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-800/30 rounded-lg">
                  <p className="text-xs text-slate-500 mb-0.5">Users</p>
                  <p className="text-lg font-bold text-slate-50">{selectedFirm.user_count}</p>
                </div>
                <div className="p-3 bg-slate-800/30 rounded-lg">
                  <p className="text-xs text-slate-500 mb-0.5">Documents</p>
                  <p className="text-lg font-bold text-slate-50">{selectedFirm.document_count}</p>
                </div>
                <div className="p-3 bg-slate-800/30 rounded-lg">
                  <p className="text-xs text-slate-500 mb-0.5">Created</p>
                  <p className="text-sm font-medium text-slate-50">{new Date(selectedFirm.created_at).toLocaleDateString()}</p>
                </div>
                <div className="p-3 bg-slate-800/30 rounded-lg">
                  <p className="text-xs text-slate-500 mb-0.5">Trial Ends</p>
                  <p className="text-sm font-medium text-slate-50">
                    {selectedFirm.trial_ends_at ? new Date(selectedFirm.trial_ends_at).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Subscription Tier</label>
                  <select
                    value={selectedFirm.subscription_tier}
                    onChange={(e) => updateFirmTier(selectedFirm.id, e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  >
                    <option value="free">Free / Trial</option>
                    <option value="professional">Professional</option>
                    <option value="enterprise">Enterprise</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Subscription Status</label>
                  <select
                    value={selectedFirm.subscription_status}
                    onChange={(e) => updateFirmStatus(selectedFirm.id, e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
                  >
                    <option value="trial">Trial</option>
                    <option value="active">Active</option>
                    <option value="expired">Expired</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              {selectedFirm.practice_areas && selectedFirm.practice_areas.length > 0 && (
                <div>
                  <p className="text-xs font-medium text-slate-400 mb-2">Practice Areas</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedFirm.practice_areas.map((area: string) => (
                      <span key={area} className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded capitalize">
                        {area}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-3 pt-2">
                <button className="btn-outline flex-1 py-2.5 gap-1.5 text-sm">
                  <Users className="w-4 h-4" />
                  View Users
                </button>
                <button className="btn-outline flex-1 py-2.5 gap-1.5 text-sm">
                  <FileText className="w-4 h-4" />
                  View Docs
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
