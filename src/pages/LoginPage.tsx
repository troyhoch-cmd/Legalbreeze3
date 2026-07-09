import { useState, useEffect } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { Scale, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const ERROR_MESSAGES: Record<string, string> = {
  'Invalid login credentials': 'Email or password is incorrect. Please try again.',
  'Email not confirmed': 'Please verify your email before signing in.',
  'Too many requests': 'Too many attempts. Please wait a moment and try again.',
  'User not found': 'No account found with this email.',
  'User banned': 'This account has been disabled. Please contact support.',
  'session_expired': 'Your session has expired. Please sign in again.',
  'Invalid email or password': 'Email or password is incorrect. Please try again.',
};

const INFO_MESSAGES: Record<string, string> = {
  session_expired: 'Your session has expired. Please sign in again.',
  signed_out: 'You have been signed out.',
};

function friendlyError(raw: string): string {
  return ERROR_MESSAGES[raw] || raw;
}

export default function LoginPage() {
  const { signIn } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [info, setInfo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    const reason = searchParams.get('reason');
    if (reason && INFO_MESSAGES[reason]) {
      setInfo(INFO_MESSAGES[reason]);
    }
  }, [searchParams]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const { error: err } = await signIn(email, password);
    if (err) {
      setError(friendlyError(err.message));
      setSubmitting(false);
    } else {
      navigate('/dashboard');
    }
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  return (
    <div className="min-h-screen flex bg-slate-950">
      <div className="hidden lg:flex lg:w-2/5 relative items-end justify-start p-12 pb-16">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_80%,rgba(59,130,246,0.03),transparent_50%)]" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-3">
            <Scale className="w-5 h-5 text-brand-500/70" strokeWidth={2} />
            <span className="text-lg font-semibold text-slate-400 tracking-tight">
              Legalbree<span className="text-brand-500/70">ze</span>
            </span>
          </div>
          <p className="text-sm text-slate-500 max-w-xs">
            AI-powered legal intelligence for modern law firms.
          </p>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <Scale className="w-5 h-5 text-brand-500" strokeWidth={2.2} />
            <span className="text-lg font-bold text-slate-50">
              Legalbree<span className="text-brand-500">ze</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1">Welcome back</h1>
          <p className="text-sm text-slate-400 mb-8">Sign in to continue</p>

          {info && (
            <div className="mb-6 px-4 py-3 bg-brand-500/10 border border-brand-500/20 rounded-xl text-sm text-brand-400" role="status">
              {info}
            </div>
          )}

          {error && (
            <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400" role="alert">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                autoComplete="email"
                autoFocus
                className={inputClasses}
                placeholder="you@lawfirm.com"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label htmlFor="password" className="block text-sm font-medium text-slate-300">
                  Password
                </label>
                <Link to="/forgot-password" className="text-xs font-medium text-brand-500 hover:text-brand-400">
                  Forgot password?
                </Link>
              </div>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                  className={`${inputClasses} pr-11`}
                  placeholder="Enter your password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="btn-primary w-full py-3.5 text-sm gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {submitting ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <div className="mt-10 pt-6 border-t border-slate-800/50">
            <p className="text-center text-xs text-slate-500">
              Need help?{' '}
              <a
                href="mailto:support@legalbreeze.ai?subject=Sign-in%20help"
                className="text-slate-400 hover:text-slate-300 underline underline-offset-2"
              >
                Contact support
              </a>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
