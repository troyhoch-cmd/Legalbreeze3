import { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Scale, LayoutDashboard, ChevronDown, Shield, FileText, Server, Clock, Globe, AlertTriangle } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import Button from './shared/Button';

const solutionLinks = [
  { label: 'Solo Practitioners', href: '/solutions/solo-attorneys', desc: 'Practice like a firm of fifty' },
  { label: 'Small Firms (2-15)', href: '/solutions/small-firms', desc: 'Scale expertise across every matter' },
  { label: 'Mid-Sized Firms (15-50)', href: '/solutions/mid-sized', desc: 'Firm-wide AI with governance' },
  { label: 'Paralegals & Staff', href: '/solutions/paralegals', desc: 'Streamline intake, docs, and deadlines' },
];

const trustLinks = [
  { label: 'Security Overview', href: '/security', desc: 'Encryption, access controls, compliance', icon: Shield },
  { label: 'Data Processing Agreement', href: '/security#docs', desc: 'GDPR-compliant DPA terms', icon: FileText },
  { label: 'Subprocessors', href: '/trust-center#subprocessors', desc: 'AWS, OpenAI (no training)', icon: Server },
  { label: 'Data Retention & Deletion', href: '/trust-center#retention', desc: 'Configurable policies', icon: Clock },
  { label: 'Data Residency', href: '/trust-center#residency', desc: 'US default, EU available', icon: Globe },
  { label: 'Incident Response', href: '/trust-center#incident', desc: '24-hour notification SLA', icon: AlertTriangle },
];

const navLinks = [
  { label: 'Product', href: '/product' },
  { label: 'Integrations', href: '/integrations' },
  { label: 'Pricing', href: '/pricing' },
];

export default function Navbar() {
  const { user, loading } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [solDropdown, setSolDropdown] = useState(false);
  const [trustDropdown, setTrustDropdown] = useState(false);
  const solDropRef = useRef<HTMLDivElement>(null);
  const trustDropRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 16);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setSolDropdown(false);
    setTrustDropdown(false);
  }, [location]);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (solDropRef.current && !solDropRef.current.contains(e.target as Node)) {
        setSolDropdown(false);
      }
      if (trustDropRef.current && !trustDropRef.current.contains(e.target as Node)) {
        setTrustDropdown(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const isActive = (path: string) => location.pathname === path;
  const isSolutionActive = location.pathname.startsWith('/solutions');
  const isTrustActive = location.pathname === '/security' || location.pathname === '/trust-center';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-slate-950/90 backdrop-blur-xl border-b border-slate-800/50'
          : 'bg-transparent'
      }`}
    >
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <nav className="container-max mx-auto flex items-center justify-between h-16 md:h-20 px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2" aria-label="LegalBreeze Home">
          <Scale className="w-5 h-5 text-brand-500" strokeWidth={2.2} />
          <span className="text-lg font-bold tracking-tight text-slate-50">
            Legal<span className="text-brand-500">Breeze</span><span className="text-[0.6rem] align-super text-slate-500 ml-0.5">TM</span>
          </span>
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          <div ref={solDropRef} className="relative">
            <button
              onClick={() => { setSolDropdown(!solDropdown); setTrustDropdown(false); }}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                isSolutionActive ? 'text-slate-50' : 'text-slate-300 hover:text-slate-50'
              }`}
              aria-expanded={solDropdown}
              aria-haspopup="true"
            >
              Solutions
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${solDropdown ? 'rotate-180' : ''}`} />
            </button>

            {solDropdown && (
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-3 w-80 bg-slate-900 rounded-xl border border-slate-800 shadow-2xl py-2 animate-fade-in" role="menu">
                {solutionLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="block px-4 py-3 hover:bg-slate-800/50 transition-colors"
                    role="menuitem"
                  >
                    <span className="text-sm font-medium text-slate-50">{link.label}</span>
                    <span className="block text-xs text-slate-400 mt-0.5">{link.desc}</span>
                  </Link>
                ))}
                <div className="mx-4 my-2 border-t border-slate-800" />
                <Link
                  to="/guided-evaluation"
                  className="block px-4 py-3 hover:bg-slate-800/50 transition-colors"
                  role="menuitem"
                >
                  <span className="text-sm font-medium text-brand-400">14-Day Guided Evaluation</span>
                  <span className="block text-xs text-slate-400 mt-0.5">Prove ROI on your documents</span>
                </Link>
              </div>
            )}
          </div>

          {navLinks.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              className={`text-sm font-medium transition-colors duration-200 ${
                isActive(link.href) ? 'text-slate-50' : 'text-slate-300 hover:text-slate-50'
              }`}
            >
              {link.label}
            </Link>
          ))}

          <div ref={trustDropRef} className="relative">
            <button
              onClick={() => { setTrustDropdown(!trustDropdown); setSolDropdown(false); }}
              className={`flex items-center gap-1 text-sm font-medium transition-colors duration-200 ${
                isTrustActive ? 'text-slate-50' : 'text-slate-300 hover:text-slate-50'
              }`}
              aria-expanded={trustDropdown}
              aria-haspopup="true"
            >
              Trust & Security
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${trustDropdown ? 'rotate-180' : ''}`} />
            </button>

            {trustDropdown && (
              <div className="absolute top-full right-0 mt-3 w-80 bg-slate-900 rounded-xl border border-slate-800 shadow-2xl py-2 animate-fade-in" role="menu">
                {trustLinks.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="flex items-start gap-3 px-4 py-3 hover:bg-slate-800/50 transition-colors"
                    role="menuitem"
                  >
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center shrink-0 mt-0.5">
                      <link.icon className="w-4 h-4 text-brand-500" strokeWidth={1.5} />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-slate-50">{link.label}</span>
                      <span className="block text-xs text-slate-400 mt-0.5">{link.desc}</span>
                    </div>
                  </Link>
                ))}
                <div className="mx-4 my-2 border-t border-slate-800" />
                <Link
                  to="/trust-center"
                  className="block px-4 py-3 hover:bg-slate-800/50 transition-colors"
                  role="menuitem"
                >
                  <span className="text-sm font-medium text-brand-400">Visit Full Trust Center</span>
                  <span className="block text-xs text-slate-400 mt-0.5">All governance & compliance docs</span>
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-3">
          {!loading && user ? (
            <Link to="/dashboard" className="btn-outline text-xs px-5 py-2 gap-1.5">
              <LayoutDashboard className="w-3.5 h-3.5" />
              Go to App
            </Link>
          ) : (
            <>
              <Link
                to="/login"
                className="text-sm font-medium text-slate-300 hover:text-slate-50 transition-colors duration-200"
              >
                Sign In
              </Link>
              <Button as="link" to="/contact" size="sm">
                Book a 15-min Demo
              </Button>
            </>
          )}
        </div>

        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden p-2 text-slate-50 hover:bg-slate-800 rounded-lg transition-colors"
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {mobileOpen && (
        <div className="lg:hidden bg-slate-950 border-t border-slate-800 animate-fade-in max-h-[calc(100vh-4rem)] overflow-y-auto">
          <div className="px-4 py-6 space-y-1">
            <p className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Solutions</p>
            {solutionLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-4 py-3 text-sm font-medium text-slate-200 hover:text-slate-50 hover:bg-slate-900 rounded-lg transition-colors"
              >
                {link.label}
                <span className="block text-xs text-slate-500 mt-0.5">{link.desc}</span>
              </Link>
            ))}
            <Link
              to="/guided-evaluation"
              className="block px-4 py-3 text-sm font-medium text-brand-400 hover:text-brand-300 hover:bg-slate-900 rounded-lg transition-colors"
            >
              14-Day Guided Evaluation
              <span className="block text-xs text-slate-500 mt-0.5">Prove ROI on your documents</span>
            </Link>
            <div className="pt-2" />
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-4 py-3 text-sm font-medium text-slate-200 hover:text-slate-50 hover:bg-slate-900 rounded-lg transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-2" />
            <p className="px-4 py-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">Trust & Security</p>
            {trustLinks.slice(0, 3).map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="block px-4 py-3 text-sm font-medium text-slate-200 hover:text-slate-50 hover:bg-slate-900 rounded-lg transition-colors"
              >
                {link.label}
                <span className="block text-xs text-slate-500 mt-0.5">{link.desc}</span>
              </Link>
            ))}
            <Link
              to="/trust-center"
              className="block px-4 py-3 text-sm font-medium text-brand-400 hover:text-brand-300 hover:bg-slate-900 rounded-lg transition-colors"
            >
              Full Trust Center
              <span className="block text-xs text-slate-500 mt-0.5">All governance & compliance docs</span>
            </Link>
            <div className="pt-4 flex flex-col gap-3">
              {!loading && user ? (
                <Link to="/dashboard" className="btn-outline w-full text-center text-sm gap-1.5">
                  <LayoutDashboard className="w-4 h-4" />
                  Go to App
                </Link>
              ) : (
                <>
                  <Button as="link" to="/login" variant="outline" className="w-full text-center">
                    Sign In
                  </Button>
                  <Button as="link" to="/contact" className="w-full text-center">
                    Book a 15-min Demo
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
