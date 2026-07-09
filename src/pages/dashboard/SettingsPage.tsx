import { useState, useEffect } from 'react';
import { User, Building2, Bell, Shield, Loader2, Check } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

type Tab = 'profile' | 'firm' | 'notifications' | 'security';

export default function SettingsPage() {
  const { profile, refreshProfile } = useAuth();
  const [tab, setTab] = useState<Tab>('profile');
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [profileForm, setProfileForm] = useState({
    full_name: '',
    title: '',
    phone: '',
  });

  useEffect(() => {
    if (profile) {
      setProfileForm({
        full_name: profile.full_name || '',
        title: profile.title || '',
        phone: profile.phone || '',
      });
    }
  }, [profile]);

  async function handleSaveProfile(e: React.FormEvent) {
    e.preventDefault();
    if (!profile) return;
    setSaving(true);
    await supabase
      .from('profiles')
      .update({
        full_name: profileForm.full_name,
        title: profileForm.title,
        phone: profileForm.phone,
        updated_at: new Date().toISOString(),
      })
      .eq('id', profile.id);
    await refreshProfile();
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  const tabs: { key: Tab; label: string; icon: typeof User }[] = [
    { key: 'profile', label: 'Profile', icon: User },
    { key: 'firm', label: 'Firm', icon: Building2 },
    { key: 'notifications', label: 'Notifications', icon: Bell },
    { key: 'security', label: 'Security', icon: Shield },
  ];

  const inputClasses = 'w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-sm text-slate-400 mt-1">Manage your account, firm, and preferences.</p>
      </div>

      <div className="flex gap-1 bg-slate-900 rounded-xl p-1 w-fit border border-slate-800">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
              tab === t.key
                ? 'bg-slate-800 text-slate-50 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <t.icon className="w-4 h-4" />
            <span className="hidden sm:inline">{t.label}</span>
          </button>
        ))}
      </div>

      <div className="bg-slate-900 rounded-xl border border-slate-800 p-6">
        {tab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-6 max-w-lg">
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">Profile Information</h2>
              <p className="text-sm text-slate-400">Update your personal details and contact information.</p>
            </div>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-slate-700 border border-slate-600 flex items-center justify-center text-slate-50 text-xl font-bold">
                {profile?.full_name?.charAt(0)?.toUpperCase() || 'U'}
              </div>
              <div>
                <p className="text-sm font-medium text-slate-50">{profile?.email}</p>
                <p className="text-xs text-slate-400 capitalize">{profile?.role}</p>
              </div>
            </div>
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-1.5">Full Name</label>
              <input
                id="fullName"
                type="text"
                value={profileForm.full_name}
                onChange={(e) => setProfileForm((p) => ({ ...p, full_name: e.target.value }))}
                className={inputClasses}
              />
            </div>
            <div>
              <label htmlFor="title" className="block text-sm font-medium text-slate-300 mb-1.5">Job Title</label>
              <input
                id="title"
                type="text"
                value={profileForm.title}
                onChange={(e) => setProfileForm((p) => ({ ...p, title: e.target.value }))}
                className={inputClasses}
                placeholder="e.g., Managing Partner"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-sm font-medium text-slate-300 mb-1.5">Phone</label>
              <input
                id="phone"
                type="tel"
                value={profileForm.phone}
                onChange={(e) => setProfileForm((p) => ({ ...p, phone: e.target.value }))}
                className={inputClasses}
                placeholder="(555) 123-4567"
              />
            </div>
            <button type="submit" disabled={saving} className="btn-primary py-2.5 px-6 gap-2 disabled:opacity-60">
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : saved ? <><Check className="w-4 h-4" /> Saved</> : 'Save Changes'}
            </button>
          </form>
        )}

        {tab === 'firm' && (
          <div className="space-y-6 max-w-lg">
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">Firm Settings</h2>
              <p className="text-sm text-slate-400">Manage your firm's profile and subscription.</p>
            </div>
            {profile?.firm_id ? (
              <div className="p-6 bg-slate-800/30 rounded-xl border border-slate-800">
                <p className="text-sm text-slate-300">
                  Firm management is available for firm administrators. Contact your firm admin to update these settings.
                </p>
              </div>
            ) : (
              <div className="p-6 bg-brand-500/5 border border-brand-500/20 rounded-xl">
                <h3 className="text-sm font-semibold text-slate-50 mb-2">No Firm Associated</h3>
                <p className="text-sm text-slate-300 mb-4">
                  Create or join a firm to collaborate with team members, share documents, and access firm-wide analytics.
                </p>
                <button className="btn-primary text-sm py-2.5 px-5">Create a Firm</button>
              </div>
            )}
          </div>
        )}

        {tab === 'notifications' && (
          <div className="space-y-6 max-w-lg">
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">Notification Preferences</h2>
              <p className="text-sm text-slate-400">Choose how and when you want to be notified.</p>
            </div>
            {[
              { label: 'Document analysis complete', desc: 'Get notified when AI finishes analyzing a document', default: true },
              { label: 'High risk alerts', desc: 'Immediate notification for documents with high risk scores', default: true },
              { label: 'Weekly digest', desc: 'Summary of your practice analytics every Monday', default: false },
              { label: 'Product updates', desc: 'New features and improvements to LegalBreeze AI', default: true },
            ].map((pref) => (
              <div key={pref.label} className="flex items-start justify-between py-3 border-b border-slate-800/50 last:border-0">
                <div>
                  <p className="text-sm font-medium text-slate-50">{pref.label}</p>
                  <p className="text-xs text-slate-400 mt-0.5">{pref.desc}</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer shrink-0 ml-4">
                  <input type="checkbox" defaultChecked={pref.default} className="sr-only peer" />
                  <div className="w-10 h-5 bg-slate-700 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-brand-500/50 rounded-full peer peer-checked:after:translate-x-5 after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-slate-300 after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-brand-500 peer-checked:after:bg-slate-950" />
                </label>
              </div>
            ))}
          </div>
        )}

        {tab === 'security' && (
          <div className="space-y-6 max-w-lg">
            <div>
              <h2 className="text-lg font-semibold text-white mb-1">Security Settings</h2>
              <p className="text-sm text-slate-400">Manage your password and security preferences.</p>
            </div>
            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-50">Password</p>
                  <p className="text-xs text-slate-400 mt-0.5">Last changed: Never</p>
                </div>
                <button className="btn-outline text-xs px-4 py-2">Change Password</button>
              </div>
            </div>
            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-50">Two-Factor Authentication</p>
                  <p className="text-xs text-slate-400 mt-0.5">Add an extra layer of security to your account</p>
                </div>
                <button className="btn-outline text-xs px-4 py-2">Enable 2FA</button>
              </div>
            </div>
            <div className="p-4 bg-slate-800/30 rounded-xl border border-slate-800">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-50">Active Sessions</p>
                  <p className="text-xs text-slate-400 mt-0.5">1 active session</p>
                </div>
                <button className="text-xs font-medium text-red-400 hover:text-red-300">Sign out all devices</button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
