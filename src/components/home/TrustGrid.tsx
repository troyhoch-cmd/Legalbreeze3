import { ShieldCheck, Lock, Layers, Clock, ScrollText, UserCheck, Server, KeyRound } from 'lucide-react';
import { Link } from 'react-router-dom';

const items = [
  {
    icon: ShieldCheck,
    title: 'Client documents are not used to train shared models',
    detail: 'OpenAI business-tier APIs with zero-retention agreement. Your files, prompts, and outputs never enter a foundation-model training pipeline.',
  },
  {
    icon: Layers,
    title: 'Matter-level separation',
    detail: 'Files, prompts, and outputs are scoped to a matter workspace. No cross-client leakage, no shared context between matters.',
  },
  {
    icon: Lock,
    title: 'Encryption in transit and at rest',
    detail: 'TLS 1.2+ in transit; AES-256 at rest. Encrypted database, encrypted storage, encrypted backups.',
  },
  {
    icon: Clock,
    title: 'Configurable retention and deletion',
    detail: 'Firm admins control retention windows per matter type. Deletion is verified, logged, and irreversible.',
  },
  {
    icon: ScrollText,
    title: 'Audit logs for firm administrators',
    detail: 'Every view, edit, share, and export is logged with user, timestamp, and IP. Exportable for firm compliance and bar audits.',
  },
  {
    icon: UserCheck,
    title: 'Human-in-the-loop required',
    detail: 'Outputs are labeled as draft work product. Client-facing delivery requires attorney review; you decide what leaves the workspace.',
  },
  {
    icon: KeyRound,
    title: 'Role-based access & SSO-ready',
    detail: 'Partners, associates, paralegals, and staff each see the tools and matters they need. SAML SSO available on Firm Plus.',
  },
  {
    icon: Server,
    title: 'Sources are licensed or public',
    detail: 'Statutes, case law, and public court records only. No scraping. Firm-uploaded templates and playbooks remain firm-owned.',
  },
];

export default function TrustGrid() {
  return (
    <section className="section-padding bg-slate-900/40 border-t border-slate-800/50" aria-labelledby="trust-heading">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <p className="text-sm font-semibold text-brand-500 tracking-widest uppercase mb-4">Built for Confidential Legal Work</p>
          <h2 id="trust-heading" className="text-heading font-bold text-white mb-4">
            Privilege-safe by design.
          </h2>
          <p className="text-lg text-slate-400 leading-relaxed">
            Enterprise legal AI security shouldn't require an enterprise contract. These controls are on for every firm from day one.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-3">
          {items.map((it) => {
            const Icon = it.icon;
            return (
              <article
                key={it.title}
                className="rounded-xl border border-slate-800 bg-slate-950/60 p-5 hover:border-brand-500/30 transition-colors"
              >
                <div className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-accent-500/10 border border-accent-500/20 mb-4">
                  <Icon className="w-4 h-4 text-accent-400" strokeWidth={2} aria-hidden="true" />
                </div>
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">{it.title}</h3>
                <p className="text-xs text-slate-400 leading-relaxed">{it.detail}</p>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            to="/security"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-slate-900 border border-slate-700 text-sm font-semibold text-white hover:border-brand-500/40 hover:bg-slate-900/80 transition-colors focus:outline-none focus:ring-2 focus:ring-brand-400"
          >
            View data protection details
          </Link>
          <Link
            to="/trust-center"
            className="inline-flex items-center gap-2 text-sm font-semibold text-brand-400 hover:text-brand-300 focus:outline-none focus:ring-2 focus:ring-brand-400 rounded"
          >
            Trust Center &amp; security docs
          </Link>
        </div>
      </div>
    </section>
  );
}
