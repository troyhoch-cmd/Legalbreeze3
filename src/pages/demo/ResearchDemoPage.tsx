import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Search, Loader2, CheckCircle2, AlertTriangle, ArrowRight,
  Clock, FileText, Copy, ExternalLink, Sparkles, MessageSquare,
  BookOpen, Download, Calendar
} from 'lucide-react';

const sampleQueries = [
  'What are the key elements of a valid non-compete agreement in California?',
  'Summarize the statute of limitations for personal injury claims in Texas',
  'What are the requirements for forming a valid LLC in Delaware?',
  'Explain the mailbox rule for contract acceptance',
  'What is the standard for piercing the corporate veil?'
];

const demoSteps = [
  { id: 1, label: 'Ask Question', icon: MessageSquare },
  { id: 2, label: 'AI Researches', icon: Search },
  { id: 3, label: 'Review Answer', icon: BookOpen },
  { id: 4, label: 'Verify & Use', icon: Download },
];

interface DemoResponse {
  response: string;
  citations: string[];
  latency_ms: number;
}

export default function ResearchDemoPage() {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DemoResponse | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);

  const runDemo = async (searchQuery: string) => {
    if (!searchQuery.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);
    setCurrentStep(2);

    try {
      const res = await fetch(
        `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/legal-research`,
        {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`
          },
          body: JSON.stringify({ query: searchQuery })
        }
      );

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || 'Research failed');
      }

      setResult(data);
      setCurrentStep(3);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
      setCurrentStep(1);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    runDemo(query);
  };

  const handleSampleClick = (sample: string) => {
    setQuery(sample);
    runDemo(sample);
  };

  const copyToClipboard = () => {
    if (result?.response) {
      navigator.clipboard.writeText(result.response);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-xs font-semibold text-brand-400">Interactive Demo</span>
            </div>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-4">
              Try AI Legal Research
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              Ask a legal question and see how LegalBreeze AI responds. Real AI, real citations,
              no signup required. All outputs require attorney verification before use.
            </p>
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-500" />
                <span>15-45 second response</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent-500" />
                <span>Source-linked citations</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <div className="flex items-center justify-between mb-8 p-4 rounded-xl bg-slate-900/50 border border-slate-800">
              {demoSteps.map((step, idx) => (
                <div key={step.id} className="flex items-center">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                      currentStep > step.id
                        ? 'bg-accent-500 text-white'
                        : currentStep === step.id
                        ? 'bg-brand-500 text-white'
                        : 'bg-slate-800 text-slate-500'
                    }`}>
                      {currentStep > step.id ? (
                        <CheckCircle2 className="w-5 h-5" />
                      ) : (
                        <step.icon className="w-5 h-5" />
                      )}
                    </div>
                    <div className="hidden sm:block">
                      <p className={`text-sm font-medium ${
                        currentStep >= step.id ? 'text-slate-100' : 'text-slate-500'
                      }`}>
                        {step.label}
                      </p>
                    </div>
                  </div>
                  {idx < demoSteps.length - 1 && (
                    <div className={`w-8 lg:w-16 h-0.5 mx-3 transition-colors duration-300 ${
                      currentStep > step.id ? 'bg-accent-500' : 'bg-slate-700'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="mb-6">
              <div className="relative">
                <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Ask a legal question..."
                  className="w-full pl-14 pr-32 py-4 rounded-2xl border border-slate-700 bg-slate-900/50 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-2 focus:ring-brand-500/20 transition-all text-base"
                  disabled={loading}
                />
                <button
                  type="submit"
                  disabled={loading || !query.trim()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-5 py-2.5 rounded-xl bg-brand-500 text-white text-sm font-semibold hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      Researching...
                    </>
                  ) : (
                    <>
                      Research
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              </div>
            </form>

            <div className="mb-10">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                Try a sample query
              </p>
              <div className="flex flex-wrap gap-2">
                {sampleQueries.map((sample, i) => (
                  <button
                    key={i}
                    onClick={() => handleSampleClick(sample)}
                    disabled={loading}
                    className="px-4 py-2 rounded-lg border border-slate-800 bg-slate-900/30 text-sm text-slate-400 hover:text-slate-200 hover:border-slate-700 transition-all disabled:opacity-50"
                  >
                    {sample.length > 50 ? sample.substring(0, 50) + '...' : sample}
                  </button>
                ))}
              </div>
            </div>

            {error && (
              <div className="p-5 rounded-2xl border border-red-500/30 bg-red-500/10 mb-8">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-red-400 mb-1">Research Error</p>
                    <p className="text-sm text-red-300">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {result && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden">
                <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                        <FileText className="w-5 h-5 text-accent-500" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-50">AI Research Response</p>
                        <p className="text-xs text-slate-400">Generated in {result.latency_ms}ms</p>
                      </div>
                    </div>
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 px-3 py-1.5 rounded-lg border border-slate-700 text-xs text-slate-400 hover:text-slate-200 hover:border-slate-600 transition-all"
                    >
                      {copied ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-accent-500" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                </div>

                <div className="p-6">
                  <div className="prose prose-sm prose-invert max-w-none mb-6">
                    <div className="text-slate-300 leading-relaxed whitespace-pre-wrap text-sm">
                      {result.response}
                    </div>
                  </div>

                  {result.citations && result.citations.length > 0 && (
                    <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                      <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                        Citations ({result.citations.length})
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {result.citations.map((cite, i) => (
                          <span
                            key={i}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/50 border border-slate-700 text-xs text-slate-300"
                          >
                            <CheckCircle2 className="w-3 h-3 text-accent-500" strokeWidth={2} />
                            {cite}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                  <div className="flex items-center gap-3">
                    <AlertTriangle className="w-4 h-4 text-warm-500 shrink-0" strokeWidth={1.5} />
                    <p className="text-xs text-slate-400">
                      AI-generated research requires attorney verification. Always confirm citations against primary sources before relying on this content.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {result && currentStep === 3 && (
              <div className="mt-6 flex items-center gap-4">
                <button
                  onClick={() => {
                    setResult(null);
                    setQuery('');
                    setCurrentStep(1);
                  }}
                  className="text-sm text-slate-400 hover:text-slate-300 transition-colors"
                >
                  Reset demo
                </button>
                <button
                  onClick={() => setCurrentStep(4)}
                  className="btn-primary text-sm px-6 py-2.5 gap-2"
                >
                  <Download className="w-4 h-4" />
                  Use This Research
                </button>
              </div>
            )}

            {currentStep === 4 && (
              <div className="mt-6 p-6 rounded-2xl border border-accent-500/30 bg-accent-500/10">
                <div className="flex items-start gap-4">
                  <CheckCircle2 className="w-6 h-6 text-accent-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                  <div>
                    <p className="text-base font-semibold text-slate-50 mb-2">
                      Research Complete
                    </p>
                    <p className="text-sm text-slate-300 leading-relaxed mb-4">
                      In the full platform, you can save this research, cite it in documents,
                      share with your team, and track research history across matters.
                    </p>
                    <div className="grid sm:grid-cols-3 gap-3">
                      <Link to={demoBookingHref} className="btn-primary text-sm px-4 py-2.5 gap-2 justify-center">
                        <Calendar className="w-4 h-4" />
                        Book Demo
                      </Link>
                      <Link to="/signup" className="btn-outline text-sm px-4 py-2.5 gap-2 justify-center">
                        Start Free Trial
                      </Link>
                      <Link to="/pricing" className="btn-outline text-sm px-4 py-2.5 gap-2 justify-center">
                        Compare Plans
                      </Link>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {!result && !loading && !error && (
              <div className="p-12 rounded-2xl border border-dashed border-slate-800 bg-slate-900/20 text-center">
                <Search className="w-12 h-12 text-slate-700 mx-auto mb-4" strokeWidth={1} />
                <p className="text-slate-400 mb-2">Enter a legal question to see AI research in action</p>
                <p className="text-xs text-slate-500">Or click one of the sample queries above</p>
              </div>
            )}

            <div className="mt-12 p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5">
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-base font-semibold text-slate-50 mb-2">
                    Ready for deeper research?
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    The full platform includes firm knowledge integration, research history,
                    saved queries, and team collaboration. Book a demo to see the complete workflow.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to={demoBookingHref} className="btn-primary text-sm px-6 py-2.5 gap-2">
                      Book Demo
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to="/demo/contract" className="btn-outline text-sm px-6 py-2.5 gap-2">
                      Try Contract Review
                      <ExternalLink className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
