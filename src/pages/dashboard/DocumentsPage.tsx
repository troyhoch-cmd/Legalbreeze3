import { useState, useEffect, useRef } from 'react';
import {
  FileText, Upload, Search, Filter, Trash2, Eye, Download,
  Loader2, AlertCircle, ChevronDown, X, CheckCircle2, Clock, Sparkles
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { analyzeDocument, analyzeText } from '../../lib/api';
import type { Document } from '../../lib/types';

const DOC_TYPES = ['all', 'contract', 'brief', 'memo', 'discovery', 'intake', 'other'] as const;
const STATUS_FILTERS = ['all', 'uploaded', 'processing', 'analyzed', 'error'] as const;

export default function DocumentsPage() {
  const { profile } = useAuth();
  const [docs, setDocs] = useState<Document[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [analyzing, setAnalyzing] = useState<string | null>(null);
  const [uploadForm, setUploadForm] = useState({ name: '', type: 'contract' as string });
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [showQuickAnalyze, setShowQuickAnalyze] = useState(false);
  const [quickAnalyzeText, setQuickAnalyzeText] = useState('');
  const [quickAnalyzeType, setQuickAnalyzeType] = useState('contract');
  const [quickAnalyzing, setQuickAnalyzing] = useState(false);
  const [quickResult, setQuickResult] = useState<{
    summary: string;
    risk_score: number;
    clauses: string[];
    risk_factors: string[];
    recommendations: string[];
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadDocs();
  }, []);

  async function loadDocs() {
    setLoading(true);
    const { data } = await supabase
      .from('documents')
      .select('*')
      .order('created_at', { ascending: false });
    setDocs((data || []) as Document[]);
    setLoading(false);
  }

  function handleFileSelect(file: File) {
    setSelectedFile(file);
    if (!uploadForm.name) {
      setUploadForm((p) => ({ ...p, name: file.name.replace(/\.[^/.]+$/, '') }));
    }
  }

  function handleDrop(e: React.DragEvent) {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) handleFileSelect(file);
  }

  const LEGALBREEZE_INTERNAL_FIRM_ID = '00000000-0000-0000-0000-000000000001';

  async function handleUpload(e: React.FormEvent) {
    e.preventDefault();
    if (!profile || !selectedFile) return;

    const firmId = profile.firm_id || (profile.is_platform_admin ? LEGALBREEZE_INTERNAL_FIRM_ID : null);
    if (!firmId) {
      setUploadError('Your account is not associated with a firm. Please contact support.');
      return;
    }
    setUploading(true);
    setUploadError(null);

    const fileExt = selectedFile.name.split('.').pop();
    const storagePath = `${firmId}/${Date.now()}-${uploadForm.name.replace(/\s+/g, '-')}.${fileExt}`;

    const { error: storageErr } = await supabase.storage
      .from('documents')
      .upload(storagePath, selectedFile, { upsert: false });

    if (storageErr) {
      setUploadError(storageErr.message);
      setUploading(false);
      return;
    }

    const { data: urlData } = supabase.storage.from('documents').getPublicUrl(storagePath);

    const { data: docData, error: dbErr } = await supabase.from('documents').insert({
      name: uploadForm.name,
      type: uploadForm.type,
      uploaded_by: profile.id,
      firm_id: firmId,
      status: 'uploaded',
      file_url: urlData.publicUrl,
      file_size: selectedFile.size,
      page_count: 0,
    }).select().maybeSingle();

    if (!dbErr && docData) {
      await supabase.from('analytics_events').insert({
        firm_id: firmId,
        user_id: profile.id,
        event_type: 'document_upload',
        resource_type: 'document',
        resource_id: docData.id,
        metadata: { file_size: selectedFile.size, doc_type: uploadForm.type },
      });
    }

    setUploading(false);
    setShowUploadModal(false);
    setUploadForm({ name: '', type: 'contract' });
    setSelectedFile(null);
    await loadDocs();
  }

  async function handleAnalyze(id: string) {
    setAnalyzing(id);
    await supabase.from('documents').update({ status: 'processing' }).eq('id', id);
    setDocs((prev) => prev.map((d) => d.id === id ? { ...d, status: 'processing' } : d));

    const { data, error } = await analyzeDocument(id);

    if (error || !data) {
      await supabase.from('documents').update({ status: 'error' }).eq('id', id);
      setDocs((prev) => prev.map((d) => d.id === id ? { ...d, status: 'error' } : d));
    } else {
      await loadDocs();
      if (selectedDoc?.id === id) {
        const refreshed = await supabase.from('documents').select('*').eq('id', id).maybeSingle();
        if (refreshed.data) setSelectedDoc(refreshed.data as Document);
      }
    }
    setAnalyzing(null);
  }

  async function handleDelete(id: string) {
    const doc = docs.find((d) => d.id === id);
    if (doc?.file_url) {
      const path = doc.file_url.split('/documents/')[1];
      if (path) await supabase.storage.from('documents').remove([path]);
    }
    await supabase.from('documents').delete().eq('id', id);
    setDocs((prev) => prev.filter((d) => d.id !== id));
    if (selectedDoc?.id === id) setSelectedDoc(null);
  }

  async function handleQuickAnalyze(e: React.FormEvent) {
    e.preventDefault();
    if (!quickAnalyzeText.trim() || quickAnalyzing) return;
    setQuickAnalyzing(true);
    setQuickResult(null);

    const { data, error } = await analyzeText(quickAnalyzeText, 'Quick Analysis', quickAnalyzeType);

    if (!error && data) {
      setQuickResult({
        summary: data.summary,
        risk_score: data.risk_score,
        clauses: data.clauses,
        risk_factors: data.risk_factors,
        recommendations: data.recommendations,
      });
    }
    setQuickAnalyzing(false);
  }

  async function handleDownload(doc: Document) {
    if (!doc.file_url) return;
    const path = doc.file_url.split('/documents/')[1];
    if (!path) return;
    const { data } = await supabase.storage.from('documents').download(path);
    if (data) {
      const url = URL.createObjectURL(data);
      const a = document.createElement('a');
      a.href = url;
      a.download = doc.name;
      a.click();
      URL.revokeObjectURL(url);
    }
  }

  const filtered = docs.filter((d) => {
    if (typeFilter !== 'all' && d.type !== typeFilter) return false;
    if (statusFilter !== 'all' && d.status !== statusFilter) return false;
    if (searchQuery && !d.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
    return true;
  });

  const inputClasses = 'w-full px-4 py-3 rounded-xl border border-surface-border bg-surface-base text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  const metadata = (doc: Document) => {
    try {
      return typeof doc.metadata === 'object' ? doc.metadata as Record<string, unknown> : {};
    } catch { return {}; }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Documents</h1>
          <p className="text-sm text-slate-400 mt-1">Upload and analyze legal documents with AI.</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => setShowQuickAnalyze(true)} className="btn-outline text-sm px-5 py-2.5 gap-2">
            <Sparkles className="w-4 h-4" />
            Quick Analyze
          </button>
          <button onClick={() => { setShowUploadModal(true); setUploadError(null); }} className="btn-primary text-sm px-5 py-2.5 gap-2">
            <Upload className="w-4 h-4" />
            Upload Document
          </button>
        </div>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search documents..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-surface-border bg-surface-raised text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
          />
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-surface-border bg-surface-raised text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            >
              {DOC_TYPES.map((t) => (
                <option key={t} value={t}>{t === 'all' ? 'All Types' : t.charAt(0).toUpperCase() + t.slice(1)}</option>
              ))}
            </select>
            <Filter className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
          <div className="relative">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="appearance-none pl-3 pr-8 py-2.5 rounded-xl border border-surface-border bg-surface-raised text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
            >
              {STATUS_FILTERS.map((s) => (
                <option key={s} value={s}>{s === 'all' ? 'All Status' : s.charAt(0).toUpperCase() + s.slice(1)}</option>
              ))}
            </select>
            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-500 pointer-events-none" />
          </div>
        </div>
      </div>

      <div className="bg-surface-raised rounded-xl border border-surface-border overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 className="w-6 h-6 text-brand-500 animate-spin" />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-16 px-6">
            <FileText className="w-12 h-12 text-slate-500 mx-auto mb-3" />
            <p className="text-sm font-medium text-slate-50 mb-1">
              {docs.length === 0 ? 'No documents uploaded yet' : 'No documents match your filters'}
            </p>
            <p className="text-xs text-slate-400 mb-4">
              {docs.length === 0 ? 'Upload your first document to start AI-powered analysis.' : 'Try adjusting your search or filter criteria.'}
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-surface-overlay/50 border-b border-surface-border">
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Document</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden md:table-cell">Type</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="text-left px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider hidden lg:table-cell">Risk</th>
                  <th className="text-right px-5 py-3 text-xs font-semibold text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-surface-border/50">
                {filtered.map((doc) => (
                  <tr key={doc.id} className="hover:bg-surface-overlay/30 transition-colors">
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-surface-overlay flex items-center justify-center shrink-0">
                          <FileText className="w-4 h-4 text-slate-300" />
                        </div>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-slate-50 truncate max-w-[200px]">{doc.name}</p>
                          <p className="text-xs text-slate-500">{(doc.file_size / 1024).toFixed(0)} KB</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      <span className="text-xs font-medium text-slate-300 capitalize bg-surface-overlay px-2.5 py-1 rounded-md border border-surface-border">{doc.type}</span>
                    </td>
                    <td className="px-5 py-3.5">
                      {doc.status === 'error' ? (
                        <button
                          onClick={() => handleAnalyze(doc.id)}
                          disabled={analyzing === doc.id}
                          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-error-500/10 text-error-400 border border-error-500/20 hover:bg-error-500/20 transition-colors"
                        >
                          {analyzing === doc.id ? (
                            <Loader2 className="w-3 h-3 animate-spin" />
                          ) : (
                            <AlertCircle className="w-3 h-3" />
                          )}
                          {analyzing === doc.id ? 'Retrying...' : 'Retry analysis'}
                        </button>
                      ) : (
                        <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${
                          doc.status === 'analyzed' ? 'bg-success-500/10 text-success-400 border border-success-500/20' :
                          doc.status === 'processing' ? 'bg-warning-500/10 text-warning-400 border border-warning-500/20' :
                          'bg-surface-overlay text-slate-300 border border-surface-border'
                        }`}>
                          {doc.status === 'processing' && <Loader2 className="w-3 h-3 animate-spin" />}
                          {doc.status === 'analyzed' && <CheckCircle2 className="w-3 h-3" />}
                          {doc.status}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      {doc.ai_risk_score > 0 ? (
                        <div className="flex items-center gap-2">
                          <div className="w-16 h-1.5 bg-surface-overlay rounded-full overflow-hidden">
                            <div
                              className={`h-full rounded-full ${
                                doc.ai_risk_score >= 70 ? 'bg-error-500' :
                                doc.ai_risk_score >= 40 ? 'bg-warning-500' :
                                'bg-success-500'
                              }`}
                              style={{ width: `${doc.ai_risk_score}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-slate-200">{doc.ai_risk_score}</span>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">--</span>
                      )}
                    </td>
                    <td className="px-5 py-3.5 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {doc.status === 'uploaded' && (
                          <button
                            onClick={() => handleAnalyze(doc.id)}
                            disabled={analyzing === doc.id}
                            className="px-2.5 py-1 text-brand-400 hover:bg-brand-500/10 rounded-lg transition-colors text-xs font-medium disabled:opacity-60 flex items-center gap-1"
                          >
                            {analyzing === doc.id ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                            Analyze
                          </button>
                        )}
                        <button
                          onClick={() => setSelectedDoc(doc)}
                          className="p-1.5 text-slate-400 hover:text-slate-50 hover:bg-surface-overlay rounded-lg transition-colors"
                          title="View details"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDownload(doc)}
                          className="p-1.5 text-slate-400 hover:text-slate-50 hover:bg-surface-overlay rounded-lg transition-colors"
                          title="Download"
                        >
                          <Download className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(doc.id)}
                          className="p-1.5 text-slate-400 hover:text-error-400 hover:bg-error-500/10 rounded-lg transition-colors"
                          title="Delete"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {showUploadModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => { setShowUploadModal(false); setSelectedFile(null); }} />
          <div className="relative bg-surface-raised rounded-2xl shadow-xl shadow-black/40 border border-surface-border max-w-md w-full p-6 animate-fade-in-up">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-white">Upload Document</h3>
              <button onClick={() => { setShowUploadModal(false); setSelectedFile(null); }} className="text-slate-400 hover:text-slate-50">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleUpload} className="space-y-4">
              <div>
                <label htmlFor="docName" className="block text-sm font-medium text-slate-300 mb-1.5">
                  Document Name
                </label>
                <input
                  id="docName"
                  type="text"
                  value={uploadForm.name}
                  onChange={(e) => setUploadForm((p) => ({ ...p, name: e.target.value }))}
                  required
                  className={inputClasses}
                  placeholder="e.g., Client Services Agreement v3"
                />
              </div>
              <div>
                <label htmlFor="docType" className="block text-sm font-medium text-slate-300 mb-1.5">
                  Document Type
                </label>
                <select
                  id="docType"
                  value={uploadForm.type}
                  onChange={(e) => setUploadForm((p) => ({ ...p, type: e.target.value }))}
                  className={inputClasses}
                >
                  <option value="contract">Contract</option>
                  <option value="brief">Brief</option>
                  <option value="memo">Memo</option>
                  <option value="discovery">Discovery</option>
                  <option value="intake">Client Intake</option>
                  <option value="other">Other</option>
                </select>
              </div>
              <div
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                onClick={() => fileInputRef.current?.click()}
                className={`border-2 border-dashed rounded-xl p-8 text-center cursor-pointer transition-colors ${
                  dragOver ? 'border-brand-500 bg-brand-500/5' :
                  selectedFile ? 'border-success-500/50 bg-success-500/5' :
                  'border-surface-border-light hover:border-brand-500/50'
                }`}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,.docx,.txt,.doc"
                  className="hidden"
                  onChange={(e) => { if (e.target.files?.[0]) handleFileSelect(e.target.files[0]); }}
                />
                {selectedFile ? (
                  <>
                    <CheckCircle2 className="w-8 h-8 text-success-400 mx-auto mb-2" />
                    <p className="text-sm font-medium text-success-400">{selectedFile.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{(selectedFile.size / 1024).toFixed(0)} KB -- click to change</p>
                  </>
                ) : (
                  <>
                    <Upload className="w-8 h-8 text-slate-500 mx-auto mb-2" />
                    <p className="text-sm text-slate-400">Drag and drop or click to browse</p>
                    <p className="text-xs text-slate-500 mt-1">PDF, DOCX, TXT up to 50MB</p>
                  </>
                )}
              </div>
              {uploadError && (
                <div className="p-3 bg-error-500/10 border border-error-500/30 rounded-lg">
                  <p className="text-xs text-error-400">{uploadError}</p>
                </div>
              )}
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => { setShowUploadModal(false); setSelectedFile(null); setUploadError(null); }} className="btn-outline flex-1 py-2.5">
                  Cancel
                </button>
                <button type="submit" disabled={uploading || !selectedFile} className="btn-primary flex-1 py-2.5 gap-2 disabled:opacity-60">
                  {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
                  {uploading ? 'Uploading...' : 'Upload'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {selectedDoc && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => setSelectedDoc(null)} />
          <div className="relative bg-surface-raised rounded-2xl shadow-xl shadow-black/40 border border-surface-border max-w-lg w-full p-6 animate-fade-in-up max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-lg font-bold text-white">Document Details</h3>
              <button onClick={() => setSelectedDoc(null)} className="text-slate-400 hover:text-slate-50">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-4 bg-surface-overlay/50 rounded-xl border border-surface-border">
                <div className="w-12 h-12 rounded-xl bg-surface-overlay flex items-center justify-center">
                  <FileText className="w-6 h-6 text-slate-300" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-50">{selectedDoc.name}</p>
                  <p className="text-xs text-slate-400 capitalize">{selectedDoc.type} -- {(selectedDoc.file_size / 1024).toFixed(0)} KB</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-surface-overlay/30 rounded-lg border border-surface-border/50">
                  <p className="text-xs text-slate-500 mb-0.5">Status</p>
                  <p className="text-sm font-medium text-slate-50 capitalize">{selectedDoc.status}</p>
                </div>
                <div className="p-3 bg-surface-overlay/30 rounded-lg border border-surface-border/50">
                  <p className="text-xs text-slate-500 mb-0.5">Risk Score</p>
                  <p className={`text-sm font-semibold ${
                    selectedDoc.ai_risk_score >= 70 ? 'text-error-400' :
                    selectedDoc.ai_risk_score >= 40 ? 'text-warning-400' :
                    selectedDoc.ai_risk_score > 0 ? 'text-success-400' :
                    'text-slate-400'
                  }`}>{selectedDoc.ai_risk_score > 0 ? `${selectedDoc.ai_risk_score}/100` : 'N/A'}</p>
                </div>
                <div className="p-3 bg-surface-overlay/30 rounded-lg border border-surface-border/50">
                  <p className="text-xs text-slate-500 mb-0.5">File Size</p>
                  <p className="text-sm font-medium text-slate-50">{(selectedDoc.file_size / 1024).toFixed(0)} KB</p>
                </div>
                <div className="p-3 bg-surface-overlay/30 rounded-lg border border-surface-border/50">
                  <p className="text-xs text-slate-500 mb-0.5">Uploaded</p>
                  <p className="text-sm font-medium text-slate-50">{new Date(selectedDoc.created_at).toLocaleDateString()}</p>
                </div>
              </div>
              {selectedDoc.ai_summary && (
                <div className="p-4 bg-brand-500/5 border border-brand-500/20 rounded-xl">
                  <p className="text-xs font-semibold text-brand-500 mb-1.5">AI Summary</p>
                  <p className="text-sm text-slate-200 leading-relaxed">{selectedDoc.ai_summary}</p>
                </div>
              )}
              {(() => {
                const m = metadata(selectedDoc);
                const clauses = m.clauses as string[] | undefined;
                const riskFactors = m.risk_factors as string[] | undefined;
                const recommendations = m.recommendations as string[] | undefined;
                return (
                  <>
                    {clauses && clauses.length > 0 && (
                      <div className="p-4 bg-surface-overlay/30 rounded-xl border border-surface-border">
                        <p className="text-xs font-semibold text-slate-300 mb-2">Key Clauses Identified</p>
                        <ul className="space-y-1">
                          {clauses.map((c, i) => (
                            <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                              <span className="text-brand-400 mt-0.5">--</span>{c}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {riskFactors && riskFactors.length > 0 && (
                      <div className="p-4 bg-error-500/5 border border-error-500/20 rounded-xl">
                        <p className="text-xs font-semibold text-error-400 mb-2">Risk Factors</p>
                        <ul className="space-y-1">
                          {riskFactors.map((r, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                              <AlertCircle className="w-3 h-3 text-error-400 mt-0.5 shrink-0" />{r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {recommendations && recommendations.length > 0 && (
                      <div className="p-4 bg-success-500/5 border border-success-500/20 rounded-xl">
                        <p className="text-xs font-semibold text-success-400 mb-2">Recommendations</p>
                        <ul className="space-y-1">
                          {recommendations.map((r, i) => (
                            <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                              <CheckCircle2 className="w-3 h-3 text-success-400 mt-0.5 shrink-0" />{r}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </>
                );
              })()}
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => handleDownload(selectedDoc)}
                  className="btn-outline flex-1 py-2.5 gap-1.5 text-sm"
                >
                  <Download className="w-4 h-4" />
                  Download
                </button>
                {selectedDoc.status === 'uploaded' && (
                  <button
                    onClick={() => { handleAnalyze(selectedDoc.id); setSelectedDoc(null); }}
                    disabled={analyzing === selectedDoc.id}
                    className="btn-primary flex-1 py-2.5 text-sm gap-2 disabled:opacity-60"
                  >
                    {analyzing === selectedDoc.id ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    Run AI Analysis
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {showQuickAnalyze && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="fixed inset-0 bg-black/70" onClick={() => { setShowQuickAnalyze(false); setQuickResult(null); setQuickAnalyzeText(''); }} />
          <div className="relative bg-surface-raised rounded-2xl shadow-xl shadow-black/40 border border-surface-border max-w-2xl w-full p-6 animate-fade-in-up max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-5">
              <div>
                <h3 className="text-lg font-bold text-white">Quick AI Analysis</h3>
                <p className="text-xs text-slate-400 mt-1">Paste contract or document text for instant analysis</p>
              </div>
              <button onClick={() => { setShowQuickAnalyze(false); setQuickResult(null); setQuickAnalyzeText(''); }} className="text-slate-400 hover:text-slate-50">
                <X className="w-5 h-5" />
              </button>
            </div>

            {!quickResult ? (
              <form onSubmit={handleQuickAnalyze} className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Document Type</label>
                  <select
                    value={quickAnalyzeType}
                    onChange={(e) => setQuickAnalyzeType(e.target.value)}
                    className={inputClasses}
                  >
                    <option value="contract">Contract</option>
                    <option value="brief">Brief</option>
                    <option value="memo">Memo</option>
                    <option value="discovery">Discovery</option>
                    <option value="intake">Client Intake</option>
                    <option value="other">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-1.5">Document Text</label>
                  <textarea
                    value={quickAnalyzeText}
                    onChange={(e) => setQuickAnalyzeText(e.target.value)}
                    rows={12}
                    required
                    placeholder="Paste your contract, agreement, or legal document text here for AI-powered analysis..."
                    className={`${inputClasses} resize-none font-mono text-xs`}
                  />
                  <p className="text-xs text-slate-500 mt-1">{quickAnalyzeText.length.toLocaleString()} characters</p>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => { setShowQuickAnalyze(false); setQuickAnalyzeText(''); }} className="btn-outline flex-1 py-2.5">
                    Cancel
                  </button>
                  <button type="submit" disabled={quickAnalyzing || !quickAnalyzeText.trim()} className="btn-primary flex-1 py-2.5 gap-2 disabled:opacity-60">
                    {quickAnalyzing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
                    {quickAnalyzing ? 'Analyzing...' : 'Analyze'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 bg-surface-overlay/30 rounded-lg border border-surface-border/50">
                    <p className="text-xs text-slate-500 mb-0.5">Document Type</p>
                    <p className="text-sm font-medium text-slate-50 capitalize">{quickAnalyzeType}</p>
                  </div>
                  <div className="p-3 bg-surface-overlay/30 rounded-lg border border-surface-border/50">
                    <p className="text-xs text-slate-500 mb-0.5">Risk Score</p>
                    <p className={`text-sm font-semibold ${
                      quickResult.risk_score >= 70 ? 'text-error-400' :
                      quickResult.risk_score >= 40 ? 'text-warning-400' :
                      'text-success-400'
                    }`}>{quickResult.risk_score}/100</p>
                  </div>
                </div>
                <div className="p-4 bg-brand-500/5 border border-brand-500/20 rounded-xl">
                  <p className="text-xs font-semibold text-brand-500 mb-1.5">AI Summary</p>
                  <p className="text-sm text-slate-200 leading-relaxed">{quickResult.summary}</p>
                </div>
                {quickResult.clauses.length > 0 && (
                  <div className="p-4 bg-surface-overlay/30 rounded-xl border border-surface-border">
                    <p className="text-xs font-semibold text-slate-300 mb-2">Key Clauses Identified</p>
                    <ul className="space-y-1">
                      {quickResult.clauses.map((c, i) => (
                        <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                          <span className="text-brand-400 mt-0.5">-</span>{c}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {quickResult.risk_factors.length > 0 && (
                  <div className="p-4 bg-error-500/5 border border-error-500/20 rounded-xl">
                    <p className="text-xs font-semibold text-error-400 mb-2">Risk Factors</p>
                    <ul className="space-y-1">
                      {quickResult.risk_factors.map((r, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <AlertCircle className="w-3 h-3 text-error-400 mt-0.5 shrink-0" />{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {quickResult.recommendations.length > 0 && (
                  <div className="p-4 bg-success-500/5 border border-success-500/20 rounded-xl">
                    <p className="text-xs font-semibold text-success-400 mb-2">Recommendations</p>
                    <ul className="space-y-1">
                      {quickResult.recommendations.map((r, i) => (
                        <li key={i} className="text-xs text-slate-300 flex items-start gap-2">
                          <CheckCircle2 className="w-3 h-3 text-success-400 mt-0.5 shrink-0" />{r}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className="flex gap-3 pt-2">
                  <button
                    onClick={() => { setQuickResult(null); setQuickAnalyzeText(''); }}
                    className="btn-outline flex-1 py-2.5"
                  >
                    Analyze Another
                  </button>
                  <button
                    onClick={() => { setShowQuickAnalyze(false); setQuickResult(null); setQuickAnalyzeText(''); }}
                    className="btn-primary flex-1 py-2.5"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
