import { Link, useLocation } from 'react-router-dom';

const policies = [
  { label: 'Privacy Policy', href: '/policies/privacy' },
  { label: 'Terms of Service', href: '/policies/terms' },
  { label: 'Cookie Policy', href: '/policies/cookies' },
  { label: 'GDPR', href: '/policies/gdpr' },
  { label: 'Acceptable Use', href: '/policies/acceptable-use' },
];

interface Props {
  title: string;
  lastUpdated: string;
  children: React.ReactNode;
}

export default function PolicyLayout({ title, lastUpdated, children }: Props) {
  const location = useLocation();

  return (
    <>
      <section className="bg-slate-950 pt-28 pb-12 md:pt-36 md:pb-16 border-b border-slate-800/50">
        <div className="container-max mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-sm font-medium text-brand-500 tracking-widest uppercase mb-3">Legal</p>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white mb-2">{title}</h1>
          <p className="text-sm text-slate-400">Last updated: {lastUpdated}</p>
        </div>
      </section>

      <section className="section-padding bg-slate-950">
        <div className="container-max mx-auto">
          <div className="grid lg:grid-cols-4 gap-10">
            <aside className="lg:col-span-1">
              <nav className="sticky top-24 space-y-1">
                <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3 px-3">
                  Legal Documents
                </p>
                {policies.map((p) => (
                  <Link
                    key={p.href}
                    to={p.href}
                    className={`block px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      location.pathname === p.href
                        ? 'bg-slate-800 text-brand-500'
                        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-50'
                    }`}
                  >
                    {p.label}
                  </Link>
                ))}
              </nav>
            </aside>

            <div className="lg:col-span-3">
              <div className="prose prose-invert max-w-none text-slate-300 leading-relaxed
                [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-50 [&_h2]:mt-10 [&_h2]:mb-4
                [&_h3]:text-lg [&_h3]:font-semibold [&_h3]:text-slate-200 [&_h3]:mt-8 [&_h3]:mb-3
                [&_p]:text-sm [&_p]:leading-relaxed [&_p]:mb-4
                [&_ul]:text-sm [&_ul]:space-y-2 [&_ul]:mb-4 [&_ul]:pl-5
                [&_li]:text-slate-300
                [&_strong]:text-slate-50 [&_strong]:font-semibold
                [&_a]:text-brand-500 [&_a]:hover:text-brand-400 [&_a]:underline
              ">
                {children}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
