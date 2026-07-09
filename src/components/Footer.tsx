import { Link } from 'react-router-dom';
import { Scale } from 'lucide-react';

const footerLinks = {
  Solutions: [
    { label: 'Solo Practitioners', href: '/solutions/solo-attorneys' },
    { label: 'Small Firms', href: '/solutions/small-firms' },
    { label: 'Mid-Sized Firms', href: '/solutions/mid-sized' },
    { label: 'Paralegals & Staff', href: '/solutions/paralegals' },
  ],
  Product: [
    { label: 'Features', href: '/features' },
    { label: 'Pricing', href: '/pricing' },
    { label: 'Integrations', href: '/integrations' },
    { label: 'Security', href: '/security' },
    { label: 'Trust Center', href: '/trust-center' },
    { label: 'Ethical AI Standards', href: '/ethical-ai' },
  ],
  Resources: [
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
    { label: 'Try Research Demo', href: '/demo/research' },
    { label: 'Try Contract Demo', href: '/demo/contract' },
    { label: 'Guided Evaluation', href: '/guided-evaluation' },
  ],
  Legal: [
    { label: 'Privacy Policy', href: '/policies/privacy' },
    { label: 'Terms of Service', href: '/policies/terms' },
    { label: 'Cookie Policy', href: '/policies/cookies' },
    { label: 'GDPR', href: '/policies/gdpr' },
    { label: 'Acceptable Use', href: '/policies/acceptable-use' },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-slate-800/50">
      <div className="container-max mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8 lg:gap-12">
          <div className="col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-5">
              <Scale className="w-5 h-5 text-brand-500" strokeWidth={2.2} />
              <span className="text-lg font-bold tracking-tight text-slate-50">
                Legal<span className="text-brand-500">Breeze</span><span className="text-[0.6rem] align-super text-slate-500 ml-0.5">TM</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs mb-4">
              Legal AI for the firms Big Law software overlooks. For solo lawyers, small firms,
              paralegals, and paraprofessionals.
            </p>
            <p className="text-xs text-slate-500">
              30 N Gould St, Ste R, Sheridan, WY 82801
            </p>
            <p className="text-xs text-slate-500 mt-1">
              hello@legalbreeze.com
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-4">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      to={link.href}
                      className="text-sm text-slate-400 hover:text-slate-50 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-slate-800/50">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <p className="text-xs text-slate-500">
              &copy; {new Date().getFullYear()} LegalBreeze, Inc. All rights reserved.
              LegalBreeze is a federally registered trademark.
            </p>
            <div className="flex items-center gap-6">
              <span className="text-xs text-slate-500">No training on customer data. Ever.</span>
              <Link to="/trust-center" className="text-xs text-slate-500 hover:text-slate-300 transition-colors">See Trust Center</Link>
            </div>
          </div>
          <p className="text-xs text-slate-500 leading-relaxed mt-4 max-w-4xl">
            <span className="font-semibold text-slate-400">Important:</span> LegalBreeze AI provides legal technology software
            and legal information workflows. It is not a law firm, does not provide legal advice, and does not replace attorney
            judgment. AI outputs should be reviewed and verified by a qualified legal professional before use with clients,
            courts, opposing counsel, or third parties. Your data is never used to train AI models.
          </p>
        </div>
      </div>
    </footer>
  );
}
