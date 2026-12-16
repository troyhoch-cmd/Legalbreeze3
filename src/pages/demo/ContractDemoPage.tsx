import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FileText, AlertTriangle, CheckCircle2, ArrowRight, Sparkles,
  AlertCircle, ChevronDown, ChevronUp, Clock, Shield, Scale,
  Upload, Search, Download, Calendar
} from 'lucide-react';

interface ClauseIssue {
  clause: string;
  location: string;
  risk: 'high' | 'medium' | 'low';
  issue: string;
  suggestion: string;
  explanation: string;
}

const sampleAnalysis: ClauseIssue[] = [
  {
    clause: 'Indemnification',
    location: 'Section 8.2',
    risk: 'high',
    issue: 'Unlimited indemnification obligation with no carve-outs',
    suggestion: 'Add carve-outs for third-party IP claims and cap at contract value',
    explanation: 'This clause requires your client to indemnify the vendor for "any and all claims" without limitation. Standard market terms typically include carve-outs for vendor negligence and IP infringement, with indemnification capped at contract value or insurance limits.'
  },
  {
    clause: 'Limitation of Liability',
    location: 'Section 9.1',
    risk: 'high',
    issue: 'One-sided liability cap favoring vendor',
    suggestion: 'Make liability cap mutual or negotiate higher limit for vendor',
    explanation: 'The current language caps vendor liability at fees paid but has no corresponding cap on customer liability. Industry standard is mutual limitation of liability, typically capped at 12 months of fees paid or to be paid.'
  },
  {
    clause: 'Auto-Renewal',
    location: 'Section 12.3',
    risk: 'medium',
    issue: '90-day notice period for non-renewal is unusually long',
    suggestion: 'Negotiate to 30-day notice period',
    explanation: 'A 90-day notice requirement for non-renewal creates operational burden and risk of inadvertent renewal. Market standard is 30 days for contracts of this size.'
  },
  {
    clause: 'Data Processing',
    location: 'Section 5.4',
    risk: 'medium',
    issue: 'Missing data deletion requirements upon termination',
    suggestion: 'Add requirement for vendor to delete data within 30 days of termination',
    explanation: 'The agreement lacks specific data return/deletion obligations. For GDPR and CCPA compliance, include explicit timelines for data deletion and certification requirements.'
  },
  {
    clause: 'Assignment',
    location: 'Section 14.2',
    risk: 'low',
    issue: 'Vendor can assign without consent in M&A scenario',
    suggestion: 'Require consent for assignment to direct competitors',
    explanation: 'While assignment provisions allowing transfer in M&A are common, consider adding a carve-out requiring consent if the acquirer is a direct competitor.'
  }
];

const riskColors = {
  high: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400', dot: 'bg-red-500' },
  medium: { bg: 'bg-warm-500/10', border: 'border-warm-500/30', text: 'text-warm-400', dot: 'bg-warm-500' },
  low: { bg: 'bg-slate-500/10', border: 'border-slate-500/30', text: 'text-slate-400', dot: 'bg-slate-500' }
};

const demoSteps = [
  { id: 1, label: 'Upload Contract', icon: Upload },
  { id: 2, label: 'AI Analysis', icon: Search },
  { id: 3, label: 'Review Risks', icon: AlertTriangle },
  { id: 4, label: 'Export or Act', icon: Download },
];

export default function ContractDemoPage({ redlineDemoHref }: { redlineDemoHref?: string } = {}) {
  const [analyzing, setAnalyzing] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [expandedClause, setExpandedClause] = useState<number | null>(0);
  const [currentStep, setCurrentStep] = useState(1);

  const runDemo = () => {
    setAnalyzing(true);
    setCurrentStep(2);
    setTimeout(() => {
      setAnalyzing(false);
      setShowResults(true);
      setCurrentStep(3);
    }, 2500);
  };

  const highRiskCount = sampleAnalysis.filter(c => c.risk === 'high').length;
  const mediumRiskCount = sampleAnalysis.filter(c => c.risk === 'medium').length;
  const lowRiskCount = sampleAnalysis.filter(c => c.risk === 'low').length;

  return (
    <div className="min-h-screen bg-slate-950">
      <section className="relative pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-xs font-semibold text-brand-400">Interactive Demo</span>
            </div>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-4">
              Try AI Contract Review
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              See how LegalBreeze analyzes contracts clause-by-clause, identifies risks,
              and suggests redlines. This demo uses a sample vendor agreement.
            </p>
            {redlineDemoHref && (
              <Link to={redlineDemoHref} className="btn-outline mb-5 gap-2">
                Try the before-and-after redline <ArrowRight size={16} />
              </Link>
            )}
            <div className="flex items-center gap-4 text-sm text-slate-400">
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-brand-500" />
                <span>30-90 second analysis</span>
              </div>
              <div className="flex items-center gap-2">
                <Scale className="w-4 h-4 text-accent-500" />
                <span>Risk scoring by clause</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pb-20">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl">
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
                    <div className={`w-4 sm:w-8 lg:w-16 h-0.5 mx-2 sm:mx-3 transition-colors duration-300 ${
                      currentStep > step.id ? 'bg-accent-500' : 'bg-slate-700'
                    }`} />
                  )}
                </div>
              ))}
            </div>

            {!showResults && (
              <div className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden mb-8">
                <div className="p-6 border-b border-slate-800">
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                    <div>
                      <p className="text-sm font-semibold text-slate-50">Sample Document</p>
                      <p className="text-xs text-slate-400">SaaS Vendor Agreement - 24 pages</p>
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <div className="p-8 rounded-xl border border-dashed border-slate-700 bg-slate-900/50 text-center">
                    <FileText className="w-16 h-16 text-slate-700 mx-auto mb-4" strokeWidth={1} />
                    <p className="text-slate-300 mb-2 font-medium">Sample_Vendor_Agreement_v3.pdf</p>
                    <p className="text-sm text-slate-500 mb-6">
                      A typical SaaS vendor agreement with common risk areas
                    </p>

                    {analyzing ? (
                      <div className="inline-flex items-center gap-3 px-6 py-3 rounded-xl bg-brand-500/10 border border-brand-500/30">
                        <div className="w-5 h-5 border-2 border-brand-500 border-t-transparent rounded-full animate-spin" />
                        <span className="text-sm font-semibold text-brand-400">Analyzing contract...</span>
                      </div>
                    ) : (
                      <button
                        onClick={runDemo}
                        className="btn-primary text-sm px-8 py-3.5 gap-2"
                      >
                        <Shield className="w-4 h-4" />
                        Run Contract Analysis
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                  <p className="text-xs text-slate-500">
                    In the full platform, you would upload your own contracts for analysis against your firm's playbooks and clause library.
                  </p>
                </div>
              </div>
            )}

            {showResults && (
              <>
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <div className="p-5 rounded-xl border border-red-500/30 bg-red-500/10">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertCircle className="w-4 h-4 text-red-500" />
                      <span className="text-xs font-semibold text-red-400 uppercase tracking-wider">High Risk</span>
                    </div>
                    <p className="text-3xl font-extrabold text-white">{highRiskCount}</p>
                    <p className="text-xs text-slate-400">clauses flagged</p>
                  </div>
                  <div className="p-5 rounded-xl border border-warm-500/30 bg-warm-500/10">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-warm-500" />
                      <span className="text-xs font-semibold text-warm-400 uppercase tracking-wider">Medium Risk</span>
                    </div>
                    <p className="text-3xl font-extrabold text-white">{mediumRiskCount}</p>
                    <p className="text-xs text-slate-400">clauses flagged</p>
                  </div>
                  <div className="p-5 rounded-xl border border-slate-700 bg-slate-800/30">
                    <div className="flex items-center gap-2 mb-2">
                      <CheckCircle2 className="w-4 h-4 text-slate-400" />
                      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Low Risk</span>
                    </div>
                    <p className="text-3xl font-extrabold text-white">{lowRiskCount}</p>
                    <p className="text-xs text-slate-400">clauses noted</p>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-800 bg-slate-900/30 overflow-hidden mb-8">
                  <div className="p-6 border-b border-slate-800 bg-slate-900/50">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-semibold text-slate-50">Clause-by-Clause Analysis</p>
                        <p className="text-xs text-slate-400 mt-1">
                          {sampleAnalysis.length} issues identified • Click to expand details
                        </p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Clock className="w-3.5 h-3.5" />
                        <span>Analyzed in 2.4 seconds</span>
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-slate-800/50">
                    {sampleAnalysis.map((clause, idx) => {
                      const colors = riskColors[clause.risk];
                      const isExpanded = expandedClause === idx;

                      return (
                        <div key={idx} className="hover:bg-slate-900/40 transition-colors">
                          <button
                            onClick={() => setExpandedClause(isExpanded ? null : idx)}
                            className="w-full p-5 flex items-start gap-4 text-left"
                          >
                            <div className={`w-2 h-2 rounded-full ${colors.dot} mt-2 shrink-0`} />
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center gap-3 mb-1">
                                <span className="text-sm font-semibold text-slate-50">{clause.clause}</span>
                                <span className="text-xs text-slate-500">{clause.location}</span>
                                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${colors.bg} ${colors.text}`}>
                                  {clause.risk} risk
                                </span>
                              </div>
                              <p className="text-sm text-slate-400">{clause.issue}</p>
                            </div>
                            {isExpanded ? (
                              <ChevronUp className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                            ) : (
                              <ChevronDown className="w-4 h-4 text-slate-500 shrink-0 mt-1" />
                            )}
                          </button>

                          {isExpanded && (
                            <div className="px-5 pb-5 pl-11">
                              <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800 space-y-4">
                                <div>
                                  <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                                    Explanation
                                  </p>
                                  <p className="text-sm text-slate-300 leading-relaxed">{clause.explanation}</p>
                                </div>
                                <div className={`p-3 rounded-lg ${colors.bg} border ${colors.border}`}>
                                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
                                    Suggested Action
                                  </p>
                                  <p className="text-sm text-slate-200">{clause.suggestion}</p>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  <div className="p-4 border-t border-slate-800 bg-slate-900/50">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-4 h-4 text-warm-500 shrink-0" strokeWidth={1.5} />
                      <p className="text-xs text-slate-400">
                        AI-generated analysis requires attorney review. Suggestions should be validated against your firm's playbooks and client requirements.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 mb-8">
                  <button
                    onClick={() => {
                      setShowResults(false);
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
                    Export Analysis
                  </button>
                </div>

                {currentStep === 4 && (
                  <div className="p-6 rounded-2xl border border-accent-500/30 bg-accent-500/10 mb-8">
                    <div className="flex items-start gap-4">
                      <CheckCircle2 className="w-6 h-6 text-accent-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                      <div>
                        <p className="text-base font-semibold text-slate-50 mb-2">
                          Analysis Complete
                        </p>
                        <p className="text-sm text-slate-300 leading-relaxed mb-4">
                          In the full platform, you can export this analysis as a PDF, generate redlines,
                          compare against your playbooks, and share with your team.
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
              </>
            )}

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
              <div className="flex items-start gap-4">
                <Sparkles className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-base font-semibold text-slate-50 mb-2">
                    Ready to review your own contracts?
                  </p>
                  <p className="text-sm text-slate-400 leading-relaxed mb-4">
                    The full platform lets you upload your own contracts, configure firm playbooks,
                    generate redlines, and track review history.
                  </p>
                  <div className="flex flex-wrap gap-3">
                    <Link to={demoBookingHref} className="btn-primary text-sm px-6 py-2.5 gap-2">
                      Book 15-min Demo
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to="/guided-evaluation" className="btn-outline text-sm px-6 py-2.5">
                      Start Guided Evaluation
                    </Link>
                    <Link to="/demo/research" className="btn-outline text-sm px-6 py-2.5">
                      Try Research Demo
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
