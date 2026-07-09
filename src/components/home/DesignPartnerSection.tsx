import { Link } from 'react-router-dom';
import {
  Users, ArrowRight, CheckCircle2, Star, MessageSquare,
  Zap, Gift, Calendar, Shield
} from 'lucide-react';

const benefits = [
  {
    icon: Gift,
    title: 'Founding Firm Pricing',
    description: 'Locked-in pricing for life. Design partners pay the lowest rates we will ever offer.'
  },
  {
    icon: MessageSquare,
    title: 'Direct Product Input',
    description: 'Monthly calls with the product team. Your feedback shapes the roadmap.'
  },
  {
    icon: Zap,
    title: 'Early Feature Access',
    description: 'Beta access to new capabilities before general release.'
  },
  {
    icon: Shield,
    title: 'White-Glove Onboarding',
    description: 'Dedicated implementation support. We configure your playbooks together.'
  }
];

const commitments = [
  'Use LegalBreeze on at least 2 real matters per month',
  'Participate in monthly feedback sessions (30 min)',
  'Allow anonymized usage data for product improvement',
  'Provide candid feedback on what works and what doesn\'t'
];

const timeline = [
  { phase: 'Application', description: 'Complete the design partner application', duration: '5 min' },
  { phase: 'Discovery Call', description: 'We learn about your practice and use cases', duration: '30 min' },
  { phase: 'Onboarding', description: 'Configure your workspace and upload initial documents', duration: '1-2 hrs' },
  { phase: 'Active Partnership', description: 'Use the platform and provide regular feedback', duration: '3-6 months' }
];

export default function DesignPartnerSection() {
  return (
    <section className="section-padding bg-slate-900/30 border-t border-slate-800/50" aria-labelledby="design-partner-heading">
      <div className="container-max mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-brand-500/30 bg-brand-500/10 mb-6">
              <Star className="w-3.5 h-3.5 text-brand-500" />
              <span className="text-xs font-semibold text-brand-400">Limited Availability</span>
            </div>
            <h2 id="design-partner-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
              Join Our Design Partner Program
            </h2>
            <p className="text-slate-300 leading-relaxed mb-6">
              We're selecting 10-20 firms to work closely with during our pre-launch phase.
              Design partners get early access, founding pricing, and direct influence on product direction.
            </p>
            <p className="text-sm text-slate-400 leading-relaxed mb-8">
              This isn't a free trial — it's a partnership. We're looking for firms who will use
              LegalBreeze on real work and provide honest feedback to help us build the right product.
            </p>

            <div className="space-y-4 mb-8">
              {benefits.map((benefit) => (
                <div key={benefit.title} className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-brand-500/10 flex items-center justify-center shrink-0">
                    <benefit.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-slate-100">{benefit.title}</p>
                    <p className="text-sm text-slate-400">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>

            <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
              Apply for Design Partner Program
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-6">
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
              <div className="flex items-center gap-3 mb-5">
                <Users className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                <h3 className="text-base font-semibold text-slate-50">What We Ask From Partners</h3>
              </div>
              <div className="space-y-3">
                {commitments.map((commitment, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} />
                    <span className="text-sm text-slate-300">{commitment}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-950/50">
              <div className="flex items-center gap-3 mb-5">
                <Calendar className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                <h3 className="text-base font-semibold text-slate-50">Partnership Timeline</h3>
              </div>
              <div className="space-y-4">
                {timeline.map((step, idx) => (
                  <div key={idx} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className="w-2.5 h-2.5 rounded-full bg-brand-500 shrink-0" />
                      {idx < timeline.length - 1 && (
                        <div className="w-px flex-1 bg-slate-800 my-1" />
                      )}
                    </div>
                    <div className="flex-1 pb-4">
                      <div className="flex items-center justify-between mb-1">
                        <p className="text-sm font-medium text-slate-200">{step.phase}</p>
                        <span className="text-xs text-slate-500">{step.duration}</span>
                      </div>
                      <p className="text-sm text-slate-400">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-5 rounded-xl border border-brand-500/20 bg-brand-500/5">
              <p className="text-sm text-slate-300 leading-relaxed">
                <span className="font-semibold text-slate-100">Ideal partners:</span> Solo practitioners,
                small firms (2-15 attorneys), and mid-sized teams looking to integrate AI into research,
                drafting, or contract review workflows.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
