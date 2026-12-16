import { demoBookingHref } from '../lib/demo-booking';
import { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, ChevronDown, Menu, Scale, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';

const navigation = [
  { label: 'Product', href: '/product' },
  {
    label: 'Solutions',
    href: '/solutions',
    links: [
      { label: 'All solutions', href: '/solutions' },
      { label: 'Solo practitioners', href: '/solutions/solo-attorneys' },
      { label: 'Small firms', href: '/solutions/small-firms' },
      { label: 'Mid-sized firms', href: '/solutions/mid-sized' },
      { label: 'Paralegals and staff', href: '/solutions/paralegals' },
      { label: 'Guided evaluation', href: '/guided-evaluation' },
    ],
  },
  { label: 'Integrations', href: '/integrations' },
  { label: 'Pricing', href: '/pricing' },
  {
    label: 'Trust',
    href: '/trust-center',
    links: [
      { label: 'Trust Center', href: '/trust-center' },
      { label: 'Security overview', href: '/security' },
      { label: 'Data processing agreement', href: '/security#docs' },
      { label: 'Subprocessors', href: '/trust-center#subprocessors' },
      { label: 'Data retention and deletion', href: '/trust-center#retention' },
      { label: 'Data residency', href: '/trust-center#residency' },
      { label: 'Incident response', href: '/trust-center#incident' },
    ],
  },
];

export default function Navbar({ signedIn }: { signedIn: boolean }) {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    setMobileOpen(false);
    setExpanded(null);
  }, [location]);

  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (header.current?.contains(event.target as Node)) return;
      setExpanded(null);
      setMobileOpen(false);
    }

    document.addEventListener('pointerdown', closeOutside);
    return () => document.removeEventListener('pointerdown', closeOutside);
  }, []);

  return (
    <header
      className="site-header"
      ref={header}
      onKeyDown={(event) => {
        if (event.key !== 'Escape') return;
        if (expanded) {
          header.current?.querySelector<HTMLButtonElement>(`[aria-controls="nav${expanded}"]`)?.focus();
          setExpanded(null);
        } else if (mobileOpen) {
          header.current?.querySelector<HTMLButtonElement>('.site-menu-toggle')?.focus();
          setMobileOpen(false);
        }
      }}
    >
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <nav className="editorial-wrap site-nav" aria-label="Main navigation">
        <Link to="/" className="site-wordmark" aria-label="LegalBreeze home">
          <span className="site-mark"><Scale size={17} strokeWidth={1.65} /></span>
          LegalBreeze
        </Link>
        <button
          className="site-menu-toggle"
          type="button"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          aria-controls="site-nav-links"
          onClick={() => {
            setMobileOpen(!mobileOpen);
            setExpanded(null);
          }}
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <div className={mobileOpen ? 'site-nav-panel is-open' : 'site-nav-panel'} id="site-nav-links">
          <ul className="site-nav-links">
            {navigation.map(({ label, href, links }) => (
              <li key={href}>
                {links ? (
                  <>
                    <button
                      type="button"
                      aria-expanded={expanded === href}
                      aria-controls={`nav${href}`}
                      onClick={() => setExpanded(expanded === href ? null : href)}
                    >
                      {label} <ChevronDown size={14} />
                    </button>
                    <ul className="site-dropdown" id={`nav${href}`} hidden={expanded !== href}>
                      {links.map((link) => <li key={link.href}><Link to={link.href}>{link.label}</Link></li>)}
                    </ul>
                  </>
                ) : <NavLink to={href}>{label}</NavLink>}
              </li>
            ))}
          </ul>
          <div className="site-nav-actions">
            {signedIn ? (
              <Link className="editorial-button" to="/dashboard">Go to app <ArrowUpRight size={16} /></Link>
            ) : (
              <>
                <Link to="/login">Sign in</Link>
                <Link className="editorial-button" to={demoBookingHref}>Book a demo <ArrowUpRight size={16} /></Link>
              </>
            )}
          </div>
        </div>
      </nav>
    </header>
  );
}
