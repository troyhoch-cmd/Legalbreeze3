import { demoBookingHref } from '../lib/demo-booking';
import { Link } from 'react-router-dom';
import { Target, Heart, Shield, Lightbulb, ArrowRight } from 'lucide-react';
import CTABar from '../components/home/CTABar';
import CredibilitySection from '../components/home/CredibilitySection';

const values = [
  {
    icon: Target,
    title: 'Purpose-Built for Law',
    description: 'Every feature, every model, every pipeline is designed for legal workflows and attorney-client privilege.',
  },
  {
    icon: Shield,
    title: 'Security Without Compromise',
    description: 'Our infrastructure was architected from scratch to exceed the strictest legal industry security requirements.',
  },
  {
    icon: Heart,
    title: 'Founder-Led Passion',
    description: 'Born from a founder who saw firsthand how technology could transform legal services and level the playing field.',
  },
  {
    icon: Lightbulb,
    title: 'Continuous Innovation',
    description: 'Constantly pushing boundaries -- from multi-model orchestration to RAG pipelines to real-time contract intelligence.',
  },
];

const milestones = [
  { value: 'Multiple', label: 'Federal Trademarks' },
  { value: '5+', label: 'AI Models Integrated' },
  { value: 'SOC 2', label: 'Security Compliance' },
  { value: 'Early Access', label: 'Current Status' },
];

export default function AboutPage() {
  return (
    <>
      <section className="relative bg-slate-950 pt-32 pb-20 md:pt-40 md:pb-28">
        <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
          <div className="absolute bottom-1/4 left-1/3 w-[500px] h-[500px] bg-brand-500/[0.02] rounded-full blur-[120px]" />
        </div>
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-4">
              About
            </p>
            <h1 className="text-display-sm md:text-display font-extrabold text-white mb-6">
              Built over 7 years for real firm workflows — not AI demos.
            </h1>
            <p className="text-lg text-slate-300 leading-relaxed mb-6">
              LegalBreeze is designed to standardize quality, reduce review time, and keep
              partners in control — so firms can grow without sacrificing work product.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to={demoBookingHref} className="btn-primary text-sm px-8 py-3.5 gap-2">
                Book a 15-min Demo
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link to="/trust-center" className="btn-outline text-sm px-8 py-3.5">
                See Trust Center
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
            <div>
              <h2 className="text-heading-sm md:text-heading font-bold text-white mb-8">
                Our story
              </h2>
              <div className="space-y-6 text-slate-300 leading-relaxed">
                <p>
                  LegalBreeze was founded by Troy Hoch with a clear vision: to bring truly
                  intelligent AI to the legal industry -- not as a novelty, but as a transformative
                  tool that changes how legal work gets done.
                </p>
                <p>
                  Troy recognized that existing legal technology was either too generic or too narrow.
                  LegalBreeze takes a different approach: syndicating multi-tier AI models through
                  a proprietary RAG pipeline architecture that delivers legal-grade accuracy,
                  citation fidelity, and document intelligence.
                </p>
                <p>
                  LegalBreeze holds multiple federal trademarks and continues to push the boundaries
                  of what legal AI can accomplish for practicing attorneys.
                </p>
                <p>
                  The company is currently in early access, working with beta testers and
                  early adopters to refine the platform before broader launch.
                </p>
              </div>
            </div>

            <div className="space-y-8">
              <div className="rounded-2xl overflow-hidden">
                <img
                  src="/legalbreeze-architecture.webp"
                  alt="Sunlight along a series of limestone arches"
                  className="w-full h-72 lg:h-80 object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-8 rounded-2xl border border-slate-800 bg-slate-900/30">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-brand-500 font-bold text-lg">
                    TH
                  </div>
                  <div>
                    <p className="font-semibold text-slate-50">Troy Hoch</p>
                    <p className="text-sm text-slate-400">Founder & CEO</p>
                  </div>
                </div>
                <p className="text-sm text-slate-400 leading-relaxed">
                  Founded LegalBreeze to bring truly intelligent AI to the legal industry.
                  Building a platform that transforms how legal professionals research, draft,
                  and manage their practice.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {milestones.map((stat) => (
              <div key={stat.label}>
                <p className="text-3xl font-extrabold text-white mb-1">{stat.value}</p>
                <p className="text-sm text-slate-400">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-950 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl mb-16">
            <h2 className="text-heading-sm md:text-heading font-bold text-white">
              Our values
            </h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-8">
            {values.map((value) => (
              <div key={value.title} className="flex gap-5">
                <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center shrink-0">
                  <value.icon className="w-5 h-5 text-brand-500" strokeWidth={1.5} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-50 mb-2">{value.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{value.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="security" className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-2xl">
            <h2 className="text-heading-sm md:text-heading font-bold text-white mb-6">
              Legal-grade security
            </h2>
            <p className="text-slate-300 leading-relaxed mb-10">
              Your client data is protected by enterprise-grade security. We are building
              to SOC 2 compliance, GDPR and CCPA readiness, and HIPAA standards.
            </p>
            <Link to="/contact" className="btn-primary text-sm px-8 py-3.5 gap-2">
              Learn More
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      <section className="section-padding bg-slate-900/30 border-t border-slate-800/50">
        <div className="container-max mx-auto">
          <div className="max-w-3xl mx-auto">
            <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Common Questions</p>
            <h2 className="text-heading-sm font-bold text-white mb-10">
              Why firms switch (and stay)
            </h2>
            <div className="space-y-2">
              {[
                { q: 'We\'ve tried AI tools before — they didn\'t stick.', a: 'Adoption comes from workflow fit, governance, and reusable playbooks — not just a chat interface. LegalBreeze is built around the actual review and drafting workflow.' },
                { q: 'We can\'t risk quality drops.', a: 'Standardize outputs through firm playbooks and require attorney approval before anything is used or delivered. The system is designed to raise the floor, not lower it.' },
                { q: 'We need a vendor that will support rollout.', a: 'Guided evaluation is structured onboarding, not a DIY trial. We set up your playbooks, run the first reviews with you, and measure results before you commit.' },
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

      <CredibilitySection />

      <CTABar />
    </>
  );
}
