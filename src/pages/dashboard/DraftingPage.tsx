import { useState, useEffect } from 'react';
import {
  PenTool, Loader2, Copy, CheckCircle2, Trash2, Clock,
  ChevronDown, Sparkles, FileText, X
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { draftDocument } from '../../lib/api';

interface Draft {
  id: string;
  title: string;
  draft_type: string;
  prompt: string;
  content: string;
  created_at: string;
}

const DRAFT_TYPES = [
  { value: 'contract', label: 'Contract / Agreement' },
  { value: 'brief', label: 'Legal Brief' },
  { value: 'memo', label: 'Legal Memo' },
  { value: 'letter', label: 'Demand / Cover Letter' },
  { value: 'clause', label: 'Contract Clause' },
  { value: 'other', label: 'Other' },
];

const TEMPLATES = [
  { label: 'Service Agreement', type: 'contract', prompt: 'Draft a professional services agreement between a technology consulting firm and a client company. Include payment terms, IP ownership, confidentiality, and termination clauses.' },
  { label: 'NDA', type: 'contract', prompt: 'Draft a mutual non-disclosure agreement for two companies exploring a potential business partnership. Include standard confidentiality obligations, permitted disclosures, and a 2-year term.' },
  { label: 'Force Majeure Clause', type: 'clause', prompt: 'Draft a comprehensive force majeure clause suitable for a commercial services agreement, covering natural disasters, government actions, pandemics, and cybersecurity incidents.' },
  { label: 'Demand Letter', type: 'letter', prompt: 'Draft a professional demand letter for an unpaid invoice totaling $50,000 for services rendered under a contract. Include a 30-day deadline and reference to potential legal action.' },
  { label: 'Legal Memo', type: 'memo', prompt: 'Draft a legal memorandum analyzing the enforceability of non-compete agreements in California, including recent case law and practical recommendations for employers.' },
  { label: 'Motion Brief', type: 'brief', prompt: 'Draft the structure and key arguments for a motion to dismiss based on lack of personal jurisdiction in a commercial dispute involving a foreign defendant.' },
];

export default function DraftingPage() {
  const { profile } = useAuth();
  const [drafts, setDrafts] = useState<Draft[]>([]);
  const [drafting, setDrafting] = useState(false);
  const [currentDraft, setCurrentDraft] = useState<Draft | null>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({ title: '', draft_type: 'contract', prompt: '' });
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadDrafts();
  }, []);

  async function loadDrafts() {
    if (!profile?.firm_id) return;
    const { data } = await supabase
      .from('document_drafts')
      .select('id, title, draft_type, prompt, content, created_at')
      .eq('firm_id', profile.firm_id)
      .order('created_at', { ascending: false })
      .limit(20);
    setDrafts((data || []) as Draft[]);
  }

  async function handleDraft(e: React.FormEvent) {
    e.preventDefault();
    if (!form.prompt.trim() || drafting) return;
    setError(null);
    setDrafting(true);

    const { data, error: apiError } = await draftDocument(
      form.prompt,
      form.draft_type,
      form.title || undefined
    );

    if (apiError || !data) {
      setError(apiError || 'Drafting failed. Please try again.');
    } else {
      const newDraft: Draft = {
        id: data.id,
        title: data.title,
        draft_type: data.draft_type,
        prompt: form.prompt,
        content: data.content,
        created_at: new Date().toISOString(),
      };
      setCurrentDraft(newDraft);
      setForm({ title: '', draft_type: 'contract', prompt: '' });
      await loadDrafts();
    }

    setDrafting(false);
  }

  async function handleDelete(id: string) {
    await supabase.from('document_drafts').delete().eq('id', id);
    setDrafts((prev) => prev.filter((d) => d.id !== id));
    if (currentDraft?.id === id) setCurrentDraft(null);
  }

  function applyTemplate(t: typeof TEMPLATES[0]) {
    setForm({ title: t.label, draft_type: t.type, prompt: t.prompt });
    setCurrentDraft(null);
  }

  async function handleCopy() {
    if (!currentDraft?.content) return;
    await navigator.clipboard.writeText(currentDraft.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  const inputClasses = 'w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Document Drafting</h1>
        <p className="text-sm text-slate-400 mt-1">Generate professional legal documents and clauses with AI.</p>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-5">
          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
            <h2 className="text-sm font-semibold text-slate-50 mb-4">Quick Templates</h2>
            <div className="grid sm:grid-cols-3 gap-3">
              {TEMPLATES.map((t) => (
                <button
                  key={t.label}
                  onClick={() => applyTemplate(t)}
                  className="text-left p-3.5 rounded-xl border border-slate-700 hover:border-brand-500/30 hover:bg-slate-800 transition-all group"
                >
                  <Sparkles className="w-4 h-4 text-slate-500 group-hover:text-brand-500 mb-2 transition-colors" />
                  <p className="text-sm font-medium text-slate-200">{t.label}</p>
                  <p className="text-xs text-slate-500 mt-0.5 capitalize">{t.type}</p>
                </button>
              ))}
            </div>
          </div>

          <div className="bg-slate-900 rounded-xl border border-slate-800 p-5">
            <h2 className="text-sm font-semibold text-slate-50 mb-4">Draft a Document</h2>
            <form onSubmit={handleDraft} className="space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Title (optional)</label>
                  <input
                    type="text"
                    value={form.title}
                    onChange={(e) => setForm((p) => ({ ...p, title: e.target.value }))}
                    placeholder="e.g., Service Agreement v2"
                    className={inputClasses}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1.5">Document Type</label>
                  <div className="relative">
                    <select
                      value={form.draft_type}
                      onChange={(e) => setForm((p) => ({ ...p, draft_type: e.target.value }))}
                      className={inputClasses}
                    >
                      {DRAFT_TYPES.map((t) => (
                        <option key={t.value} value={t.value}>{t.label}</option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500 pointer-events-none" />
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1.5">Instructions</label>
                <textarea
                  value={form.prompt}
                  onChange={(e) => setForm((p) => ({ ...p, prompt: e.target.value }))}
                  required
                  rows={5}
                  placeholder="Describe the document you need. Include parties, key terms, special provisions, jurisdiction, or any other relevant details..."
                  className={`${inputClasses} resize-none`}
                />
              </div>
              {error && (
                <p className="text-xs text-red-400">{error}</p>
              )}
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={drafting || !form.prompt.trim()}
                  className="btn-primary px-6 py-2.5 gap-2 disabled:opacity-60"
                >
                  {drafting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Drafting...
                    </>
                  ) : (
                    <>
                      <PenTool className="w-4 h-4" />
                      Generate Draft
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {currentDraft && (
            <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden">
              <div className="flex items-center justify-between px-5 py-4 border-b border-slate-800">
                <div>
                  <h2 className="text-sm font-semibold text-slate-50">{currentDraft.title}</h2>
                  <p className="text-xs text-slate-500 capitalize mt-0.5">{currentDraft.draft_type}</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 text-xs font-medium text-slate-300 hover:bg-slate-800 transition-colors"
                  >
                    {copied ? <CheckCircle2 className="w-3.5 h-3.5 text-green-400" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied!' : 'Copy'}
                  </button>
                  <button
                    onClick={() => setCurrentDraft(null)}
                    className="p-1.5 text-slate-400 hover:text-slate-50 hover:bg-slate-800 rounded-lg transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <div className="p-5 max-h-[600px] overflow-y-auto">
                <pre className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-mono">{currentDraft.content}</pre>
              </div>
            </div>
          )}
        </div>

        <div className="bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden h-fit max-h-[700px]">
          <div className="p-4 border-b border-slate-800">
            <h3 className="text-sm font-semibold text-slate-50">Saved Drafts</h3>
            <p className="text-xs text-slate-500 mt-0.5">{drafts.length} drafts</p>
          </div>
          <div className="flex-1 overflow-y-auto p-3 space-y-2">
            {drafts.length === 0 ? (
              <div className="text-center py-10 px-4">
                <FileText className="w-8 h-8 text-slate-700 mx-auto mb-2" />
                <p className="text-xs text-slate-500">No drafts yet. Generate your first document above.</p>
              </div>
            ) : (
              drafts.map((draft) => (
                <div
                  key={draft.id}
                  className={`group rounded-xl border p-3 cursor-pointer transition-all ${
                    currentDraft?.id === draft.id
                      ? 'border-brand-500/40 bg-brand-500/5'
                      : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800/50'
                  }`}
                  onClick={() => setCurrentDraft(draft)}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-200 truncate">{draft.title}</p>
                      <p className="text-xs text-slate-500 capitalize mt-0.5">{draft.draft_type}</p>
                    </div>
                    <button
                      onClick={(e) => { e.stopPropagation(); handleDelete(draft.id); }}
                      className="p-1 text-slate-600 hover:text-red-400 opacity-0 group-hover:opacity-100 transition-all rounded"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                  <p className="text-xs text-slate-500 mt-2 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {new Date(draft.created_at).toLocaleDateString()}
                  </p>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
