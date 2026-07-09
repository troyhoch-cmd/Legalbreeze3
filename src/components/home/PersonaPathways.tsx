import { Link } from 'react-router-dom';
import { ArrowRight, Scale, Users, Briefcase, Building2, UserCheck } from 'lucide-react';

const personas = [
  {
    id: 'attorneys',
    title: 'Attorneys',
    icon: Scale,
    description: 'Accelerate review, research, and drafting while maintaining full control over work product quality.',
    outcomes: [
      '2-5 hrs saved per week',
      '90% faster first-pass review',
      'Consistent risk identification',
    ],
    href: '/solutions/solo-attorneys',
    color: 'border-brand-500/30 bg-brand-500/5 hover:border-brand-500/50',
    iconColor: 'text-brand-500 bg-brand-500/10',
  },
  {
    id: 'paralegals',
    title: 'Paralegals & Staff',
    icon: Users,
    description: 'Prepare first drafts, organize documents, and support attorneys with AI-assisted research.',
    outcomes: [
      'Faster document prep',
      'Streamlined intake',
      'Reduced repetitive work',
    ],
    href: '/solutions/paralegals',
    color: 'border-accent-500/30 bg-accent-500/5 hover:border-accent-500/50',
    iconColor: 'text-accent-500 bg-accent-500/10',
  },
  {
    id: 'admins',
    title: 'Firm Admins & IT',
    icon: Building2,
    description: 'Manage permissions, monitor usage, configure integrations, and maintain security controls.',
    outcomes: [
      'Role-based access control',
      'Usage analytics & audit logs',
      'SSO & integration support',
    ],
    href: '/security',
    color: 'border-sky-500/30 bg-sky-500/5 hover:border-sky-500/50',
    iconColor: 'text-sky-500 bg-sky-500/10',
  },
  {
    id: 'clients',
    title: 'Firm Clients',
    icon: UserCheck,
    description: 'Benefit from faster turnaround, consistent quality, and transparent billing from your legal team.',
    outcomes: [
      'Faster case resolution',
      'Consistent document quality',
      'Transparent process',
    ],
    href: '/about',
    color: 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500/50',
    iconColor: 'text-emerald-500 bg-emerald-500/10',
  },
];

export default function PersonaPathways() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="persona-heading">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-12">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Who It's For
          </p>
          <h2 id="persona-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
            Tailored for every role in your firm
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Different team members have different needs. See how LegalBreeze fits into your specific workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {personas.map((persona) => (
            <Link
              key={persona.id}
              to={persona.href}
              className={`group p-6 rounded-2xl border transition-all duration-300 ${persona.color}`}
            >
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${persona.iconColor}`}>
                <persona.icon className="w-6 h-6" strokeWidth={1.5} />
              </div>

              <h3 className="text-lg font-bold text-white mb-2">{persona.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                {persona.description}
              </p>

              <div className="space-y-2 mb-5">
                {persona.outcomes.map((outcome) => (
                  <div key={outcome} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-600" />
                    <span className="text-xs text-slate-300">{outcome}</span>
                  </div>
                ))}
              </div>

              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-400 group-hover:text-brand-300 transition-colors">
                Learn more
                <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
