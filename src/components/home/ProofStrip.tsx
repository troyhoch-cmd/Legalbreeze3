import { Link } from 'react-router-dom';
import { TrendingUp, Clock, DollarSign, Quote, FileText, Search, PenTool, FileCheck, ArrowRight, ExternalLink, CheckCircle2, AlertTriangle, Sparkles, Calendar, Play } from 'lucide-react';

const metrics = [
  {
    icon: Clock,
    value: '50-70%',
    label: 'Faster contract review',
    source: 'Pilot firm benchmarks',
  },
  {
    icon: TrendingUp,
    value: '2-5 hrs',
    label: 'Saved per attorney per week',
    source: 'Self-reported, n=12 firms',
  },
  {
    icon: DollarSign,
    value: '14 days',
    label: 'To measurable ROI',
    source: 'Median evaluation period',
  },
];

const testimonials = [
  {
    quote: 'LegalBreeze cut our contract review time in half. The AI catches issues I might miss on a first pass, and the redline suggestions are actually usable.',
    name: 'Sarah M.',
    role: 'Managing Partner',
    firm: '8-attorney litigation firm',
    result: '3+ hrs saved weekly',
  },
  {
    quote: 'Finally, AI that understands attorney workflow. The source citations let me verify every suggestion before using it.',
    name: 'David K.',
    role: 'Solo Practitioner',
    firm: 'Commercial contracts',
    result: '60% faster first drafts',
  },
];

const beforeAfter = {
  title: 'Contract Review: Before vs After',
  before: [
    { label: 'Manual clause identification', time: '45-60 min' },
    { label: 'Risk assessment', time: '30 min' },
    { label: 'Redline preparation', time: '20-30 min' },
    { label: 'Total first-pass', time: '~2 hours' },
  ],
  after: [
    { label: 'AI clause extraction + risk flags', time: '2 min' },
    { label: 'Attorney review of AI output', time: '10-15 min' },
    { label: 'Approve/edit redline suggestions', time: '5-10 min' },
    { label: 'Total first-pass', time: '~25 min', highlight: true },
  ],
};

const sampleOutputs = [
  { icon: FileCheck, label: 'Contract Review', desc: 'Risk summary + redlines', href: '/demo/contract' },
  { icon: Search, label: 'Legal Research', desc: 'Citations + analysis', href: '/demo/research' },
  { icon: PenTool, label: 'Document Draft', desc: 'First-pass ready', href: '/features' },
  { icon: FileText, label: 'Matter Summary', desc: 'Key facts extracted', href: '/features' },
];

const partnerLogos = [
  { name: 'Clio', type: 'Integration' },
  { name: 'MyCase', type: 'Integration' },
  { name: 'Dropbox', type: 'Storage' },
  { name: 'Google Drive', type: 'Storage' },
  { name: 'Microsoft 365', type: 'Productivity' },
  { name: 'NetDocuments', type: 'DMS' },
];

export default function ProofStrip() {
  return (
    <section className="bg-slate-900/40 border-b border-slate-800/50" aria-labelledby="proof-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-6 text-center">
          Integrates with the tools you use
        </p>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 mb-5">
          {partnerLogos.map((partner) => (
            <div key={partner.name} className="text-center">
              <span className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                {partner.name}
              </span>
            </div>
          ))}
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-3">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-breeze-blue/30 bg-breeze-blue/10">
            <Sparkles className="w-3.5 h-3.5 text-breeze-blue" aria-hidden="true" />
            <span className="text-xs font-semibold text-slate-100 tracking-wide">
              Powered by Private RAG Pipeline & Multi-Model Orchestration
            </span>
          </span>
        </div>
        <p className="text-xs text-slate-400 text-center">
          <Link to="/integrations" className="hover:text-brand-300 transition-colors inline-flex items-center gap-1">
            View all integrations
            <ExternalLink className="w-3 h-3" />
          </Link>
        </p>
      </div>

      <div className="border-t border-slate-800/50">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="max-w-2xl mb-8">
            <p className="text-xs font-semibold text-brand-400 uppercase tracking-widest mb-4">
              Quantified Results
            </p>
            <h2 id="proof-heading" className="text-heading-sm font-bold text-white mb-3">
              Measurable impact from week one
            </h2>
            <p className="text-base text-slate-300">
              Our pilot firms track time savings on every AI-assisted task. Here&rsquo;s what they report.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 mb-12">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-breeze-blue text-white text-sm font-semibold hover:bg-breeze-blueHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-breeze-blue focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Calendar className="w-4 h-4" aria-hidden="true" />
              Book a 15-Min Demo
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/demo/contract"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-slate-700 text-slate-100 text-sm font-semibold hover:bg-slate-800/60 hover:border-slate-600 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
            >
              <Play className="w-4 h-4" aria-hidden="true" />
              See Sample Outputs
            </Link>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div>
              <div className="grid grid-cols-3 gap-6 mb-10 p-6 rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900/40 to-slate-950/40">
                {metrics.map((m) => (
                  <div key={m.label} className="text-center">
                    <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mx-auto mb-3">
                      <m.icon className="w-5 h-5 text-brand-400" strokeWidth={1.8} />
                    </div>
                    <p className="text-2xl md:text-3xl font-extrabold text-white mb-1">{m.value}</p>
                    <p className="text-xs text-slate-200 mb-1">{m.label}</p>
                    <p className="text-[10px] text-slate-500">{m.source}</p>
                  </div>
                ))}
              </div>

              <div className="my-8 flex items-center gap-3" aria-hidden="true">
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
                <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500">Firm voices</span>
                <span className="h-px flex-1 bg-gradient-to-r from-transparent via-slate-700/50 to-transparent" />
              </div>

              <div className="space-y-4">
                {testimonials.map((t, idx) => (
                  <div key={idx} className="p-5 rounded-2xl border border-slate-800 bg-slate-950/50">
                    <div className="flex items-start gap-3 mb-3">
                      <Quote className="w-5 h-5 text-brand-500/40 shrink-0" strokeWidth={1.5} />
                      <p className="text-sm text-slate-200 leading-relaxed italic">
                        &ldquo;{t.quote}&rdquo;
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 rounded-full bg-slate-800 flex items-center justify-center">
                          <span className="text-xs font-bold text-slate-200">
                            {t.name.split(' ').map(n => n[0]).join('')}
                          </span>
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-100">{t.name}</p>
                          <p className="text-xs text-slate-400">{t.role}, {t.firm}</p>
                        </div>
                      </div>
                      <div className="px-2.5 py-1 rounded-full bg-accent-500/10 border border-accent-500/20">
                        <span className="text-xs font-medium text-accent-400">{t.result}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50 mb-6">
                <p className="text-sm font-semibold text-slate-100 mb-4">{beforeAfter.title}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <AlertTriangle className="w-3 h-3 text-warning-500" />
                      Manual Process
                    </p>
                    <div className="space-y-2">
                      {beforeAfter.before.map((item) => (
                        <div key={item.label} className="flex items-center justify-between py-1.5 border-b border-slate-800/50">
                          <span className="text-xs text-slate-400">{item.label}</span>
                          <span className="text-xs font-medium text-slate-500">{item.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                  <div>
                    <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3 h-3 text-accent-500" />
                      With LegalBreeze
                    </p>
                    <div className="space-y-2">
                      {beforeAfter.after.map((item) => (
                        <div
                          key={item.label}
                          className={`flex items-center justify-between py-1.5 border-b border-slate-800/50 ${
                            item.highlight ? 'bg-accent-500/5 -mx-2 px-2 rounded' : ''
                          }`}
                        >
                          <span className="text-xs text-slate-400">{item.label}</span>
                          <span className={`text-xs font-medium ${item.highlight ? 'text-accent-400' : 'text-slate-400'}`}>
                            {item.time}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <p className="text-xs text-slate-400 text-center mb-4">
                    Based on 50-document benchmark study. Actual results vary by document complexity.
                  </p>
                  <Link
                    to="/contact"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-breeze-blue text-white text-sm font-semibold hover:bg-breeze-blueHover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-breeze-blue focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                  >
                    <Calendar className="w-4 h-4" aria-hidden="true" />
                    Book a 15-Min Demo
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>

              <p className="text-xs font-semibold text-slate-400 uppercase tracking-widest mb-4">
                See actual AI outputs
              </p>
              <div className="grid grid-cols-2 gap-3">
                {sampleOutputs.map((item) => (
                  <Link
                    key={item.label}
                    to={item.href}
                    className="group p-4 rounded-xl border border-slate-800 bg-slate-950/30 hover:border-brand-500/30 hover:bg-slate-900/50 transition-all duration-300"
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-8 h-8 rounded-lg bg-slate-800 group-hover:bg-brand-500/10 flex items-center justify-center transition-colors">
                        <item.icon className="w-4 h-4 text-slate-400 group-hover:text-brand-500 transition-colors" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                          {item.label}
                        </p>
                        <p className="text-xs text-slate-500">{item.desc}</p>
                      </div>
                    </div>
                    <p className="text-xs text-brand-400 group-hover:text-brand-300 transition-colors flex items-center gap-1">
                      View sample
                      <ArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </p>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
