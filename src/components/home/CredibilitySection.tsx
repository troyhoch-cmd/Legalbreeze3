import { Link } from 'react-router-dom';
import {
  Shield, Users, CheckCircle2, ArrowRight, Award,
  Code, Scale, FileCheck, Calendar, Lock
} from 'lucide-react';

const foundingTeam = [
  {
    initials: 'TH',
    name: 'Troy Hoch',
    role: 'Founder & CEO',
    expertise: 'Legal technology, AI systems architecture, product strategy',
    background: '7+ years building legal technology solutions'
  }
];

const advisoryBoard = [
  {
    category: 'Legal Practice',
    description: 'Practicing attorneys from litigation, transactional, and compliance backgrounds',
    status: 'Accepting applications'
  },
  {
    category: 'Legal Technology',
    description: 'Leaders from established legaltech companies with scaling experience',
    status: 'Accepting applications'
  },
  {
    category: 'AI/ML Engineering',
    description: 'Experts in LLM deployment, RAG architecture, and responsible AI',
    status: 'Accepting applications'
  },
  {
    category: 'Information Security',
    description: 'Security professionals with legal industry compliance expertise',
    status: 'Accepting applications'
  }
];

const securityRoadmap = [
  { milestone: 'Infrastructure security audit', status: 'Completed', date: 'Q1 2026' },
  { milestone: 'Penetration testing (third-party)', status: 'Completed', date: 'Q1 2026' },
  { milestone: 'SOC 2 Type I preparation', status: 'In Progress', date: 'Q2 2026' },
  { milestone: 'SOC 2 Type II audit', status: 'Scheduled', date: 'Q3 2026' },
  { milestone: 'ISO 27001 certification', status: 'Planned', date: 'Q1 2027' }
];

const qaMethodology = [
  {
    phase: 'Automated Testing',
    description: 'Continuous integration with unit, integration, and end-to-end test suites',
    coverage: 'All code changes'
  },
  {
    phase: 'AI Output Validation',
    description: 'Systematic evaluation of AI outputs against legal accuracy benchmarks',
    coverage: 'Research, drafting, review'
  },
  {
    phase: 'Security Scanning',
    description: 'Automated vulnerability scanning and dependency audits',
    coverage: 'Every deployment'
  },
  {
    phase: 'Beta Testing Program',
    description: 'Real-world validation with practicing attorneys before feature release',
    coverage: 'All major features'
  },
  {
    phase: 'Incident Review',
    description: 'Post-incident analysis with documented learnings and preventive measures',
    coverage: 'All production issues'
  }
];

export default function CredibilitySection() {
  return (
    <section className="section-padding bg-slate-950 border-t border-slate-800/50" aria-labelledby="credibility-heading">
      <div className="container-max mx-auto">
        <div className="max-w-2xl mb-16">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
            Pre-Launch Credibility
          </p>
          <h2 id="credibility-heading" className="text-heading-sm md:text-heading font-bold text-white mb-4">
            Built to earn your trust before we ask for your business
          </h2>
          <p className="text-slate-300 leading-relaxed">
            We're pre-launch, which means we can't point to years of customer success.
            Instead, we're transparent about who we are, how we build, and where we're headed.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Users className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-slate-50">Founding Team</h3>
            </div>
            {foundingTeam.map((member) => (
              <div key={member.name} className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30 mb-4">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-500 font-bold text-lg">
                    {member.initials}
                  </div>
                  <div>
                    <p className="font-semibold text-slate-50">{member.name}</p>
                    <p className="text-sm text-slate-400">{member.role}</p>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-start gap-2">
                    <Code className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="text-sm text-slate-300">{member.expertise}</span>
                  </div>
                  <div className="flex items-start gap-2">
                    <Award className="w-4 h-4 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
                    <span className="text-sm text-slate-300">{member.background}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <Scale className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-slate-50">Advisory Board</h3>
            </div>
            <div className="space-y-3">
              {advisoryBoard.map((advisor) => (
                <div key={advisor.category} className="p-4 rounded-xl border border-slate-800 bg-slate-900/30">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-sm font-semibold text-slate-100">{advisor.category}</p>
                    <span className="text-xs text-brand-400 bg-brand-500/10 px-2.5 py-1 rounded-full">
                      {advisor.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">{advisor.description}</p>
                </div>
              ))}
            </div>
            <p className="text-xs text-slate-500 mt-4">
              Advisory board members will be announced as positions are filled.
            </p>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-slate-50">Security Roadmap</h3>
            </div>
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
              <div className="space-y-4">
                {securityRoadmap.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-3 h-3 rounded-full shrink-0 ${
                        item.status === 'Completed' ? 'bg-accent-500' :
                        item.status === 'In Progress' ? 'bg-brand-500' :
                        item.status === 'Scheduled' ? 'bg-warm-500' : 'bg-slate-600'
                      }`} />
                      {idx < securityRoadmap.length - 1 && (
                        <div className="w-px h-8 bg-slate-800 my-1" />
                      )}
                    </div>
                    <div className="flex-1 flex items-center justify-between pb-4">
                      <div>
                        <p className="text-sm text-slate-200">{item.milestone}</p>
                        <span className={`text-xs ${
                          item.status === 'Completed' ? 'text-accent-400' :
                          item.status === 'In Progress' ? 'text-brand-400' :
                          item.status === 'Scheduled' ? 'text-warm-400' : 'text-slate-500'
                        }`}>
                          {item.status}
                        </span>
                      </div>
                      <span className="text-xs text-slate-500">{item.date}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-4 border-t border-slate-800 mt-2">
                <Link
                  to="/trust-center"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 transition-colors"
                >
                  View full security documentation
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <FileCheck className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
              <h3 className="text-lg font-semibold text-slate-50">QA & Testing Methodology</h3>
            </div>
            <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
              <div className="space-y-4">
                {qaMethodology.map((phase) => (
                  <div key={phase.phase} className="flex items-start gap-3">
                    <CheckCircle2 className="w-4 h-4 text-accent-500 shrink-0 mt-0.5" strokeWidth={2} />
                    <div>
                      <p className="text-sm font-medium text-slate-200">{phase.phase}</p>
                      <p className="text-sm text-slate-400">{phase.description}</p>
                      <span className="text-xs text-slate-500">Coverage: {phase.coverage}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 p-8 rounded-2xl border border-brand-500/20 bg-brand-500/5">
          <div className="flex items-start gap-4">
            <Lock className="w-6 h-6 text-brand-500 shrink-0 mt-0.5" strokeWidth={1.5} />
            <div>
              <p className="text-base font-semibold text-slate-50 mb-2">
                Questions about our team or methodology?
              </p>
              <p className="text-sm text-slate-400 leading-relaxed mb-4">
                We're happy to discuss our technical architecture, security practices, or
                team background with prospective customers and partners.
              </p>
              <Link to="/contact" className="btn-primary text-sm px-6 py-2.5 gap-2">
                Schedule a Call
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
