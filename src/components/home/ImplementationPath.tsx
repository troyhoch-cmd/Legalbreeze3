import { Link } from 'react-router-dom';
import {
  ArrowRight, Calendar, Upload, Settings, Users, GraduationCap,
  CheckCircle2, Clock, Shield, Zap
} from 'lucide-react';

const steps = [
  {
    number: '01',
    title: 'Onboarding',
    duration: '15 minutes',
    description: 'Create your account, connect integrations, and configure basic firm settings.',
    details: [
      'Account setup & SSO configuration',
      'Connect Clio, Google Drive, or upload directly',
      'Invite team members with role assignments',
    ],
    icon: Calendar,
  },
  {
    number: '02',
    title: 'Document Upload',
    duration: 'Same day',
    description: 'Upload existing contracts, templates, and firm knowledge to build your AI context.',
    details: [
      'Bulk upload contracts and precedent',
      'Configure firm playbooks and clause positions',
      'Set matter-level data permissions',
    ],
    icon: Upload,
  },
  {
    number: '03',
    title: 'Training & Adoption',
    duration: '1-2 weeks',
    description: 'Your team learns workflows through guided sessions and self-paced resources.',
    details: [
      'Live onboarding call with specialist',
      'Role-specific training materials',
      'Slack/email support during rollout',
    ],
    icon: GraduationCap,
  },
  {
    number: '04',
    title: 'Full Deployment',
    duration: 'Ongoing',
    description: 'Monitor usage, refine workflows, and expand adoption across practice areas.',
    details: [
      'Usage analytics and ROI tracking',
      'Quarterly business reviews available',
      'Continuous feature updates',
    ],
    icon: Settings,
  },
];

const supportFeatures = [
  { icon: Clock, label: '15-min to first output', desc: 'Median onboarding time' },
  { icon: Users, label: 'Dedicated onboarding', desc: 'Live specialist support' },
  { icon: Shield, label: 'Data migration help', desc: 'Secure import assistance' },
  { icon: Zap, label: 'No disruption', desc: 'Works alongside existing tools' },
];

export default function ImplementationPath() {
  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="implementation-heading">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Implementation Path
          </p>
          <h2 id="implementation-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
            From signup to ROI in days, not months
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Clear timeline, hands-on support, and no lengthy implementation projects. Most firms see measurable results within two weeks.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-6 mb-12">
          {steps.map((step, idx) => (
            <div
              key={step.number}
              className="relative p-6 rounded-2xl border border-slate-800 bg-slate-950/50"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center">
                  <step.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <span className="text-xs font-bold text-brand-500">{step.number}</span>
                  <h3 className="text-base font-semibold text-white">{step.title}</h3>
                </div>
              </div>

              <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-800 text-xs font-medium text-slate-300 mb-3">
                <Clock className="w-3 h-3 text-slate-400" />
                {step.duration}
              </div>

              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {step.description}
              </p>

              <div className="space-y-2">
                {step.details.map((detail) => (
                  <div key={detail} className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-xs text-slate-300">{detail}</span>
                  </div>
                ))}
              </div>

              {idx < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gradient-to-r from-slate-700 to-slate-800" />
              )}
            </div>
          ))}
        </div>

        <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50 max-w-4xl">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {supportFeatures.map((feat) => (
              <div key={feat.label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-lg bg-slate-800 flex items-center justify-center shrink-0">
                  <feat.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-100">{feat.label}</p>
                  <p className="text-xs text-slate-500">{feat.desc}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 pt-4 border-t border-slate-800">
            <Link to="/contact" className="btn-primary text-sm px-6 py-2.5 gap-2">
              Schedule Onboarding Call
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link to="/guided-evaluation" className="btn-outline text-sm px-6 py-2.5">
              Start 14-Day Evaluation
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
