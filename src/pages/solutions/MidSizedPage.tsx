import { demoBookingHref } from '../../lib/demo-booking';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Building, ArrowRight, FileSearch, BookOpen, Brain,
  Shield, Check, ChevronRight, Star, Users,
  Lock, Database, BarChart2, Settings, Key,
  ChevronDown, ChevronUp
} from 'lucide-react';
import CTABar from '../../components/home/CTABar';

const objections = [
  {
    q: 'We need SSO and audit logging.',
    a: 'Firm Plus includes SAML SSO for secure provisioning, advanced audit logs with export capability, and admin analytics for adoption tracking.',
  },
  {
    q: 'How do we manage rollout across multiple practice groups?',
    a: 'Role-based permissions let you configure access by practice group. Each team can have their own playbooks while sharing firm-wide knowledge.',
  },
  {
    q: 'What about data retention and compliance requirements?',
    a: 'Advanced data retention controls let you set policies by matter type. Full audit logging supports compliance and malpractice insurance requirements.',
  },
  {
    q: 'We have existing systems we need to integrate.',
    a: 'LegalBreeze connects to Clio, MyCase, NetDocuments, and major document management systems. API access available for custom integrations.',
  },
];

const capabilities = [
  {
    icon: Key,
    title: 'SSO (SAML)',
    text: 'Provision users through your existing identity provider. Automatic user creation and deprovisioning. Enforce MFA policies from your IdP.',
    outcome: 'Secure user provisioning at scale',
  },
  {
    icon: BarChart2,
    title: 'Admin Analytics',
    text: 'See adoption metrics, time saved, and highest-value workflows across the firm. Identify which practice groups are getting the most leverage.',
    outcome: 'Make platform investment decisions with data',
  },
  {
    icon: Database,
    title: 'Firm-Wide Knowledge Base',
    text: 'Every brief, memo, and research output becomes searchable institutional memory. New matters benefit from decades of accumulated expertise.',
    outcome: 'Preserve and leverage institutional knowledge',
  },
  {
    icon: Settings,
    title: 'Advanced Access Controls',
    text: 'Configure permissions by role, practice group, and matter type. Restrict playbook editing to partners. Control who sees what.',
    outcome: 'Enterprise-grade governance',
  },
  {
    icon: Brain,
    title: 'Practice Group Playbooks',
    text: 'Each practice group maintains their own clause positions and review standards while benefiting from shared firm resources.',
    outcome: 'Standardization without rigidity',
  },
  {
    icon: FileSearch,
    title: 'Advanced Audit Logging',
    text: 'Track every document access, AI query, and output generation. Export logs for compliance reporting and malpractice insurance documentation.',
    outcome: 'Complete visibility and accountability',
  },
];

const workflowSteps = [
  { actor: 'IT / Admin', action: 'Configures SSO and provisions users by practice group', result: 'Entire firm has appropriate access in hours, not weeks' },
  { actor: 'Practice Group Lead', action: 'Uploads practice-specific playbooks and templates', result: 'Team has consistent standards from day one' },
  { actor: 'Partners', action: 'Review and approve playbook positions', result: 'Quality control without bottlenecking daily work' },
  { actor: 'Associates & Staff', action: 'Use AI for research, drafting, and review', result: 'Work product quality rises across the board' },
  { actor: 'Managing Partner', action: 'Reviews firm-wide analytics', result: 'Sees ROI, adoption, and areas for further investment' },
];

const testimonials = [
  {
    quote: 'We rolled out to all 35 attorneys in two weeks. SSO made provisioning simple, and the practice group playbooks meant each team could customize without chaos.',
    name: 'Managing Partner, regional litigation firm',
    detail: 'Full firm deployment in 2 weeks',
  },
  {
    quote: 'The audit logging alone justified the upgrade. Our malpractice carrier was impressed, and our compliance team finally has the visibility they need.',
    name: 'COO, 40-attorney multi-practice firm',
    detail: 'Compliance requirements met in first month',
  },
];

const trustItems = [
  { icon: Lock, text: 'Data never used to train AI models' },
  { icon: Shield, text: 'AES-256 encryption at rest & in transit' },
  { icon: Database, text: 'Matter-level data isolation' },
  { icon: Check, text: 'GDPR & CCPA-aligned processes' },
];

export default function MidSizedPage() {
  const [openQ, setOpenQ] = useState<number | null>(null);

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-brand-500/[0.025] rounded-full blur-[140px]" />
          <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-accent-500/[0.015] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-8 h-8 rounded-lg bg-brand-500/10 flex items-center justify-center">
                <Building className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
              </div>
              <span className="text-sm font-semibold text-brand-500 tracking-widest uppercase">For Mid-Sized Firms (15-50)</span>
            </div>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6 leading-[1.08]">
              Firm-wide AI with the governance you need.
            </h1>
            <p className="text-lg md:text-xl text-slate-300 max-w-2xl leading-relaxed mb-4">
              SSO, audit logging, practice group playbooks, and admin analytics — built for firms
              ready to roll out AI across the entire organization with proper controls.
            </p>
            <p className="text-sm text-slate-400 mb-10">
              For 15-50 attorney firms. Dedicated onboarding included.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to={demoBookingHref} className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/solutions/contract-review" className="btn-outline text-sm px-8 py-3.5">
                See Sample Outputs
              </Link>
            </div>
            <p className="text-xs text-slate-500 mb-10">
              Custom pricing for 16-50 users. Dedicated implementation support included.
            </p>
            <div className="flex flex-wrap gap-x-6 gap-y-3">
              {trustItems.map((item) => (
                <div key={item.text} className="flex items-center gap-2">
                  <item.icon className="w-3.5 h-3.5 text-slate-500 shrink-0" strokeWidth={2} />
                  <span className="text-xs text-slate-500">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-14">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Enterprise Features</p>
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Everything your IT and compliance teams require.
            </h2>
            <p className="text-slate-400 leading-relaxed">
              Built for firms that need more than productivity — you need governance, visibility,
              and the security controls that procurement and compliance require.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {capabilities.map((cap) => (
              <div key={cap.title} className="p-7 rounded-2xl border border-slate-800 bg-slate-900/30 hover:border-slate-700 transition-colors duration-200">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center mb-5">
                  <cap.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <h3 className="text-base font-semibold text-slate-50 mb-2">{cap.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed mb-4">{cap.text}</p>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-brand-500 shrink-0" strokeWidth={2.5} />
                  <span className="text-xs font-semibold text-brand-500">{cap.outcome}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Implementation</p>
              <h2 className="text-heading-sm md:text-heading font-bold text-white mb-4">
                From procurement to firm-wide deployment in weeks.
              </h2>
              <p className="text-slate-400 leading-relaxed mb-10">
                Dedicated implementation support ensures your rollout goes smoothly.
                We work with your IT team, practice group leads, and administrators to
                configure everything before attorneys see the platform.
              </p>
              <div className="space-y-2">
                {workflowSteps.map((step, i) => (
                  <div key={i} className="flex gap-5 p-4 rounded-xl hover:bg-slate-800/30 transition-colors duration-150">
                    <div className="w-6 h-6 rounded-full bg-brand-500/10 border border-brand-500/20 flex items-center justify-center shrink-0 mt-0.5">
                      <span className="text-xs font-bold text-brand-500">{i + 1}</span>
                    </div>
                    <div className="flex-1 border-l border-slate-800 pl-5">
                      <div className="mb-1">
                        <span className="text-xs font-bold text-brand-500 uppercase tracking-wider">{step.actor}</span>
                      </div>
                      <p className="text-sm text-slate-200 mb-1">{step.action}</p>
                      <div className="flex items-start gap-2">
                        <ChevronRight className="w-3.5 h-3.5 text-slate-500 shrink-0 mt-0.5" strokeWidth={2} />
                        <p className="text-xs text-slate-400 leading-relaxed">{step.result}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">What firm leaders say</p>
              {testimonials.map((t, i) => (
                <div key={i} className="p-7 rounded-2xl border border-slate-800 bg-slate-950/50">
                  <div className="flex gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <Star key={j} className="w-3.5 h-3.5 fill-brand-500 text-brand-500" />
                    ))}
                  </div>
                  <blockquote className="text-sm text-slate-200 leading-relaxed mb-5 italic">
                    "{t.quote}"
                  </blockquote>
                  <div>
                    <p className="text-xs font-semibold text-slate-300">{t.name}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{t.detail}</p>
                  </div>
                </div>
              ))}

              <div className="p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5">
                <p className="text-sm font-semibold text-slate-50 mb-2">Firm Plus includes:</p>
                <ul className="space-y-2">
                  {[
                    { label: 'Everything in Firm Core, plus:', isHeader: true },
                    { label: 'SSO (SAML) for secure provisioning', isHeader: false },
                    { label: 'Advanced audit logs with export', isHeader: false },
                    { label: 'Admin analytics dashboard', isHeader: false },
                    { label: 'Up to 15 users included', isHeader: false },
                    { label: 'Dedicated onboarding & priority SLA', isHeader: false },
                  ].map((item) => (
                    <li key={item.label} className="flex items-start gap-2.5">
                      {item.isHeader
                        ? <span className="text-xs font-semibold text-brand-500 leading-snug">{item.label}</span>
                        : <>
                            <Check className="w-3.5 h-3.5 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                            <span className="text-xs text-slate-300 leading-snug">{item.label}</span>
                          </>
                      }
                    </li>
                  ))}
                </ul>
                <Link to="/pricing" className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors mt-5">
                  See full pricing <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Questions from IT and compliance teams
            </h2>
            <div className="space-y-2">
              {objections.map((obj, i) => (
                <div key={i} className="rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden hover:border-slate-700 transition-colors duration-200">
                  <button onClick={() => setOpenQ(openQ === i ? null : i)} className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left">
                    <span className="text-sm font-semibold text-slate-100 leading-snug">"{obj.q}"</span>
                    {openQ === i ? <ChevronUp className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={2} /> : <ChevronDown className="w-4 h-4 text-slate-500 shrink-0" strokeWidth={2} />}
                  </button>
                  {openQ === i && (
                    <div className="px-6 pb-5">
                      <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTABar />
    </>
  );
}
