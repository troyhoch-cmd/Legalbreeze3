import { demoBookingHref } from '../lib/demo-booking';
import { Link } from 'react-router-dom';
import {
  Brain, BookOpen, FileSearch, Database, Workflow,
  Shield, Zap, Globe, Users, Check, ArrowRight,
  Clock, TrendingUp, Scale, Layers
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

/* ------------------------------------------------------------------ */
/*  Core capabilities — outcome-forward, not architecture-forward      */
/* ------------------------------------------------------------------ */
const coreCapabilities = [
  {
    icon: Brain,
    title: 'AI Legal Assistant',
    subtitle: 'Draft, analyze, and reason like a senior associate.',
    description:
      'Stop losing billable hours to drafting from scratch. LegalBreeze writes motions, demand letters, discovery responses, client summaries, and deposition outlines grounded in your actual documents and verified sources — not generic internet output.',
    outcome: 'Firms report 2–5 additional billable hours recovered per attorney per week.',
    highlights: [
      'Motion and brief drafting in minutes',
      'Discovery analysis and deposition prep',
      'Demand letters and client summaries',
      'Every output grounded in your documents',
    ],
    visual: [
      { label: 'Motion Draft', status: 'Generated in 4 min', color: 'bg-brand-500' },
      { label: 'Discovery Response', status: 'Based on your precedents', color: 'bg-brand-400' },
      { label: 'Client Summary', status: 'Plain-language output', color: 'bg-slate-400' },
      { label: 'Deposition Outline', status: 'Sourced and cited', color: 'bg-slate-600' },
    ],
  },
  {
    icon: BookOpen,
    title: 'AI Legal Research',
    subtitle: 'Find case law. Verify citations. Shepardize instantly.',
    description:
      'Replace hours of Westlaw and Lexis searches with minutes of precision. Ask in plain English, get jurisdiction-filtered results with every citation verified. No more wasted time on overruled precedent or phantom citations.',
    outcome: 'Firms report 40% faster research turnaround from day one.',
    highlights: [
      'Natural language case law search',
      'Citation verification and Shepardizing',
      'Jurisdiction filtering across all 50 states + federal',
      'Key holding extraction for faster brief prep',
    ],
    visual: [
      { label: 'Cite Verified', status: 'Active — 2024', color: 'bg-accent-500' },
      { label: 'Shepardized', status: 'No negative history', color: 'bg-accent-400' },
      { label: 'Jurisdiction', status: 'Federal + State filtered', color: 'bg-brand-500' },
      { label: 'Key Holding', status: 'Extracted automatically', color: 'bg-slate-400' },
    ],
  },
  {
    icon: FileSearch,
    title: 'AI Contract Review',
    subtitle: 'Review contracts in minutes, not hours.',
    description:
      'Upload any contract and receive clause-by-clause risk scoring, non-standard term detection, and redline suggestions in seconds. Build your firm\'s clause library and every future review gets smarter. Win more deals without adding headcount.',
    outcome: 'Firms report 50–70% faster contract review from first upload.',
    highlights: [
      'Clause-by-clause risk scoring',
      'Non-standard provision detection',
      'Redline generation based on your clause library',
      'Plain-English client-ready summaries',
    ],
    visual: [
      { label: 'Risk: Indemnification', status: 'High — non-standard', color: 'bg-red-500' },
      { label: 'Risk: Term', status: 'Medium — review', color: 'bg-yellow-500' },
      { label: 'Risk: IP Assignment', status: 'Low — standard', color: 'bg-accent-500' },
      { label: 'Redlines Ready', status: '3 suggestions', color: 'bg-brand-500' },
    ],
  },
  {
    icon: Database,
    title: 'Firm Knowledge Base',
    subtitle: 'Turn your past work into searchable intelligence.',
    description:
      'Upload your past motions, briefs, contracts, and templates. Every AI response is grounded in your firm\'s own precedents — not generic output. The more you upload, the smarter every answer gets. This is the institutional memory your firm never had.',
    outcome: 'Switching cost becomes knowledge loss, not subscription loss.',
    highlights: [
      'Upload past motions, briefs, and templates',
      'Matter-scoped access — no cross-contamination',
      'Shared firm knowledge for team-wide grounding',
      'Every citation links back to the source',
    ],
    visual: [
      { label: 'Smith v. Jones Brief', status: 'In your knowledge base', color: 'bg-brand-500' },
      { label: 'Firm Clause Library', status: '47 approved clauses', color: 'bg-brand-400' },
      { label: 'Precedent Templates', status: '12 templates active', color: 'bg-slate-400' },
      { label: 'Matter: #2024-089', status: 'Scoped access', color: 'bg-slate-600' },
    ],
  },
];

/* ------------------------------------------------------------------ */
/*  Competitive differentiation                                         */
/* ------------------------------------------------------------------ */
const competitors = [
  {
    name: 'Harvey',
    target: 'AmLaw 100 elite firms',
    weakness: 'Enterprise pricing. Complex onboarding. Not built for growing firms.',
    us: 'Simpler. More accessible. Immediate ROI without an IT team.',
  },
  {
    name: 'CoCounsel',
    target: 'Large litigation practices',
    weakness: 'Research-heavy focus. Less breadth. Costly for small firms.',
    us: 'Full platform: assistant + research + contracts + knowledge in one.',
  },
  {
    name: 'Spellbook',
    target: 'Contract-only workflows',
    weakness: 'Narrow use case. No research depth. No firm knowledge layer.',
    us: 'Litigation + transactional + research + drafting together.',
  },
];

/* ------------------------------------------------------------------ */
/*  Additional capabilities grid                                        */
/* ------------------------------------------------------------------ */
const additionalCapabilities = [
  {
    icon: Workflow,
    title: 'Workflow Automation',
    desc: 'Automate client intake, document assembly, and repetitive drafting tasks. Reduce admin time. Increase billable time.',
  },
  {
    icon: Shield,
    title: 'Legal-Grade Security',
    desc: 'AES-256 encryption, matter-level isolation, full audit logging. Your data never trains any AI model.',
  },
  {
    icon: Globe,
    title: 'All 50 States + Federal',
    desc: 'Jurisdiction-aware research and drafting across every state court and federal circuit.',
  },
  {
    icon: Users,
    title: 'Team Collaboration',
    desc: 'Shared workspaces, role-based permissions, and firm-wide knowledge grounding for every attorney.',
  },
  {
    icon: Zap,
    title: 'Instant Processing',
    desc: 'Complex contracts analyzed in seconds. Research queries answered in under 60 seconds.',
  },
  {
    icon: Layers,
    title: 'Integrates with Your Stack',
    desc: 'Sits on top of Clio, MyCase, Outlook, Google Drive, DocuSign. Augments — never replaces — your existing tools.',
  },
];

/* ================================================================== */
/*  Page                                                               */
/* ================================================================== */
export default function FeaturesPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/4 left-1/3 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Platform
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              The Intelligence Layer for Growing Law Firms.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-8">
              Not a practice management suite. Not generic AI adapted for law.
              LegalBreeze is purpose-built legal intelligence that sits on top of your
              existing tools and makes every attorney on your team more productive
              from day one.
            </p>
            <div className="flex flex-wrap gap-6">
              {[
                { value: '2–5 hrs', label: 'Saved per attorney per week' },
                { value: '50–70%', label: 'Faster contract review' },
                { value: '40%', label: 'Faster research turnaround' },
              ].map((s) => (
                <div key={s.label} className="rounded-xl border border-slate-800 bg-slate-900/30 px-5 py-4">
                  <p className="text-2xl font-extrabold text-white mb-1">{s.value}</p>
                  <p className="text-xs text-slate-400 leading-snug">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Core capabilities — alternating layout */}
      <section className="bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          {coreCapabilities.map((cap, i) => (
            <div
              key={cap.title}
              className={`grid lg:grid-cols-2 gap-16 items-center py-20 md:py-28 ${
                i < coreCapabilities.length - 1 ? 'border-b border-slate-800/50' : ''
              }`}
            >
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <cap.icon className="w-7 h-7 text-brand-500 mb-6" strokeWidth={1.5} />
                <h2 className="text-heading-sm md:text-heading font-bold text-white mb-3">
                  {cap.title}
                </h2>
                <p className="text-base font-medium text-brand-400 mb-5">{cap.subtitle}</p>
                <p className="text-slate-300 leading-relaxed mb-6">{cap.description}</p>

                <div className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-accent-500/20 bg-accent-500/5 mb-8">
                  <TrendingUp className="w-3.5 h-3.5 text-accent-500 shrink-0" strokeWidth={2} />
                  <p className="text-sm text-slate-300">{cap.outcome}</p>
                </div>

                <div className="space-y-3">
                  {cap.highlights.map((h) => (
                    <div key={h} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center shrink-0">
                        <Check className="w-3 h-3 text-brand-500" />
                      </div>
                      <span className="text-sm text-slate-300">{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <div className="rounded-2xl border border-slate-800 bg-slate-900/30 p-8 md:p-10">
                  <div className="flex items-center gap-2 mb-8">
                    <div className="w-3 h-3 rounded-full bg-slate-700" />
                    <div className="w-3 h-3 rounded-full bg-slate-700" />
                    <div className="w-3 h-3 rounded-full bg-slate-700" />
                    <span className="ml-2 text-xs text-slate-600 font-mono">legalbreeze.ai</span>
                  </div>
                  <div className="space-y-3">
                    {cap.visual.map((v) => (
                      <div
                        key={v.label}
                        className="bg-slate-800/50 rounded-xl p-4 border border-slate-700/30 flex items-center gap-3"
                      >
                        <div className={`w-1.5 h-8 rounded-full shrink-0 ${v.color}`} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-slate-200 font-medium truncate">{v.label}</p>
                          <p className="text-xs text-slate-500 mt-0.5">{v.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why not Harvey / CoCounsel / Spellbook */}
      <section aria-labelledby="competitive-heading" className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              Why LegalBreeze
            </p>
            <h2 id="competitive-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Built for your firm, not theirs.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Harvey, CoCounsel, and Spellbook target elite firms with enterprise budgets
              and innovation teams. We target the other 90% of the legal market —
              the solos, small firms, and regional practices that need AI leverage right now,
              without a procurement cycle.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mb-12">
            {competitors.map((c) => (
              <div key={c.name} className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
                <div className="flex items-center justify-between mb-4">
                  <p className="text-sm font-bold text-slate-400">{c.name}</p>
                  <Scale className="w-4 h-4 text-slate-700" strokeWidth={1.5} />
                </div>
                <p className="text-xs text-slate-500 mb-3">
                  <span className="font-semibold text-slate-600">Targets:</span> {c.target}
                </p>
                <p className="text-xs text-slate-500 mb-4 pb-4 border-b border-slate-800">
                  <span className="font-semibold text-slate-600">Limitation:</span> {c.weakness}
                </p>
                <p className="text-xs text-brand-400 font-semibold leading-relaxed">{c.us}</p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5 max-w-3xl">
            <div className="flex items-start gap-4">
              <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                <Scale className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <div>
                <p className="text-sm font-semibold text-slate-50 mb-1">
                  LegalBreeze is the AI Operating System for Growing Law Firms.
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Not AI for elite firms. Not AI for research only. Not AI for contracts only.
                  The full intelligence layer — assistant, research, contracts, and firm memory —
                  built for the 90% of law firms that Harvey ignores.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How it works — simple 4-step */}
      <section aria-labelledby="how-it-works-heading" className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              How It Works
            </p>
            <h2 id="how-it-works-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Live and productive in one day.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              No IT team. No months-long implementation. No retraining required.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-6 max-w-5xl mb-12">
            {[
              { step: '01', title: 'Connect your documents', desc: 'Upload past motions, briefs, contracts, and templates. Your knowledge base is live immediately.' },
              { step: '02', title: 'Ask in plain English', desc: 'No special commands or prompts. Ask the way you\'d ask a senior associate.' },
              { step: '03', title: 'Get grounded legal output', desc: 'Every response cites sources, links back to your documents, and can be verified in seconds.' },
              { step: '04', title: 'Export into your workflow', desc: 'Copy directly into Word, email, Clio, or any system you use. No rip-and-replace.' },
            ].map((s) => (
              <div key={s.step} className="flex flex-col p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                <span className="text-xs font-bold text-brand-500 uppercase tracking-wider mb-4">{s.step}</span>
                <h3 className="text-sm font-bold text-slate-50 mb-3">{s.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-3 p-5 rounded-xl border border-slate-800 bg-slate-900/30 max-w-xl">
            <Clock className="w-5 h-5 text-brand-500 shrink-0" strokeWidth={1.5} />
            <p className="text-sm text-slate-300">
              Most firms complete their first real AI output within{' '}
              <span className="font-semibold text-white">15 minutes</span> of signing up.
            </p>
          </div>
        </div>
      </section>

      {/* Additional capabilities */}
      <section aria-labelledby="more-heading" className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <h2 id="more-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Everything else your firm needs.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              Every detail designed to make legal work more efficient, accurate, and secure —
              without adding software complexity.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-slate-800/50 rounded-2xl overflow-hidden border border-slate-800/50 mb-16">
            {additionalCapabilities.map((f) => (
              <div
                key={f.title}
                className="bg-slate-950 p-8 hover:bg-slate-900/50 transition-colors duration-300"
              >
                <f.icon className="w-5 h-5 text-brand-500 mb-4" strokeWidth={1.5} />
                <h3 className="text-base font-semibold text-slate-50 mb-2">{f.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>

          <Link to={demoBookingHref} className="btn-primary text-sm px-8 py-3.5 gap-2 inline-flex">
            Book a Live Demo
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      <CTABar />
    </>
  );
}
