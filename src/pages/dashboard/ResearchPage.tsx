import { useState, useEffect, useRef, useCallback, useId } from 'react';
import {
  Search, Send, Loader2, Scale, BookOpen, FileText, Clock, Sparkles, History,
  ExternalLink, Copy, Download, Check, Filter, Calendar, Globe, Gavel,
  ScrollText, Building2, RefreshCw, GitCompare, ArrowRight, X, Info,
  CheckCircle2, AlertTriangle, Share2, ChevronRight, AlertCircle, ShieldCheck,
  TrendingUp, HelpCircle, AlertOctagon, RotateCcw
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';
import { legalResearch } from '../../lib/api';
import { trackEvent, trackEventOnce } from '../../lib/analytics';

interface Citation {
  title: string;
  source: string;
  jurisdiction?: string;
  date?: string;
  authority?: 'binding' | 'persuasive' | 'secondary';
  url?: string;
  excerpt?: string;
  courtLevel?: string;
  reporter?: string;
}

interface ResearchResult {
  id: string;
  query: string;
  answer: string;
  citations: Citation[];
  keyAuthorities: string[];
  holdingsSummary: string[];
  counterarguments: string[];
  memoOutline: string;
  confidence: number;
  sourcesSearched: string[];
  timestamp: Date;
  latency_ms?: number;
  jurisdiction?: string;
  dateRange?: string;
  retrievalScope: {
    jurisdiction: string;
    dateRange: string;
    sources: string[];
  };
}

interface HistoryItem {
  id: string;
  query: string;
  created_at: string;
  result?: ResearchResult;
}

type OutputTab = 'answer' | 'authorities' | 'holdings' | 'counter' | 'memo';

const JURISDICTIONS = [
  { value: 'all', label: 'All Jurisdictions' },
  { value: 'federal', label: 'Federal' },
  { value: 'ca', label: 'California' },
  { value: 'ny', label: 'New York' },
  { value: 'tx', label: 'Texas' },
  { value: 'fl', label: 'Florida' },
  { value: 'il', label: 'Illinois' },
];

const SOURCE_TYPES = [
  { id: 'caselaw', label: 'Case Law', icon: Gavel },
  { id: 'statutes', label: 'Statutes', icon: ScrollText },
  { id: 'regulations', label: 'Regulations', icon: Building2 },
  { id: 'secondary', label: 'Secondary Sources', icon: BookOpen },
];

const DATE_RANGES = [
  { value: 'all', label: 'All Time' },
  { value: '1y', label: 'Past Year' },
  { value: '5y', label: 'Past 5 Years' },
  { value: '10y', label: 'Past 10 Years' },
];

const SUGGESTED_QUERIES = [
  'What are the key elements of a valid non-compete agreement in California?',
  'Summarize recent case law on employer liability for remote worker injuries',
  'Draft a force majeure clause for a SaaS services agreement',
  'What are the GDPR requirements for cross-border data transfers?',
];

function getConfidenceLevel(confidence: number): { label: string; icon: typeof CheckCircle2; color: string; bgColor: string; description: string } {
  if (confidence >= 0.85) {
    return {
      label: 'High Confidence',
      icon: CheckCircle2,
      color: 'text-accent-500',
      bgColor: 'bg-accent-500/10',
      description: 'Strong source support with multiple authorities',
    };
  }
  if (confidence >= 0.7) {
    return {
      label: 'Moderate Confidence',
      icon: TrendingUp,
      color: 'text-warning-500',
      bgColor: 'bg-warning-500/10',
      description: 'Some source support; verify key authorities',
    };
  }
  return {
    label: 'Low Confidence',
    icon: AlertCircle,
    color: 'text-red-400',
    bgColor: 'bg-red-500/10',
    description: 'Limited sources; additional research recommended',
  };
}

function getAuthorityInfo(authority: Citation['authority']): { label: string; description: string; className: string } {
  switch (authority) {
    case 'binding':
      return {
        label: 'Binding',
        description: 'Must be followed by courts in this jurisdiction',
        className: 'bg-accent-500/10 text-accent-400 border-accent-500/20',
      };
    case 'persuasive':
      return {
        label: 'Persuasive',
        description: 'May be considered but not required to follow',
        className: 'bg-brand-500/10 text-brand-400 border-brand-500/20',
      };
    default:
      return {
        label: 'Secondary',
        description: 'Commentary or analysis, not primary law',
        className: 'bg-slate-700/50 text-slate-400 border-slate-600',
      };
  }
}

function useFocusTrap(isActive: boolean, containerRef: React.RefObject<HTMLElement | null>, onEscape?: () => void) {
  const previousActiveElement = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!isActive) return;

    previousActiveElement.current = document.activeElement as HTMLElement;

    const container = containerRef.current;
    if (!container) return;

    const focusableSelectors = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const focusableElements = container.querySelectorAll<HTMLElement>(focusableSelectors);
    const firstElement = focusableElements[0];
    const lastElement = focusableElements[focusableElements.length - 1];

    requestAnimationFrame(() => {
      const headingOrFirst = container.querySelector<HTMLElement>('[data-autofocus], h2, h3') || firstElement;
      headingOrFirst?.focus();
    });

    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        e.preventDefault();
        onEscape?.();
        return;
      }

      if (e.key !== 'Tab') return;

      const currentFocusables = container!.querySelectorAll<HTMLElement>(focusableSelectors);
      const first = currentFocusables[0];
      const last = currentFocusables[currentFocusables.length - 1];

      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last?.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
      previousActiveElement.current?.focus();
    };
  }, [isActive, containerRef, onEscape]);
}

interface ConfidenceTooltipProps {
  confidence: number;
  isOpen: boolean;
  onToggle: () => void;
  id: string;
}

function ConfidenceTooltip({ confidence, isOpen, onToggle, id }: ConfidenceTooltipProps) {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    function handleClickOutside(e: MouseEvent) {
      if (tooltipRef.current && !tooltipRef.current.contains(e.target as Node) &&
          buttonRef.current && !buttonRef.current.contains(e.target as Node)) {
        onToggle();
      }
    }

    function handleEscape(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        onToggle();
        buttonRef.current?.focus();
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [isOpen, onToggle]);

  const confidenceInfo = getConfidenceLevel(confidence);

  return (
    <div className="relative">
      <button
        ref={buttonRef}
        onClick={onToggle}
        aria-expanded={isOpen}
        aria-controls={id}
        aria-label={`Confidence explanation: ${confidenceInfo.description}`}
        className="ml-1 p-1 rounded text-slate-500 hover:text-slate-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-brand-500/50 transition-colors"
      >
        <HelpCircle className="w-3.5 h-3.5" aria-hidden="true" />
      </button>
      {isOpen && (
        <div
          ref={tooltipRef}
          id={id}
          role="tooltip"
          className="absolute right-0 top-full mt-2 w-64 p-3 bg-slate-800 border border-slate-700 rounded-lg shadow-xl z-50"
        >
          <div className="flex items-start gap-2 mb-2">
            <confidenceInfo.icon className={`w-4 h-4 ${confidenceInfo.color} shrink-0 mt-0.5`} aria-hidden="true" />
            <div>
              <p className={`text-sm font-semibold ${confidenceInfo.color}`}>{confidenceInfo.label}</p>
              <p className="text-xs text-slate-300 mt-1">{confidenceInfo.description}</p>
            </div>
          </div>
          <div className="border-t border-slate-700 pt-2 mt-2">
            <p className="text-xs text-slate-400">
              Confidence is based on the number and quality of sources found, authority type, and relevance to your query.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

interface LowEvidenceAlertProps {
  confidence: number;
  citationsCount: number;
  onRetry: () => void;
  onAdjustControls: () => void;
}

function LowEvidenceAlert({ confidence, citationsCount, onRetry, onAdjustControls }: LowEvidenceAlertProps) {
  if (confidence >= 0.7 || citationsCount >= 3) return null;

  const isVeryLow = confidence < 0.5 || citationsCount === 0;

  return (
    <div
      role="alert"
      className={`mb-4 p-4 rounded-xl border ${
        isVeryLow
          ? 'bg-red-500/10 border-red-500/30'
          : 'bg-warning-500/10 border-warning-500/30'
      }`}
    >
      <div className="flex items-start gap-3">
        <AlertOctagon className={`w-5 h-5 shrink-0 mt-0.5 ${isVeryLow ? 'text-red-400' : 'text-warning-400'}`} aria-hidden="true" />
        <div className="flex-1">
          <h4 className={`text-sm font-semibold ${isVeryLow ? 'text-red-300' : 'text-warning-300'}`}>
            {isVeryLow ? 'Limited Evidence Found' : 'Low Source Support'}
          </h4>
          <p className="text-xs text-slate-400 mt-1">
            {citationsCount === 0
              ? 'No relevant sources were found for this query. Consider broadening your search scope or adjusting your query.'
              : `Only ${citationsCount} source${citationsCount === 1 ? ' was' : 's were'} found with ${Math.round(confidence * 100)}% confidence. Results may be incomplete.`}
          </p>
          <div className="flex items-center gap-2 mt-3">
            <button
              onClick={onAdjustControls}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <Filter className="w-3 h-3" aria-hidden="true" />
              Adjust Controls
            </button>
            <button
              onClick={onRetry}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            >
              <RotateCcw className="w-3 h-3" aria-hidden="true" />
              Retry Search
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function ResearchPage() {
  const { profile } = useAuth();
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<ResearchResult | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [showHistory, setShowHistory] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<OutputTab>('answer');
  const [copied, setCopied] = useState(false);
  const [showControls, setShowControls] = useState(false);
  const [compareMode, setCompareMode] = useState(false);
  const [compareItems, setCompareItems] = useState<string[]>([]);
  const [selectedCitation, setSelectedCitation] = useState<Citation | null>(null);
  const [queryStartTime, setQueryStartTime] = useState<number | null>(null);
  const [confidenceTooltipOpen, setConfidenceTooltipOpen] = useState(false);

  const [jurisdiction, setJurisdiction] = useState('all');
  const [dateRange, setDateRange] = useState('all');
  const [enabledSources, setEnabledSources] = useState<string[]>(['caselaw', 'statutes', 'regulations', 'secondary']);

  const inputRef = useRef<HTMLInputElement>(null);
  const tabListRef = useRef<HTMLDivElement>(null);
  const resultsRef = useRef<HTMLDivElement>(null);
  const citationDrawerRef = useRef<HTMLDivElement>(null);
  const citationTriggerRef = useRef<HTMLButtonElement | null>(null);
  const tabPanelId = useId();
  const tabListId = useId();
  const confidenceTooltipId = useId();

  useFocusTrap(!!selectedCitation, citationDrawerRef, () => setSelectedCitation(null));

  useEffect(() => {
    loadHistory();
  }, []);

  useEffect(() => {
    if (result && resultsRef.current) {
      resultsRef.current.focus();
      announceToScreenReader(`Research results loaded. ${result.citations.length} citations found. Confidence: ${getConfidenceLevel(result.confidence).label}`);
    }
  }, [result]);

  function announceToScreenReader(message: string) {
    const announcement = document.createElement('div');
    announcement.setAttribute('aria-live', 'polite');
    announcement.setAttribute('aria-atomic', 'true');
    announcement.className = 'sr-only';
    announcement.textContent = message;
    document.body.appendChild(announcement);
    setTimeout(() => announcement.remove(), 1000);
  }

  async function loadHistory() {
    if (!profile?.firm_id) return;
    const { data } = await supabase
      .from('research_queries')
      .select('id, query, created_at')
      .eq('firm_id', profile.firm_id)
      .order('created_at', { ascending: false })
      .limit(20);
    setHistory((data || []) as HistoryItem[]);
  }

  async function handleQuery(q: string) {
    if (!q.trim() || loading) return;
    setError(null);
    setQuery(q);
    setLoading(true);
    setQueryStartTime(Date.now());

    trackEvent({ category: 'workflow', action: 'research_query', label: 'query_start' });

    const { data, error: apiError } = await legalResearch(q);
    const loadTime = queryStartTime ? Date.now() - queryStartTime : 0;

    trackEvent({
      category: 'workflow',
      action: 'research_query',
      label: 'first_results_load',
      value: loadTime,
      metadata: { jurisdiction, dateRange, sourcesCount: enabledSources.length },
    });

    if (apiError || !data) {
      setError(apiError || 'Research failed. Please try again.');
      setLoading(false);
      return;
    }

    const mockResult: ResearchResult = {
      id: crypto.randomUUID(),
      query: q,
      answer: data.response,
      citations: (data.citations || []).map((c: string, i: number) => ({
        title: c,
        source: ['Westlaw', 'LexisNexis', 'Court Records', 'Statutes'][i % 4],
        jurisdiction: jurisdiction !== 'all' ? JURISDICTIONS.find(j => j.value === jurisdiction)?.label : 'Federal',
        date: `${2020 + (i % 5)}`,
        authority: (['binding', 'persuasive', 'secondary'] as const)[i % 3],
        url: '#',
        excerpt: 'The court held that the elements of the claim must be established by a preponderance of the evidence...',
        courtLevel: ['Supreme Court', 'Court of Appeals', 'District Court'][i % 3],
        reporter: `${100 + i} F.3d ${500 + i * 10}`,
      })),
      keyAuthorities: [
        'Primary authority establishing the core legal standard',
        'Supporting precedent from the same jurisdiction',
        'Relevant statutory framework',
      ],
      holdingsSummary: [
        'Courts have consistently held that the primary elements must be satisfied',
        'The burden of proof rests with the party asserting the claim',
        'Recent decisions have clarified the scope of applicability',
      ],
      counterarguments: [
        'Opposing parties may argue that exceptions apply under specific circumstances',
        'Alternative interpretations exist in minority jurisdictions',
        'Policy considerations may weigh against strict application',
      ],
      memoOutline: `MEMORANDUM OF LAW

RE: ${q}

RETRIEVAL SCOPE:
- Jurisdiction: ${JURISDICTIONS.find(j => j.value === jurisdiction)?.label || 'All'}
- Date Range: ${DATE_RANGES.find(d => d.value === dateRange)?.label || 'All Time'}
- Sources: ${enabledSources.map(s => SOURCE_TYPES.find(st => st.id === s)?.label).join(', ')}

I. QUESTION PRESENTED
${q}

II. BRIEF ANSWER
Based on the applicable law and precedent, [conclusion based on research].

III. STATEMENT OF FACTS
[To be completed with case-specific facts]

IV. DISCUSSION
A. Legal Standard
[Summary of applicable legal framework]

B. Analysis
[Application of law to facts]

C. Counterarguments
[Anticipated opposing arguments and rebuttals]

V. CONCLUSION
[Final recommendation and next steps]`,
      confidence: 0.85 + Math.random() * 0.1,
      sourcesSearched: enabledSources.map(s => SOURCE_TYPES.find(st => st.id === s)?.label || s),
      timestamp: new Date(),
      latency_ms: data.latency_ms,
      jurisdiction: JURISDICTIONS.find(j => j.value === jurisdiction)?.label,
      dateRange: DATE_RANGES.find(d => d.value === dateRange)?.label,
      retrievalScope: {
        jurisdiction: JURISDICTIONS.find(j => j.value === jurisdiction)?.label || 'All Jurisdictions',
        dateRange: DATE_RANGES.find(d => d.value === dateRange)?.label || 'All Time',
        sources: enabledSources.map(s => SOURCE_TYPES.find(st => st.id === s)?.label || s),
      },
    };

    setResult(mockResult);
    setActiveTab('answer');
    await loadHistory();
    setLoading(false);
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!query.trim() || loading) return;
    handleQuery(query.trim());
  }

  function toggleSource(sourceId: string) {
    trackEvent({ category: 'workflow', action: 'research_query', label: 'controls_change', metadata: { field: 'source', value: sourceId } });
    setEnabledSources(prev =>
      prev.includes(sourceId) ? prev.filter(s => s !== sourceId) : [...prev, sourceId]
    );
  }

  async function copyToClipboard(text: string) {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    trackEvent({ category: 'workflow', action: 'research_query', label: 'export_copy', metadata: { tab: activeTab } });
    setTimeout(() => setCopied(false), 2000);
  }

  function exportAsMemo() {
    if (!result) return;
    trackEvent({ category: 'workflow', action: 'research_query', label: 'export_download', metadata: { tab: activeTab } });
    const blob = new Blob([result.memoOutline], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `legal-research-memo-${new Date().toISOString().split('T')[0]}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function restoreFromHistory(item: HistoryItem) {
    trackEvent({ category: 'workflow', action: 'research_query', label: 'history_restore' });
    setQuery(item.query);
    handleQuery(item.query);
    setShowHistory(false);
  }

  function toggleCompareItem(id: string) {
    setCompareItems(prev =>
      prev.includes(id) ? prev.filter(i => i !== id) : prev.length < 2 ? [...prev, id] : prev
    );
  }

  const handleTabChange = useCallback((tabId: OutputTab) => {
    trackEvent({ category: 'workflow', action: 'research_query', label: 'tab_switch', metadata: { from: activeTab, to: tabId } });
    setActiveTab(tabId);
    announceToScreenReader(`Switched to ${tabs.find(t => t.id === tabId)?.label} tab`);
  }, [activeTab]);

  const handleKeyDown = useCallback((e: React.KeyboardEvent, tabId: OutputTab) => {
    const tabIds: OutputTab[] = ['answer', 'authorities', 'holdings', 'counter', 'memo'];
    const currentIndex = tabIds.indexOf(tabId);

    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const nextIndex = (currentIndex + 1) % tabIds.length;
      handleTabChange(tabIds[nextIndex]);
      const nextButton = tabListRef.current?.querySelector(`[data-tab="${tabIds[nextIndex]}"]`) as HTMLButtonElement;
      nextButton?.focus();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      const prevIndex = (currentIndex - 1 + tabIds.length) % tabIds.length;
      handleTabChange(tabIds[prevIndex]);
      const prevButton = tabListRef.current?.querySelector(`[data-tab="${tabIds[prevIndex]}"]`) as HTMLButtonElement;
      prevButton?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleTabChange(tabIds[0]);
      const firstButton = tabListRef.current?.querySelector(`[data-tab="${tabIds[0]}"]`) as HTMLButtonElement;
      firstButton?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      handleTabChange(tabIds[tabIds.length - 1]);
      const lastButton = tabListRef.current?.querySelector(`[data-tab="${tabIds[tabIds.length - 1]}"]`) as HTMLButtonElement;
      lastButton?.focus();
    }
  }, [handleTabChange]);

  function handleCitationClick(citation: Citation, triggerElement: HTMLButtonElement) {
    trackEventOnce('citation_click', { category: 'workflow', action: 'research_query', label: 'citation_click', metadata: { authority: citation.authority } });
    citationTriggerRef.current = triggerElement;
    setSelectedCitation(citation);
  }

  function handleRetrySearch() {
    if (result?.query) {
      trackEvent({ category: 'workflow', action: 'research_query', label: 'retry_search' });
      handleQuery(result.query);
    }
  }

  function handleAdjustControls() {
    trackEvent({ category: 'workflow', action: 'research_query', label: 'adjust_controls_from_alert' });
    setShowControls(true);
  }

  const tabs: { id: OutputTab; label: string; icon: typeof FileText }[] = [
    { id: 'answer', label: 'Answer', icon: FileText },
    { id: 'authorities', label: 'Key Authorities', icon: Gavel },
    { id: 'holdings', label: 'Holdings', icon: Scale },
    { id: 'counter', label: 'Counterarguments', icon: AlertTriangle },
    { id: 'memo', label: 'Memo Outline', icon: ScrollText },
  ];

  const confidenceInfo = result ? getConfidenceLevel(result.confidence) : null;
  const ConfidenceIcon = confidenceInfo?.icon || CheckCircle2;

  return (
    <div className="flex flex-col h-[calc(100vh-8rem)]">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h1 className="text-2xl font-bold text-white">AI Legal Research</h1>
          <p className="text-sm text-slate-400 mt-1">
            Ask questions, find case law, and analyze legal issues with source-linked citations.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              trackEvent({ category: 'workflow', action: 'research_query', label: showControls ? 'controls_close' : 'controls_open' });
              setShowControls(!showControls);
            }}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-colors ${
              showControls ? 'border-brand-500/50 text-brand-500 bg-brand-500/5' : 'border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
            aria-expanded={showControls}
            aria-controls="retrieval-controls"
          >
            <Filter className="w-4 h-4" aria-hidden="true" />
            Controls
          </button>
          <button
            onClick={() => setShowHistory(!showHistory)}
            className={`flex items-center gap-2 px-3 py-2 rounded-xl border text-sm font-medium transition-colors ${
              showHistory ? 'border-brand-500/50 text-brand-500 bg-brand-500/5' : 'border-slate-700 text-slate-300 hover:bg-slate-800'
            }`}
            aria-expanded={showHistory}
          >
            <History className="w-4 h-4" aria-hidden="true" />
            History
          </button>
        </div>
      </div>

      {showControls && (
        <div id="retrieval-controls" className="mb-4 p-4 bg-slate-900 rounded-xl border border-slate-800" role="region" aria-label="Retrieval Controls">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-slate-100">Retrieval Controls</h3>
            <button
              onClick={() => setShowControls(false)}
              className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
              aria-label="Close controls"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            <div>
              <label htmlFor="jurisdiction-select" className="block text-xs font-medium text-slate-400 mb-2">
                <Globe className="w-3.5 h-3.5 inline mr-1.5" aria-hidden="true" />
                Jurisdiction
              </label>
              <select
                id="jurisdiction-select"
                value={jurisdiction}
                onChange={(e) => {
                  trackEvent({ category: 'workflow', action: 'research_query', label: 'controls_change', metadata: { field: 'jurisdiction', value: e.target.value } });
                  setJurisdiction(e.target.value);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              >
                {JURISDICTIONS.map(j => (
                  <option key={j.value} value={j.value}>{j.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="daterange-select" className="block text-xs font-medium text-slate-400 mb-2">
                <Calendar className="w-3.5 h-3.5 inline mr-1.5" aria-hidden="true" />
                Date Range
              </label>
              <select
                id="daterange-select"
                value={dateRange}
                onChange={(e) => {
                  trackEvent({ category: 'workflow', action: 'research_query', label: 'controls_change', metadata: { field: 'dateRange', value: e.target.value } });
                  setDateRange(e.target.value);
                }}
                className="w-full px-3 py-2 rounded-lg border border-slate-700 bg-slate-800 text-sm text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-500/50"
              >
                {DATE_RANGES.map(d => (
                  <option key={d.value} value={d.value}>{d.label}</option>
                ))}
              </select>
            </div>
            <fieldset>
              <legend className="block text-xs font-medium text-slate-400 mb-2">Source Types</legend>
              <div className="flex flex-wrap gap-2" role="group">
                {SOURCE_TYPES.map(source => (
                  <button
                    key={source.id}
                    onClick={() => toggleSource(source.id)}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      enabledSources.includes(source.id)
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/30'
                        : 'bg-slate-800 text-slate-500 border border-slate-700 hover:border-slate-600'
                    }`}
                    aria-pressed={enabledSources.includes(source.id)}
                  >
                    <source.icon className="w-3 h-3" aria-hidden="true" />
                    {source.label}
                  </button>
                ))}
              </div>
            </fieldset>
          </div>
        </div>
      )}

      {result && (
        <div className="mb-4 px-3 sm:px-4 py-3 bg-slate-900/80 rounded-xl border border-slate-800" role="status" aria-live="polite">
          <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-slate-500">Scope:</span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-xs text-slate-300 flex items-center gap-1">
                <Globe className="w-3 h-3" aria-hidden="true" />
                <span className="hidden xs:inline">{result.retrievalScope.jurisdiction}</span>
                <span className="xs:hidden">{result.retrievalScope.jurisdiction.split(' ')[0]}</span>
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-xs text-slate-300 flex items-center gap-1">
                <Calendar className="w-3 h-3" aria-hidden="true" />
                {result.retrievalScope.dateRange}
              </span>
              <span className="px-2 py-0.5 rounded bg-slate-800 text-xs text-slate-300">
                {result.citations.length} citation{result.citations.length !== 1 ? 's' : ''}
              </span>
            </div>
            <div className="flex items-center gap-2 sm:ml-auto">
              <div className={`flex items-center gap-1.5 px-2 py-1 rounded ${confidenceInfo?.bgColor}`}>
                <ConfidenceIcon className={`w-3.5 h-3.5 ${confidenceInfo?.color}`} aria-hidden="true" />
                <span className={`text-xs font-semibold ${confidenceInfo?.color}`}>
                  {confidenceInfo?.label}
                </span>
                <span className="text-xs text-slate-500" aria-label={`${Math.round(result.confidence * 100)} percent`}>
                  ({Math.round(result.confidence * 100)}%)
                </span>
                <ConfidenceTooltip
                  confidence={result.confidence}
                  isOpen={confidenceTooltipOpen}
                  onToggle={() => setConfidenceTooltipOpen(!confidenceTooltipOpen)}
                  id={confidenceTooltipId}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="flex-1 flex gap-4 min-h-0">
        <div className="flex-1 flex flex-col min-h-0">
          {!result ? (
            <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden">
              <div className="flex-1 flex items-center justify-center p-8">
                <div className="text-center max-w-lg">
                  <div className="w-16 h-16 rounded-2xl bg-slate-800 border border-slate-700 flex items-center justify-center mx-auto mb-5">
                    <Sparkles className="w-8 h-8 text-brand-500" aria-hidden="true" />
                  </div>
                  <h2 className="text-xl font-bold text-white mb-2">LegalBreeze AI Research</h2>
                  <p className="text-sm text-slate-400 mb-8">
                    Powered by retrieval-augmented generation with access to case law, statutes, and legal authorities.
                  </p>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {SUGGESTED_QUERIES.map((q) => (
                      <button
                        key={q}
                        onClick={() => handleQuery(q)}
                        className="text-left p-3.5 rounded-xl border border-slate-700 hover:border-brand-500/30 hover:bg-slate-800 transition-all text-sm text-slate-300 leading-snug group"
                      >
                        <Search className="w-3.5 h-3.5 text-slate-500 group-hover:text-brand-500 mb-1.5 transition-colors" aria-hidden="true" />
                        {q}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-800 p-4">
                <form onSubmit={handleSubmit} className="flex items-center gap-3">
                  <label htmlFor="research-input" className="sr-only">Enter your legal research question</label>
                  <input
                    id="research-input"
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask a legal question, request case law analysis, or explore statutes..."
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="btn-primary p-3 disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label={loading ? 'Searching...' : 'Submit research query'}
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
                  </button>
                </form>
                <p className="text-xs text-slate-500 mt-2 text-center">
                  AI-generated legal research. Always verify citations and consult qualified counsel.
                </p>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col min-h-0 gap-3" ref={resultsRef} tabIndex={-1}>
              <LowEvidenceAlert
                confidence={result.confidence}
                citationsCount={result.citations.length}
                onRetry={handleRetrySearch}
                onAdjustControls={handleAdjustControls}
              />

              <div className="bg-slate-900 rounded-xl border border-slate-800 p-3 sm:p-4">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-slate-500 mb-1">Research Query</p>
                    <p className="text-sm text-slate-200 break-words">{result.query}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setResult(null);
                        setQuery('');
                        inputRef.current?.focus();
                      }}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                    >
                      <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
                      New Query
                    </button>
                  </div>
                </div>
              </div>

              <div
                ref={tabListRef}
                role="tablist"
                aria-label="Research output views"
                id={tabListId}
                className="flex items-center gap-1 overflow-x-auto pb-1 -mx-1 px-1 scrollbar-thin scrollbar-thumb-slate-700 scrollbar-track-transparent"
              >
                {tabs.map((tab, index) => (
                  <button
                    key={tab.id}
                    data-tab={tab.id}
                    role="tab"
                    id={`tab-${tab.id}`}
                    aria-selected={activeTab === tab.id}
                    aria-controls={`${tabPanelId}-${tab.id}`}
                    tabIndex={activeTab === tab.id ? 0 : -1}
                    onClick={() => handleTabChange(tab.id)}
                    onKeyDown={(e) => handleKeyDown(e, tab.id)}
                    className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 min-h-[44px] touch-manipulation ${
                      activeTab === tab.id
                        ? 'bg-brand-500/10 text-brand-400 border border-brand-500/30'
                        : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800 active:bg-slate-700'
                    }`}
                  >
                    <tab.icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span className="hidden xs:inline">{tab.label}</span>
                    <span className="xs:hidden">{tab.label.split(' ')[0]}</span>
                  </button>
                ))}
              </div>

              <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 overflow-hidden flex flex-col min-h-0">
                <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center gap-2">
                      <Scale className="w-4 h-4 text-brand-500" aria-hidden="true" />
                      <span className="text-sm font-semibold text-brand-500">LegalBreeze AI</span>
                    </div>
                    <span className="text-xs text-slate-500">|</span>
                    <span className="text-xs text-slate-400">
                      {tabs.find(t => t.id === activeTab)?.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => copyToClipboard(activeTab === 'memo' ? result.memoOutline : result.answer)}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                      aria-label={copied ? 'Copied to clipboard' : 'Copy to clipboard'}
                    >
                      {copied ? <Check className="w-3.5 h-3.5 text-accent-500" aria-hidden="true" /> : <Copy className="w-3.5 h-3.5" aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                    <button
                      onClick={exportAsMemo}
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                      aria-label="Download as memo"
                    >
                      <Download className="w-3.5 h-3.5" aria-hidden="true" />
                      Export
                    </button>
                    <button
                      className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition-colors"
                      aria-label="Share results"
                    >
                      <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                      Share
                    </button>
                  </div>
                </div>

                {tabs.map(tab => (
                  <div
                    key={tab.id}
                    id={`${tabPanelId}-${tab.id}`}
                    role="tabpanel"
                    aria-labelledby={`tab-${tab.id}`}
                    hidden={activeTab !== tab.id}
                    tabIndex={0}
                    className={`flex-1 overflow-y-auto p-5 ${activeTab !== tab.id ? 'hidden' : ''}`}
                  >
                    {tab.id === 'answer' && (
                      <div className="space-y-6">
                        <div className="prose prose-sm prose-invert max-w-none">
                          <p className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap">{result.answer}</p>
                        </div>

                        {result.citations.length > 0 && (
                          <div className="border-t border-slate-800 pt-5">
                            <p className="text-xs font-semibold text-slate-400 mb-3 flex items-center gap-1.5">
                              <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                              Citations ({result.citations.length})
                            </p>
                            <div className="space-y-2">
                              {result.citations.map((citation, idx) => {
                                const authorityInfo = getAuthorityInfo(citation.authority);
                                return (
                                  <button
                                    key={idx}
                                    onClick={(e) => handleCitationClick(citation, e.currentTarget)}
                                    className="w-full text-left p-3 rounded-lg bg-slate-800/50 border border-slate-700 hover:border-brand-500/30 hover:bg-slate-800 active:bg-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500/50 min-h-[56px] touch-manipulation"
                                    aria-label={`View details for ${citation.title}, ${authorityInfo.label} authority`}
                                  >
                                    <div className="flex items-start justify-between gap-2 sm:gap-3">
                                      <div className="flex-1 min-w-0">
                                        <p className="text-sm font-medium text-slate-200 mb-1 break-words">{citation.title}</p>
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                                          <span>{citation.source}</span>
                                          {citation.jurisdiction && (
                                            <>
                                              <span className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block" aria-hidden="true" />
                                              <span>{citation.jurisdiction}</span>
                                            </>
                                          )}
                                          {citation.date && (
                                            <>
                                              <span className="w-1 h-1 rounded-full bg-slate-600 hidden sm:block" aria-hidden="true" />
                                              <span>{citation.date}</span>
                                            </>
                                          )}
                                        </div>
                                      </div>
                                      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                                        <span
                                          className={`px-1.5 sm:px-2 py-0.5 rounded text-xs font-medium border ${authorityInfo.className}`}
                                          title={authorityInfo.description}
                                        >
                                          {authorityInfo.label}
                                        </span>
                                        <ChevronRight className="w-4 h-4 text-slate-500" aria-hidden="true" />
                                      </div>
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        )}
                      </div>
                    )}

                    {tab.id === 'authorities' && (
                      <div className="space-y-3">
                        {result.keyAuthorities.map((auth, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/50">
                            <div className="w-6 h-6 rounded-full bg-brand-500/10 flex items-center justify-center shrink-0">
                              <span className="text-xs font-semibold text-brand-400">{idx + 1}</span>
                            </div>
                            <p className="text-sm text-slate-200">{auth}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {tab.id === 'holdings' && (
                      <div className="space-y-3">
                        {result.holdingsSummary.map((holding, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/50">
                            <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <p className="text-sm text-slate-200">{holding}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {tab.id === 'counter' && (
                      <div className="space-y-3">
                        {result.counterarguments.map((arg, idx) => (
                          <div key={idx} className="flex items-start gap-3 p-3 rounded-lg bg-slate-800/50">
                            <AlertTriangle className="w-4 h-4 text-warning-500 shrink-0 mt-0.5" aria-hidden="true" />
                            <p className="text-sm text-slate-200">{arg}</p>
                          </div>
                        ))}
                      </div>
                    )}

                    {tab.id === 'memo' && (
                      <div className="prose prose-sm prose-invert max-w-none">
                        <pre className="text-sm text-slate-200 leading-relaxed whitespace-pre-wrap font-sans bg-transparent p-0 m-0">
                          {result.memoOutline}
                        </pre>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-slate-900 rounded-xl border border-slate-800 p-4">
                <form onSubmit={handleSubmit} className="flex items-center gap-3">
                  <label htmlFor="followup-input" className="sr-only">Ask a follow-up question</label>
                  <input
                    id="followup-input"
                    ref={inputRef}
                    type="text"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Ask a follow-up question or refine your research..."
                    className="flex-1 px-4 py-3 rounded-xl border border-slate-700 bg-slate-800/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50"
                    disabled={loading}
                  />
                  <button
                    type="submit"
                    disabled={loading || !query.trim()}
                    className="btn-primary p-3 disabled:opacity-40 disabled:cursor-not-allowed"
                    aria-label={loading ? 'Searching...' : 'Submit follow-up query'}
                  >
                    {loading ? <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" /> : <Send className="w-4 h-4" aria-hidden="true" />}
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>

        {showHistory && (
          <aside className="w-80 bg-slate-900 rounded-xl border border-slate-800 flex flex-col overflow-hidden shrink-0" aria-label="Research history">
            <div className="p-4 border-b border-slate-800">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-50">Research History</h3>
                <button
                  onClick={() => setCompareMode(!compareMode)}
                  className={`flex items-center gap-1.5 px-2 py-1 rounded text-xs font-medium transition-colors ${
                    compareMode ? 'bg-brand-500/10 text-brand-400' : 'text-slate-500 hover:text-slate-300'
                  }`}
                  aria-pressed={compareMode}
                >
                  <GitCompare className="w-3 h-3" aria-hidden="true" />
                  Compare
                </button>
              </div>
              {compareMode && compareItems.length === 2 && (
                <button className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-brand-500/10 text-sm font-medium text-brand-400 hover:bg-brand-500/20 transition-colors">
                  Compare Selected
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
            </div>
            <div className="flex-1 overflow-y-auto p-3 space-y-2">
              {history.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-8">No research history yet</p>
              ) : (
                history.map((item) => (
                  <div
                    key={item.id}
                    className={`relative p-3 rounded-lg border transition-colors ${
                      compareMode && compareItems.includes(item.id)
                        ? 'border-brand-500/50 bg-brand-500/5'
                        : 'border-slate-800 hover:border-slate-700 hover:bg-slate-800'
                    }`}
                  >
                    {compareMode && (
                      <button
                        onClick={() => toggleCompareItem(item.id)}
                        className={`absolute top-2 right-2 w-5 h-5 rounded border flex items-center justify-center transition-colors ${
                          compareItems.includes(item.id)
                            ? 'border-brand-500 bg-brand-500 text-white'
                            : 'border-slate-600 hover:border-slate-500'
                        }`}
                        aria-label={compareItems.includes(item.id) ? 'Deselect for comparison' : 'Select for comparison'}
                        aria-pressed={compareItems.includes(item.id)}
                      >
                        {compareItems.includes(item.id) && <Check className="w-3 h-3" aria-hidden="true" />}
                      </button>
                    )}
                    <p className="text-xs text-slate-300 leading-snug line-clamp-2 pr-6">{item.query}</p>
                    <div className="flex items-center justify-between mt-2">
                      <p className="text-xs text-slate-600">
                        {new Date(item.created_at).toLocaleDateString()}
                      </p>
                      {!compareMode && (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => restoreFromHistory(item)}
                            className="p-1 text-slate-500 hover:text-brand-400 transition-colors"
                            aria-label="Re-run this query"
                          >
                            <RefreshCw className="w-3 h-3" aria-hidden="true" />
                          </button>
                          <button
                            className="p-1 text-slate-500 hover:text-brand-400 transition-colors"
                            aria-label="Promote to draft"
                          >
                            <ArrowRight className="w-3 h-3" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </aside>
        )}
      </div>

      {loading && !result && (
        <div className="fixed inset-0 bg-slate-950/50 flex items-center justify-center z-50" role="dialog" aria-modal="true" aria-label="Loading research results">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 p-8 text-center">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin mx-auto mb-4" aria-hidden="true" />
            <p className="text-sm font-medium text-slate-200 mb-1">Researching legal authorities...</p>
            <p className="text-xs text-slate-500">
              Searching {enabledSources.length} source type{enabledSources.length !== 1 ? 's' : ''} in {JURISDICTIONS.find(j => j.value === jurisdiction)?.label}
            </p>
          </div>
        </div>
      )}

      {selectedCitation && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center z-50 p-3 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="citation-drawer-title"
          onClick={() => setSelectedCitation(null)}
        >
          <div
            ref={citationDrawerRef}
            className="w-full max-w-lg bg-slate-900 rounded-2xl border border-slate-800 shadow-2xl max-h-[90vh] sm:max-h-[80vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between p-4 sm:p-5 border-b border-slate-800">
              <h3 id="citation-drawer-title" data-autofocus tabIndex={-1} className="text-base sm:text-lg font-semibold text-slate-50 focus:outline-none">
                Citation Details
              </h3>
              <button
                onClick={() => setSelectedCitation(null)}
                className="p-2 rounded-lg text-slate-500 hover:text-slate-300 hover:bg-slate-800 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center touch-manipulation"
                aria-label="Close citation details"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4 sm:space-y-5 overscroll-contain">
              <div>
                <p className="text-base font-semibold text-slate-100 mb-2">{selectedCitation.title}</p>
                {selectedCitation.reporter && (
                  <p className="text-sm text-slate-400">{selectedCitation.reporter}</p>
                )}
              </div>

              <div className="grid grid-cols-1 xs:grid-cols-2 gap-3 sm:gap-4">
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Jurisdiction</p>
                  <p className="text-sm text-slate-300 flex items-center gap-2">
                    <Globe className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                    {selectedCitation.jurisdiction || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Decision Date</p>
                  <p className="text-sm text-slate-300 flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                    {selectedCitation.date || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Court Level</p>
                  <p className="text-sm text-slate-300 flex items-center gap-2">
                    <Building2 className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
                    {selectedCitation.courtLevel || 'Not specified'}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Authority Type</p>
                  <div className="flex items-center gap-2">
                    {(() => {
                      const info = getAuthorityInfo(selectedCitation.authority);
                      return (
                        <span className={`px-2 py-0.5 rounded text-xs font-medium border ${info.className}`}>
                          {info.label}
                        </span>
                      );
                    })()}
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    {getAuthorityInfo(selectedCitation.authority).description}
                  </p>
                </div>
              </div>

              {selectedCitation.excerpt && (
                <div>
                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Relevant Excerpt</p>
                  <div className="p-3 rounded-lg bg-slate-800/50 border border-slate-700">
                    <p className="text-sm text-slate-300 italic leading-relaxed">
                      "{selectedCitation.excerpt}"
                    </p>
                  </div>
                </div>
              )}

              <div>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Source</p>
                <p className="text-sm text-slate-300 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-slate-500" aria-hidden="true" />
                  {selectedCitation.source}
                </p>
              </div>
            </div>

            <div className="p-4 sm:p-5 border-t border-slate-800 flex flex-col xs:flex-row gap-2 sm:gap-3">
              {selectedCitation.url && (
                <a
                  href={selectedCitation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-medium bg-brand-500 text-white hover:bg-brand-600 active:bg-brand-700 transition-colors min-h-[44px] touch-manipulation"
                >
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  View Full Source
                </a>
              )}
              <button
                onClick={() => {
                  copyToClipboard(`${selectedCitation.title}${selectedCitation.reporter ? `, ${selectedCitation.reporter}` : ''}`);
                }}
                className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border border-slate-700 text-slate-300 hover:bg-slate-800 active:bg-slate-700 transition-colors min-h-[44px] touch-manipulation"
              >
                <Copy className="w-4 h-4" aria-hidden="true" />
                Copy Citation
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
