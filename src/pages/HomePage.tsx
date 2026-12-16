import { demoBookingHref } from '../lib/demo-booking';
import { useState } from 'react';
import { ArrowDown, ArrowRight, ArrowUpRight, FileCheck2, FileText, LockKeyhole, PenLine, Search, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const workflows = [
  {
    name: 'Research',
    icon: Search,
    description: 'Build a research trail from the question to the authorities you need to review.',
    href: '/demo/research',
    linkLabel: 'Try research',
    prompt: 'What triggers the notice period under this agreement?',
    document: 'Master Services Agreement · § 12.3',
    title: 'Notice of non-renewal',
    answer: 'The notice deadline is measured from the end of the current term. Check the renewal date and the delivery requirements before relying on the deadline.',
    source: '§ 12.3 · Renewal and notice',
  },
  {
    name: 'Contract review',
    icon: FileCheck2,
    description: 'Surface deviations, prioritize clause risks, and prepare redlines for attorney review.',
    href: '/demo/contract',
    linkLabel: 'Try contract review',
    prompt: 'Review the liability terms in this vendor agreement.',
    document: 'Vendor Agreement · § 9.1',
    title: 'One-sided limitation of liability',
    answer: 'The vendor’s liability is capped at fees paid. The customer has no corresponding cap. Consider a mutual cap and review any carve-outs separately.',
    source: '§ 9.1 · Limitation of liability',
  },
  {
    name: 'Drafting',
    icon: PenLine,
    description: 'Turn matter facts and instructions into a first draft your team can refine.',
    href: '/features',
    linkLabel: 'Explore drafting',
    prompt: 'Prepare a first draft of a non-renewal notice.',
    document: 'Master Services Agreement · § 12.3',
    title: 'Notice of non-renewal',
    answer: 'Under Section 12.3 of the Master Services Agreement, we provide notice that we will not renew the agreement after the current term.',
    source: '§ 12.3 · Renewal and notice',
  },
];

export default function HomePage() {
  const [selected, setSelected] = useState(0);
  const workflow = workflows[selected];

  return (
    <div className="editorial-home">
      <section className="editorial-wrap editorial-hero" aria-labelledby="hero-heading">
        <div className="editorial-hero-copy">
          <p className="editorial-label">AI for legal practice</p>
          <h1 id="hero-heading">More time for the work that <em>takes judgment.</em></h1>
          <p className="editorial-intro">
            Research, review contracts, and draft from matter files in one workspace built for solo attorneys and small firms.
          </p>
          <div className="editorial-actions">
            <Link className="editorial-button" to={demoBookingHref}>Book a demo <ArrowUpRight size={17} /></Link>
            <a className="editorial-text-link" href="#workflows">Explore workflows <ArrowDown size={16} /></a>
          </div>
        </div>
        <div className="editorial-hero-image" aria-hidden="true" />
      </section>

      <section className="editorial-workflows" id="workflows" aria-labelledby="workflow-heading">
        <div className="editorial-wrap">
          <div className="editorial-section-heading">
            <div>
              <p className="editorial-label">The workspace</p>
              <h2 id="workflow-heading">From first question to first draft.</h2>
            </div>
            <Link className="editorial-text-link" to="/product">Explore the platform <ArrowUpRight size={17} /></Link>
          </div>
          <div className="editorial-workflow-grid">
            {workflows.map(({ name, icon: Icon, description }, index) => (
              <button
                className="editorial-workflow"
                key={name}
                type="button"
                aria-pressed={selected === index}
                aria-controls="workflow-example"
                onClick={() => setSelected(index)}
              >
                <Icon size={23} strokeWidth={1.5} />
                <span className="editorial-workflow-name">{name}</span>
                <span className="editorial-workflow-description">{description}</span>
              </button>
            ))}
          </div>
          <div className="editorial-example" id="workflow-example">
            <div className="editorial-example-input">
              <p className="editorial-label">Sample matter</p>
              <p className="editorial-example-prompt">{workflow.prompt}</p>
              <p className="editorial-example-source"><FileText size={16} /> {workflow.document}</p>
              <Link className="editorial-text-link" to={workflow.href}>{workflow.linkLabel} <ArrowRight size={16} /></Link>
            </div>
            <div className="editorial-example-output" aria-live="polite">
              <p className="editorial-label">Example output</p>
              <h3>{workflow.title}</h3>
              <p>{workflow.answer}</p>
              <p className="editorial-example-source"><FileCheck2 size={16} /> {workflow.source}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="editorial-wrap editorial-trust" aria-labelledby="assurance-heading">
        <div>
          <p className="editorial-label">Trust and security</p>
          <h2 id="assurance-heading">Your matter files. Your final call.</h2>
        </div>
        <div className="editorial-trust-details">
          <p><ShieldCheck size={21} /> Review source references before using AI-generated work.</p>
          <p><LockKeyhole size={21} /> Customer matter data stays out of shared model training.</p>
          <Link className="editorial-text-link" to="/trust-center">Visit the Trust Center <ArrowUpRight size={17} /></Link>
        </div>
      </section>

      <section className="editorial-invitation">
        <div className="editorial-wrap editorial-section-heading">
          <h2>See LegalBreeze on a sample matter.</h2>
          <div className="editorial-actions">
            <Link className="editorial-button" to={demoBookingHref}>Book a demo <ArrowUpRight size={17} /></Link>
            <Link className="editorial-text-link" to="/guided-evaluation">Guided evaluation <ArrowRight size={17} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
