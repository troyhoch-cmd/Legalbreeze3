import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Check, ArrowRight, Briefcase, Building2, Users, HelpCircle,
  Shield, Zap, ChevronDown, ChevronUp, Clock, DollarSign,
  TrendingUp, Star, CheckCircle2, Minus, Gift, Sparkles,
  FileText, Scale, Building, Calculator
} from 'lucide-react';
import CTABar from '../components/home/CTABar';

interface TierDef {
  icon: typeof Briefcase;
  name: string;
  audienceLabel: string;
  outcomeLabel: string;
  tag: string | null;
  monthlyPrice: number;
  annualPrice: number;
  priceType: 'flat' | 'per-user';
  includedUsers: string;
  seatDetails: string[];
  oneLiner: string;
  addOns: string;
  usageLimits: string[];
  cta: string;
  ctaHref: string;
  ctaStyle: 'primary' | 'outline';
  bullets: string[];
  bulletPrefix?: string;
}

const tierDefs: TierDef[] = [
  {
    icon: Briefcase,
    name: 'Solo Essentials',
    audienceLabel: '1 attorney + 1 staff',
    outcomeLabel: 'Faster individual work',
    tag: null,
    monthlyPrice: 179,
    annualPrice: 149,
    priceType: 'flat',
    includedUsers: '1 attorney + 1 paralegal/staff',
    seatDetails: [
      '1 attorney seat included',
      '1 staff/paralegal seat included',
      'Additional staff: $39/mo each',
    ],
    oneLiner: 'Get back 3-5 hours per week with AI-assisted research, drafting, and contract review.',
    addOns: 'Add staff seats at $39/mo each',
    usageLimits: [
      'Unlimited AI research queries',
      'Up to 50 contract reviews/mo',
      '10 GB document storage',
    ],
    cta: 'Start 14-Day Trial',
    ctaHref: '/signup',
    ctaStyle: 'outline',
    bullets: [
      'AI Research with source-linked answers',
      'Drafting for emails, letters, motions, and agreements',
      'Contract review: issue spotting + suggested redlines',
      'Personal knowledge base (your uploaded documents)',
      'Secure workspace (encryption + access controls)',
      'Standard support (email, 24-48hr response)',
    ],
  },
  {
    icon: Building2,
    name: 'Firm Core',
    audienceLabel: '2-5 users',
    outcomeLabel: 'Standardized team quality',
    tag: 'Most Popular',
    monthlyPrice: 599,
    annualPrice: 499,
    priceType: 'flat',
    includedUsers: 'Up to 5 users (any mix)',
    seatDetails: [
      'Up to 3 attorney seats included',
      'Up to 2 staff/paralegal seats included',
      'Additional attorneys: $89/mo each',
      'Additional staff: $39/mo each',
    ],
    oneLiner: 'Standardize quality across the team with shared playbooks, shared knowledge, and consistent workflows.',
    addOns: 'Attorneys $89/mo, staff $39/mo',
    usageLimits: [
      'Unlimited AI research queries',
      'Up to 150 contract reviews/mo',
      '50 GB shared storage',
    ],
    cta: 'Start 14-Day Trial',
    ctaHref: '/signup',
    ctaStyle: 'primary',
    bulletPrefix: 'Everything in Solo, plus:',
    bullets: [
      'Shared team knowledge base (firm work product, searchable)',
      'Playbooks + clause library for consistent review & drafting',
      'Roles & permissions (staff vs. attorney access)',
      'Collaboration: shared templates + reusable outputs',
      'Priority support (chat, 4-8hr response)',
    ],
  },
  {
    icon: Users,
    name: 'Firm Plus',
    audienceLabel: '6-15 users',
    outcomeLabel: 'Firm-wide governance',
    tag: null,
    monthlyPrice: 1399,
    annualPrice: 1199,
    priceType: 'flat',
    includedUsers: 'Up to 15 users (any mix)',
    seatDetails: [
      'Up to 10 attorney seats included',
      'Up to 5 staff/paralegal seats included',
      'Additional attorneys: $79/mo each',
      'Additional staff: $29/mo each',
    ],
    oneLiner: 'Roll out firm-wide with governance, admin visibility, and dedicated onboarding for managing partners.',
    addOns: 'Volume discounts available',
    usageLimits: [
      'Unlimited AI research queries',
      'Up to 500 contract reviews/mo',
      '200 GB shared storage',
    ],
    cta: 'Start 14-Day Trial',
    ctaHref: '/signup',
    ctaStyle: 'outline',
    bulletPrefix: 'Everything in Firm Core, plus:',
    bullets: [
      'SSO (SAML) for secure user provisioning',
      'Audit logs + admin activity visibility',
      'Admin analytics (adoption + usage insights)',
      'Advanced access controls & data retention options',
      'Dedicated onboarding + priority SLA (2-4hr response)',
    ],
  },
  {
    icon: Building,
    name: 'Firm Enterprise',
    audienceLabel: '16-50 users',
    outcomeLabel: 'Mid-sized firm rollout',
    tag: 'Custom',
    monthlyPrice: 0,
    annualPrice: 0,
    priceType: 'flat',
    includedUsers: 'Custom seat allocation',
    seatDetails: [
      'Custom attorney seat count',
      'Unlimited staff/paralegal seats',
      'Volume pricing negotiated',
      'Flexible billing terms',
    ],
    oneLiner: 'Enterprise-grade deployment with procurement support, custom integrations, and white-glove onboarding.',
    addOns: 'Contact for pricing',
    usageLimits: [
      'Unlimited AI research queries',
      'Unlimited contract reviews',
      'Custom storage allocation',
    ],
    cta: 'Contact Sales',
    ctaHref: '/contact',
    ctaStyle: 'outline',
    bulletPrefix: 'Everything in Firm Plus, plus:',
    bullets: [
      'Custom onboarding program (multi-week rollout)',
      'Dedicated customer success manager',
      'Custom integrations & API access',
      'Priority feature requests & roadmap input',
      'BAA and custom DPA available',
      'Procurement and vendor assessment support',
    ],
  },
];

type FVal = boolean | string;
interface FRow { feature: string; solo: FVal; core: FVal; plus: FVal; enterprise: FVal }
interface FCat { category: string; rows: FRow[] }

const featureComparison: FCat[] = [
  {
    category: 'Workflows',
    rows: [
      { feature: 'AI Research with citations', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Contract review & redlines', solo: '50/mo', core: '150/mo', plus: '500/mo', enterprise: 'Unlimited' },
      { feature: 'Document drafting', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Personal knowledge base', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Shared team knowledge', solo: false, core: true, plus: true, enterprise: true },
      { feature: 'Playbooks & clause library', solo: false, core: true, plus: true, enterprise: true },
    ],
  },
  {
    category: 'Integrations',
    rows: [
      { feature: 'Google/Microsoft Calendar', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Stripe payments', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Clio/MyCase import', solo: 'CSV', core: 'CSV', plus: 'CSV', enterprise: 'API + CSV' },
      { feature: 'API access', solo: false, core: false, plus: 'Limited', enterprise: 'Full' },
      { feature: 'Custom integrations', solo: false, core: false, plus: false, enterprise: true },
    ],
  },
  {
    category: 'Admin & Governance',
    rows: [
      { feature: 'Role-based permissions', solo: 'Basic', core: true, plus: 'Advanced', enterprise: 'Custom' },
      { feature: 'Audit logging', solo: 'Standard', core: 'Standard', plus: 'Advanced', enterprise: 'Full + export' },
      { feature: 'Admin dashboard', solo: false, core: 'Basic', plus: true, enterprise: 'Advanced' },
      { feature: 'Usage analytics', solo: false, core: false, plus: true, enterprise: 'Custom reports' },
      { feature: 'SSO (SAML)', solo: false, core: false, plus: true, enterprise: true },
      { feature: 'Data retention controls', solo: false, core: false, plus: true, enterprise: 'Custom' },
    ],
  },
  {
    category: 'Security',
    rows: [
      { feature: 'AES-256 encryption', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'No AI training on data', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Matter-level isolation', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'GDPR/CCPA compliance', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'BAA available', solo: false, core: false, plus: 'On request', enterprise: true },
      { feature: 'Custom DPA', solo: false, core: false, plus: false, enterprise: true },
    ],
  },
  {
    category: 'Support & Onboarding',
    rows: [
      { feature: 'Documentation & help center', solo: true, core: true, plus: true, enterprise: true },
      { feature: 'Email support', solo: '24-48hr', core: '24-48hr', plus: '4-8hr', enterprise: '2-4hr' },
      { feature: 'Chat support', solo: false, core: true, plus: 'Priority', enterprise: 'Priority' },
      { feature: 'Onboarding sessions', solo: '1', core: '3', plus: 'Dedicated', enterprise: 'Custom program' },
      { feature: 'Customer success manager', solo: false, core: false, plus: false, enterprise: true },
      { feature: 'Procurement support', solo: false, core: false, plus: false, enterprise: true },
    ],
  },
];

const roiByRole = [
  {
    role: 'Attorney',
    icon: Scale,
    savings: [
      { task: 'Legal research', hours: '2-4 hrs/week', value: '$600-1,200/week' },
      { task: 'Contract review', hours: '1-2 hrs/matter', value: '$300-600/matter' },
      { task: 'Document drafting', hours: '1-3 hrs/week', value: '$300-900/week' },
    ],
    totalWeekly: '$1,200-2,700',
  },
  {
    role: 'Paralegal',
    icon: FileText,
    savings: [
      { task: 'Document prep', hours: '3-5 hrs/week', value: '$150-250/week' },
      { task: 'Research support', hours: '2-4 hrs/week', value: '$100-200/week' },
      { task: 'Contract organization', hours: '1-2 hrs/week', value: '$50-100/week' },
    ],
    totalWeekly: '$300-550',
  },
];

const roiItems = [
  { label: 'Hours saved on research per attorney/week', value: '3–5 hrs', rate: '$300/hr avg' },
  { label: 'Hours saved on contract review per matter', value: '1–3 hrs', rate: 'Per contract' },
  { label: 'Additional billable hours recovered/week', value: '2–5 hrs', rate: '$300–$600/hr avg' },
];

const onboardingMilestones = [
  {
    day: 'Day 1',
    title: 'First Valuable Output',
    desc: 'Upload 2–3 documents. Run a live query. Get your first AI-generated output grounded in your actual work product.',
    icon: Zap,
  },
  {
    day: 'Days 1–7',
    title: 'Knowledge Activation',
    desc: 'Upload firm docs, run 3 research queries, review a contract, create 1 reusable template. Knowledge base is live.',
    icon: CheckCircle2,
  },
  {
    day: 'Days 7–30',
    title: 'Workflow Embedding',
    desc: 'Add a second attorney or paralegal. Build shared templates. Integrate into your drafting workflow.',
    icon: TrendingUp,
  },
  {
    day: 'Day 30+',
    title: 'ROI Locked In',
    desc: 'Institutional memory is stored. Switching cost becomes knowledge loss, not subscription loss.',
    icon: DollarSign,
  },
];

const referralTiers = [
  { action: 'Refer 1 firm', reward: 'Both get 1 month free', icon: Gift },
  { action: 'Refer 3 firms', reward: 'You get 3 additional months free', icon: Gift },
  { action: 'Refer 10 firms', reward: 'You get 1 full year free', icon: Star },
];

const faqs = [
  {
    q: 'How are seats counted?',
    a: 'Each plan includes a specific number of attorney and staff/paralegal seats. Attorneys get full AI research and drafting capabilities. Staff get document prep and support features. You can add additional seats at any time.',
  },
  {
    q: 'What happens if I exceed my contract review limit?',
    a: 'You will receive a notification when you reach 80% of your monthly limit. If you exceed it, you can continue working — we will simply recommend upgrading at your next billing cycle. No surprise charges.',
  },
  {
    q: 'Does it cite sources?',
    a: 'Yes. Every AI research response includes source-linked citations. Attorneys can verify any claim back to the underlying case, statute, or document before use.',
  },
  {
    q: 'Will my data be used to train AI models?',
    a: 'No. Your data is never used to train, fine-tune, or improve any foundation model. Your knowledge base is isolated to your workspace with matter-level access controls.',
  },
  {
    q: 'Can I set firm playbooks for contract review?',
    a: 'Yes, on Firm Core and higher plans. Upload your standard positions, fallback language, and clause library. Every future contract review uses your playbook as the reference.',
  },
  {
    q: 'Do paralegals and staff get access?',
    a: 'Yes. Every plan includes staff/paralegal seats. Solo includes 1 staff seat, Firm Core includes up to 2, Firm Plus includes up to 5, and Enterprise includes unlimited. Additional staff seats can be added.',
  },
  {
    q: 'What if I already use Clio or MyCase?',
    a: 'Keep using them. LegalBreeze integrates with your existing practice management tools via CSV import (API integration on Enterprise). Add AI intelligence on top without changing your workflow.',
  },
  {
    q: 'Is there a free trial?',
    a: 'Yes. All plans except Enterprise include a 14-day free trial with full platform access. No credit card required. A guided onboarding call is included to get your first real output live.',
  },
  {
    q: 'What is the Founding Firm Program?',
    a: 'Our first 50 firms lock in current pricing for life, get priority feature requests, dedicated onboarding, and direct access to our product team. Limited spots remaining.',
  },
  {
    q: 'Can we start with a pilot before committing?',
    a: 'Yes. We recommend starting with a small pilot group (2-3 users) on any plan. Run a guided evaluation, see ROI on your actual documents, then expand to the full team.',
  },
];

function Cell({ value }: { value: FVal }) {
  if (value === true) return <Check className="w-4 h-4 text-brand-500 mx-auto" aria-label="Included" />;
  if (value === false) return <Minus className="w-4 h-4 text-slate-700 mx-auto" aria-label="Not included" />;
  return <span className="text-xs text-slate-300 text-center block leading-snug">{value}</span>;
}

export default function PricingPage() {
  const [annual, setAnnual] = useState(true);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [showComparison, setShowComparison] = useState(false);
  const [teamSize, setTeamSize] = useState(3);

  const hoursRecovered = 3;
  const weeklyValue = teamSize * hoursRecovered * 300;
  const monthlyValue = weeklyValue * 4;
  const activeTier = teamSize <= 2 ? tierDefs[0] : teamSize <= 5 ? tierDefs[1] : teamSize <= 15 ? tierDefs[2] : tierDefs[3];
  const monthlyCost = activeTier.monthlyPrice > 0 ? (annual ? activeTier.annualPrice : activeTier.monthlyPrice) : teamSize * 75;
  const roi = Math.round(monthlyValue / monthlyCost);

  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute top-1/3 right-1/4 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 mb-6">
              <Sparkles className="w-3.5 h-3.5 text-accent-500" />
              <span className="text-xs font-semibold text-accent-400">Founding Firm Program - 50 Spots Remaining</span>
            </div>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              Transparent pricing for solo and small legal teams.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-4">
              Flat monthly bundles that include attorneys and staff — no per-token surprises,
              no usage traps. Lock in Founding Firm rates for the lifetime of your subscription.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 mb-4">
              <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
                Apply for Founding Firm Program
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/demo/contract" className="btn-outline text-sm px-8 py-3.5">
                Try Interactive Demo
              </Link>
            </div>
            <div className="p-4 rounded-xl border border-accent-500/20 bg-accent-500/5 mb-6">
              <p className="text-sm font-semibold text-accent-400 mb-2">Founding Firm Benefits</p>
              <div className="grid sm:grid-cols-2 gap-2 text-xs text-slate-300">
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" />
                  <span>Rates locked for life (no increases)</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" />
                  <span>Priority feature requests</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" />
                  <span>Dedicated onboarding session</span>
                </div>
                <div className="flex items-center gap-2">
                  <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" />
                  <span>Direct access to product team</span>
                </div>
              </div>
            </div>
            <p className="text-xs text-slate-500 mb-6">
              Every plan includes: No AI training on your data • Role-based permissions • Attorney review workflow • 14-day free trial
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-3 rounded-xl border border-brand-500/20 bg-brand-500/5">
              <DollarSign className="w-4 h-4 text-brand-500 shrink-0" strokeWidth={1.5} />
              <p className="text-sm text-slate-300">
                If LegalBreeze saves just{' '}
                <span className="text-white font-semibold">3 hours per month</span>, it pays
                for itself. Most firms save far more.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pricing-tiers-heading" className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <h2 id="pricing-tiers-heading" className="sr-only">Pricing tiers</h2>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-10 max-w-5xl mx-auto">
            <div className="flex items-center gap-3">
              <span className={`text-sm font-medium ${!annual ? 'text-slate-50' : 'text-slate-400'}`}>Monthly</span>
              <button
                onClick={() => setAnnual(!annual)}
                className="relative w-14 h-7 rounded-full transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950"
                style={{ backgroundColor: annual ? '#2563eb' : '#334155' }}
                role="switch"
                aria-checked={annual}
                aria-label="Toggle annual billing"
              >
                <span className={`absolute top-0.5 left-0.5 w-6 h-6 rounded-full bg-white transition-transform duration-300 ${annual ? 'translate-x-7' : 'translate-x-0'}`} />
              </button>
              <span className={`text-sm font-medium ${annual ? 'text-slate-50' : 'text-slate-400'}`}>Annual</span>
              {annual && (
                <span className="text-xs font-semibold text-accent-500 bg-accent-500/10 px-2.5 py-1 rounded-full">
                  Save 15-17%
                </span>
              )}
            </div>
          </div>

          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 mb-10">
            {['Source-linked outputs', 'Secure workspace', 'Integrates with your stack', 'Fast onboarding'].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-accent-500 shrink-0" strokeWidth={2.5} />
                <span className="text-xs text-slate-400">{item}</span>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 max-w-7xl mx-auto">
            {tierDefs.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col p-6 rounded-2xl border transition-all duration-300 ${
                  tier.tag === 'Most Popular'
                    ? 'border-brand-500/40 bg-slate-900/50 ring-1 ring-brand-500/20'
                    : tier.tag === 'Custom'
                    ? 'border-accent-500/30 bg-slate-900/30'
                    : 'border-slate-800 bg-slate-900/30 hover:border-slate-700'
                }`}
              >
                {tier.tag ? (
                  <span className={`text-xs font-bold uppercase tracking-wider mb-3 flex items-center gap-1.5 ${
                    tier.tag === 'Most Popular' ? 'text-brand-500' : 'text-accent-500'
                  }`}>
                    <Star className={`w-3 h-3 ${tier.tag === 'Most Popular' ? 'fill-brand-500' : 'fill-accent-500'}`} />
                    {tier.tag}
                  </span>
                ) : (
                  <div className="h-[24px] mb-3" />
                )}

                <div className="flex items-center gap-3 mb-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                    tier.tag === 'Most Popular' ? 'bg-brand-500/15' : tier.tag === 'Custom' ? 'bg-accent-500/10' : 'bg-slate-800'
                  }`}>
                    <tier.icon className={`w-4 h-4 ${tier.tag === 'Custom' ? 'text-accent-500' : 'text-brand-500'}`} strokeWidth={1.5} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-50">{tier.name}</h3>
                    <p className="text-xs text-slate-500">{tier.audienceLabel}</p>
                  </div>
                </div>

                <div className="px-2.5 py-1 rounded-md bg-slate-800/50 mb-3 inline-flex self-start">
                  <p className="text-xs font-medium text-slate-300">{tier.outcomeLabel}</p>
                </div>

                <div className="mb-3">
                  {tier.monthlyPrice > 0 ? (
                    <>
                      <div className="flex items-baseline gap-1">
                        <span className="text-2xl font-extrabold text-white">
                          ${annual ? tier.annualPrice.toLocaleString() : tier.monthlyPrice.toLocaleString()}
                        </span>
                        <span className="text-sm text-slate-400">/mo</span>
                      </div>
                      {annual ? (
                        <p className="text-xs text-slate-500 mt-0.5">billed annually ({Math.round((1 - tier.annualPrice / tier.monthlyPrice) * 100)}% savings)</p>
                      ) : (
                        <p className="text-xs text-slate-500 mt-0.5">billed monthly</p>
                      )}
                    </>
                  ) : (
                    <div>
                      <span className="text-2xl font-extrabold text-white">Custom</span>
                      <p className="text-xs text-slate-500 mt-0.5">tailored to your firm</p>
                    </div>
                  )}
                </div>

                <div className="p-3 rounded-lg bg-slate-950/50 border border-slate-800 mb-3">
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Seats Included</p>
                  <div className="space-y-1">
                    {tier.seatDetails.map((detail, i) => (
                      <p key={i} className="text-xs text-slate-300">{detail}</p>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-slate-400 leading-relaxed mb-4">
                  {tier.oneLiner}
                </p>

                <div className="space-y-2 mb-4">
                  {tier.bulletPrefix && (
                    <p className="text-xs font-semibold text-brand-500 uppercase tracking-wider pb-1">
                      {tier.bulletPrefix}
                    </p>
                  )}
                  {tier.bullets.slice(0, 4).map((f, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <Check className="w-3 h-3 text-brand-500 shrink-0 mt-0.5" strokeWidth={2.5} />
                      <span className="text-xs text-slate-300 leading-snug">{f}</span>
                    </div>
                  ))}
                  {tier.bullets.length > 4 && (
                    <p className="text-xs text-slate-500 pl-5">+{tier.bullets.length - 4} more features</p>
                  )}
                </div>

                <div className="p-2.5 rounded-lg bg-slate-800/30 border border-slate-800/50 mb-4">
                  <p className="text-xs font-medium text-slate-500 uppercase tracking-wider mb-1.5">Usage</p>
                  <div className="space-y-0.5">
                    {tier.usageLimits.map((limit, i) => (
                      <p key={i} className="text-xs text-slate-400">{limit}</p>
                    ))}
                  </div>
                </div>

                <Link
                  to={tier.ctaHref}
                  className={`mt-auto text-center text-sm py-2.5 px-5 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center gap-2 ${
                    tier.ctaStyle === 'primary'
                      ? 'bg-brand-500 text-white hover:bg-brand-600 shadow-lg shadow-brand-500/20'
                      : 'border border-slate-700 text-slate-200 hover:border-slate-500 hover:text-white'
                  }`}
                >
                  {tier.cta}
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-10 max-w-3xl mx-auto p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5">
            <div className="flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-100 mb-1">Not sure which plan fits?</p>
                <p className="text-sm text-slate-400">
                  Book a 15-minute call and we will recommend the right plan based on your firm size, workflows, and goals.
                </p>
              </div>
              <Link to="/contact" className="btn-primary text-sm px-6 py-2.5 gap-2 shrink-0">
                Talk to Sales
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>

          <div className="mt-6 text-center space-y-2">
            <p className="text-sm text-slate-400">
              Staff/paralegal seats included on every plan. Flat monthly pricing. No per-token fees.
            </p>
            <p className="text-xs text-slate-500">
              Need 50+ users or have procurement requirements?{' '}
              <Link to="/contact" className="text-brand-400 hover:text-brand-300 transition-colors">
                Contact us for enterprise pricing.
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="pilot-heading">
        <div className="container-max mx-auto">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-10">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-accent-500/30 bg-accent-500/10 mb-4">
                <Sparkles className="w-3.5 h-3.5 text-accent-500" />
                <span className="text-xs font-semibold text-accent-400">Founding Firm Program</span>
              </div>
              <h2 id="pilot-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
                Prove ROI on your documents — in 14 days.
              </h2>
              <p className="text-lg text-slate-300 leading-relaxed max-w-2xl mx-auto">
                We will run LegalBreeze on 3–5 real contracts, set up your starter clause playbook,
                and measure time saved and QC improvements with your pilot team.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6 mb-10">
              {[
                {
                  step: '01',
                  title: 'Run Real Contracts',
                  desc: 'Upload 3-5 actual contracts from your current workload. See AI-powered review, risk scoring, and redline suggestions on your documents.',
                  icon: FileText,
                },
                {
                  step: '02',
                  title: 'Build Your Playbook',
                  desc: 'We help you create a starter clause library with your standard positions and fallback language — ready to use on day one.',
                  icon: Scale,
                },
                {
                  step: '03',
                  title: 'Measure the Impact',
                  desc: 'Track time saved per contract, QC improvements, and team adoption. Get a clear ROI report before you commit.',
                  icon: Calculator,
                },
              ].map((item) => (
                <div key={item.step} className="p-6 rounded-xl border border-slate-800 bg-slate-900/30">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-xl bg-accent-500/10 flex items-center justify-center">
                      <item.icon className="w-5 h-5 text-accent-500" strokeWidth={1.5} />
                    </div>
                    <span className="text-xs font-bold text-accent-500 uppercase tracking-wider">Step {item.step}</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-100 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>

            <div className="p-8 rounded-2xl border border-accent-500/30 bg-gradient-to-br from-accent-500/5 to-slate-900/50">
              <div className="flex flex-col lg:flex-row gap-8 items-start">
                <div className="flex-1">
                  <p className="text-sm font-semibold text-accent-400 mb-3">What is included in the pilot</p>
                  <div className="grid sm:grid-cols-2 gap-3 mb-6">
                    {[
                      '14-day full access trial',
                      '3-5 contract reviews with your documents',
                      'Starter clause playbook setup',
                      'Dedicated onboarding call',
                      '2-3 pilot team members included',
                      'Time-saved tracking dashboard',
                      'ROI report at pilot end',
                      'No commitment required',
                    ].map((item) => (
                      <div key={item} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" />
                        <span className="text-sm text-slate-300">{item}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex flex-col sm:flex-row gap-3">
                    <Link to="/contact" className="btn-primary text-sm px-6 py-3 gap-2">
                      Start Your 14-Day Pilot
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                    <Link to="/guided-evaluation" className="btn-outline text-sm px-6 py-3">
                      See Full Evaluation Process
                    </Link>
                  </div>
                </div>
                <div className="w-full lg:w-72 space-y-4">
                  <div className="p-5 rounded-xl bg-slate-900/80 border border-slate-800">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Founding Firm Spots
                    </p>
                    <p className="text-4xl font-extrabold text-white mb-1">50</p>
                    <p className="text-sm text-slate-400 mb-4">firms remaining</p>
                    <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-accent-500 rounded-full" style={{ width: '0%' }} />
                    </div>
                    <p className="text-xs text-slate-500 mt-2">Lock in current pricing for life</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-500/5 border border-brand-500/20">
                    <p className="text-xs font-semibold text-brand-400 mb-1">Founding Firm Benefits</p>
                    <ul className="text-xs text-slate-400 space-y-1">
                      <li>• Lifetime rate lock</li>
                      <li>• Priority feature requests</li>
                      <li>• Direct product team access</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="roi-heading" className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start max-w-6xl">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
                ROI by Role
              </p>
              <h2 id="roi-heading" className="text-heading-sm md:text-heading font-bold text-white mb-6">
                One billable hour covers it.
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Most attorneys bill $250–$400/hour. LegalBreeze recovers 2–5 hours per
                attorney per week in research, drafting, and contract review.
              </p>

              <div className="space-y-6 mb-6">
                {roiByRole.map((role) => (
                  <div key={role.role} className="p-5 rounded-xl border border-slate-800 bg-slate-950/50">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center">
                        <role.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-100">{role.role}</p>
                        <p className="text-xs text-slate-500">Weekly time savings</p>
                      </div>
                    </div>
                    <div className="space-y-2 mb-4">
                      {role.savings.map((saving) => (
                        <div key={saving.task} className="flex items-center justify-between text-sm">
                          <span className="text-slate-400">{saving.task}</span>
                          <div className="text-right">
                            <span className="text-slate-300 font-medium">{saving.hours}</span>
                            <span className="text-slate-500 text-xs ml-2">({saving.value})</span>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                      <span className="text-xs font-medium text-slate-500 uppercase tracking-wider">Weekly value</span>
                      <span className="text-base font-bold text-accent-400">{role.totalWeekly}</span>
                    </div>
                  </div>
                ))}
              </div>

              <details className="group">
                <summary className="cursor-pointer text-xs font-semibold text-brand-500 hover:text-brand-400 transition-colors flex items-center gap-1.5 list-none">
                  <ChevronDown className="w-3.5 h-3.5 group-open:rotate-180 transition-transform" />
                  How we calculate this
                </summary>
                <div className="mt-3 p-4 rounded-xl border border-slate-800 bg-slate-900/30">
                  <p className="text-xs text-slate-500 leading-relaxed">
                    Attorney estimates use $300/hr avg billing rate. Paralegal estimates use $50/hr internal cost.
                    Actual results vary by practice area, matter volume, and adoption rate. Research savings come
                    from faster citation finding; drafting savings from template acceleration; contract review
                    savings from automated clause scanning. Time saved does not automatically convert to billable
                    time — results depend on firm utilization and billing practices.
                  </p>
                </div>
              </details>
            </div>

            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-widest mb-6">
                Estimate your firm's ROI
              </p>
              <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/50">
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-3">
                    <label className="text-sm font-semibold text-slate-300">Team size</label>
                    <span className="text-lg font-extrabold text-white">{teamSize}</span>
                  </div>
                  <input
                    type="range"
                    min="1"
                    max="50"
                    value={teamSize}
                    onChange={(e) => setTeamSize(Number(e.target.value))}
                    className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-brand-500"
                    aria-label="Team size"
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-slate-600">Solo</span>
                    <span className="text-xs text-slate-600">50</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <div className={`text-xs px-1.5 py-0.5 rounded ${teamSize <= 2 ? 'bg-brand-500/20 text-brand-400' : 'text-slate-600'}`}>Solo</div>
                    <div className={`text-xs px-1.5 py-0.5 rounded ${teamSize > 2 && teamSize <= 5 ? 'bg-brand-500/20 text-brand-400' : 'text-slate-600'}`}>Core</div>
                    <div className={`text-xs px-1.5 py-0.5 rounded ${teamSize > 5 && teamSize <= 15 ? 'bg-brand-500/20 text-brand-400' : 'text-slate-600'}`}>Plus</div>
                    <div className={`text-xs px-1.5 py-0.5 rounded ${teamSize > 15 ? 'bg-accent-500/20 text-accent-400' : 'text-slate-600'}`}>Enterprise</div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  <div className="p-4 rounded-xl bg-slate-950/70 border border-slate-800">
                    <p className="text-xs text-slate-500 mb-1">Monthly cost</p>
                    <p className="text-2xl font-extrabold text-white">${monthlyCost.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{activeTier.name}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-brand-500/5 border border-brand-500/20">
                    <p className="text-xs text-slate-500 mb-1">Time value recovered</p>
                    <p className="text-2xl font-extrabold text-brand-400">${monthlyValue.toLocaleString()}</p>
                    <p className="text-xs text-slate-500 mt-0.5">per month est.</p>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-950/50 border border-slate-800 text-center">
                  <p className="text-xs text-slate-500 mb-1 uppercase tracking-wider">Estimated ROI</p>
                  <p className="text-4xl font-extrabold text-white">{roi}x</p>
                  <p className="text-xs text-slate-400 mt-1">return on investment</p>
                </div>

                <p className="text-xs text-slate-600 mt-4 leading-relaxed">
                  Conservative estimate. 3 hrs/week saved per team member at $300/hr avg. Actual results vary.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="onboarding-heading" className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Onboarding</p>
            <h2 id="onboarding-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Productive from day one. Embedded by day thirty.
            </h2>
            <p className="text-slate-300 leading-relaxed">
              No IT team. No months-long implementation. Most firms are fully operational within one day.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mb-10">
            {onboardingMilestones.map((m) => (
              <div key={m.day} className="flex flex-col p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <m.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <span className="text-xs font-bold text-brand-500 uppercase tracking-wider">{m.day}</span>
                </div>
                <h3 className="text-sm font-bold text-slate-50 mb-3">{m.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed flex-1">{m.desc}</p>
              </div>
            ))}
          </div>

          <div className="p-6 rounded-2xl border border-brand-500/20 bg-brand-500/5 max-w-3xl">
            <div className="flex items-start gap-4">
              <Clock className="w-5 h-5 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
              <div>
                <p className="text-sm font-semibold text-slate-50 mb-1">
                  Why we include an onboarding call with every trial
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Firms that complete a guided activation call convert to paid at 2x the rate of
                  those that don't. The call takes 15 minutes and gets your first real output live.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="comparison-heading" className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="text-center mb-8">
            <button
              onClick={() => setShowComparison(!showComparison)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-brand-500 hover:text-brand-400 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-lg px-4 py-2"
              aria-expanded={showComparison}
              aria-controls="comparison-table"
            >
              {showComparison ? (
                <><span>Hide full feature comparison</span><ChevronUp className="w-4 h-4" /></>
              ) : (
                <><span>See full feature comparison</span><ChevronDown className="w-4 h-4" /></>
              )}
            </button>
          </div>

          {showComparison && (
            <div id="comparison-table" className="overflow-x-auto">
              <h2 id="comparison-heading" className="sr-only">Full feature comparison</h2>
              <table className="w-full min-w-[800px] text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800">
                    <th className="py-4 pr-4 text-xs font-semibold text-slate-400 uppercase tracking-wider w-[36%]">Feature</th>
                    <th className="py-4 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center w-[16%]">Solo</th>
                    <th className="py-4 px-2 text-xs font-semibold text-brand-500 uppercase tracking-wider text-center w-[16%]">Firm Core</th>
                    <th className="py-4 px-2 text-xs font-semibold text-slate-400 uppercase tracking-wider text-center w-[16%]">Firm Plus</th>
                    <th className="py-4 pl-2 text-xs font-semibold text-accent-500 uppercase tracking-wider text-center w-[16%]">Enterprise</th>
                  </tr>
                </thead>
                <tbody>
                  {featureComparison.map((cat) => (
                    <>
                      <tr key={`cat-${cat.category}`}>
                        <td colSpan={5} className="pt-8 pb-3 text-sm font-bold text-slate-50 uppercase tracking-wider border-b border-slate-800/50">
                          {cat.category}
                        </td>
                      </tr>
                      {cat.rows.map((row) => (
                        <tr key={row.feature} className="border-b border-slate-800/30 hover:bg-slate-900/30 transition-colors">
                          <td className="py-3 pr-4 text-sm text-slate-300">{row.feature}</td>
                          <td className="py-3 px-2 text-center"><Cell value={row.solo} /></td>
                          <td className="py-3 px-2 text-center bg-brand-500/[0.03]"><Cell value={row.core} /></td>
                          <td className="py-3 px-2 text-center"><Cell value={row.plus} /></td>
                          <td className="py-3 pl-2 text-center bg-accent-500/[0.02]"><Cell value={row.enterprise} /></td>
                        </tr>
                      ))}
                    </>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      <section aria-labelledby="referral-heading" className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-start max-w-5xl">
            <div>
              <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">Refer a Firm</p>
              <h2 id="referral-heading" className="text-heading-sm md:text-heading font-bold text-white mb-6">
                Help a colleague. Earn free months.
              </h2>
              <p className="text-slate-300 leading-relaxed mb-8">
                Small and mid-size firms trust peer recommendations above all else. When
                LegalBreeze works for you, sharing it rewards everyone.
              </p>
              <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2 inline-flex">
                Learn About the Program
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="space-y-4">
              {referralTiers.map((r) => (
                <div key={r.action} className="flex items-center gap-5 p-5 rounded-xl border border-slate-800 bg-slate-900/30">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <r.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-50 mb-0.5">{r.action}</p>
                    <p className="text-sm text-slate-400">{r.reward}</p>
                  </div>
                </div>
              ))}
              <div className="p-5 rounded-xl border border-dashed border-slate-800 bg-slate-900/10">
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
                  Founding Member Network
                </p>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Top early adopters are invited to our Founding Member Network — with quarterly
                  AI briefings, early feature access, and direct roadmap input.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="trust-heading" className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto max-w-5xl">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-8">Security & Trust</p>
          <div className="grid md:grid-cols-3 gap-5">
            {[
              {
                icon: Shield,
                title: 'Your Data Stays Yours',
                desc: 'Never used to train AI models. AES-256 encrypted at rest and in transit. Matter-level data isolation on every plan.',
              },
              {
                icon: Zap,
                title: 'No Hidden Costs',
                desc: 'Flat per-attorney pricing. Staff seats included. No token confusion, no surprise overages, no usage traps.',
              },
              {
                icon: Users,
                title: 'Built for Confidentiality',
                desc: 'Architected for attorney-client privilege from day one. GDPR and CCPA-aligned processes. Full audit logging.',
              },
            ].map((item) => (
              <div key={item.title} className="p-6 rounded-xl border border-slate-800 bg-slate-950/50">
                <item.icon className="w-5 h-5 text-brand-500 mb-3" strokeWidth={1.5} />
                <h3 className="text-sm font-semibold text-slate-50 mb-2">{item.title}</h3>
                <p className="text-sm text-slate-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="faq-heading" className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-12">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">FAQ</p>
            <h2 id="faq-heading" className="text-heading-sm md:text-heading font-bold text-white">
              Common questions answered
            </h2>
          </div>
          <div className="max-w-3xl space-y-3">
            {faqs.map((faq, idx) => (
              <div key={faq.q} className="rounded-xl border border-slate-800 bg-slate-950/50 overflow-hidden">
                <button
                  onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                  className="flex items-center justify-between w-full px-6 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 rounded-xl"
                  aria-expanded={expandedFaq === idx}
                >
                  <div className="flex items-start gap-3">
                    <HelpCircle className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="text-sm font-semibold text-slate-50">{faq.q}</span>
                  </div>
                  {expandedFaq === idx
                    ? <ChevronUp className="w-4 h-4 text-slate-400 shrink-0 ml-4" />
                    : <ChevronDown className="w-4 h-4 text-slate-400 shrink-0 ml-4" />
                  }
                </button>
                {expandedFaq === idx && (
                  <div className="px-6 pb-4 pl-[52px]">
                    <p className="text-sm text-slate-400 leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="mt-12 max-w-3xl p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
            <p className="text-sm font-semibold text-slate-50 mb-2">Have more questions?</p>
            <p className="text-sm text-slate-400 leading-relaxed mb-4">
              We're happy to walk through your specific situation, including bar association
              discounts, legal aid pricing, and custom enterprise packaging.
            </p>
            <Link to="/contact" className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors">
              Reach out to us <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              The pricing questions buyers actually ask
            </h2>
            <div className="space-y-2">
              {[
                { q: 'Is this per user or per firm?', a: 'Priced per attorney seat, with 2 staff/paralegal seats included per attorney seat on every plan.' },
                { q: 'Can we start small?', a: 'Yes — run a guided evaluation with a small pilot group, then expand to the full team once ROI is proven.' },
                { q: 'Do we need annual to start?', a: 'Start with the guided evaluation. We will align on the right plan once you have seen the results on your documents.' },
              ].map((obj, i) => (
                <div key={i} className="p-5 rounded-xl border border-slate-800 bg-slate-900/30">
                  <p className="text-sm font-semibold text-slate-100 mb-2">"{obj.q}"</p>
                  <p className="text-sm text-slate-400 leading-relaxed">{obj.a}</p>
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
