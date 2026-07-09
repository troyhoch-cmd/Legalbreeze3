import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Scale, Eye, EyeOff, ArrowRight, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function SignUpPage() {
  const { signUp } = useAuth();
  const navigate = useNavigate();
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('attorney');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');

    if (password.length < 8) {
      setError('Password must be at least 8 characters.');
      return;
    }

    setSubmitting(true);
    const { error: err } = await signUp(email, password, { full_name: fullName, role });
    if (err) {
      setError(err.message);
      setSubmitting(false);
    } else {
      navigate('/dashboard');
    }
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  return (
    <div className="min-h-screen flex bg-slate-950">
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center p-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(59,130,246,0.04),transparent_60%)]" />
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-2 mb-10">
            <Scale className="w-7 h-7 text-brand-500" strokeWidth={2} />
            <span className="text-2xl font-bold text-slate-50 tracking-tight">
              Legalbree<span className="text-brand-500">ze</span><span className="text-[0.65rem] align-super text-slate-500 ml-0.5">TM</span>
            </span>
          </div>
          <h2 className="text-4xl font-extrabold text-white mb-6 leading-tight">
            Join the Early Access Program
          </h2>
          <p className="text-slate-300 text-lg leading-relaxed mb-10">
            Be among the first to experience the next generation of AI-powered legal technology.
          </p>
          <div className="p-6 rounded-2xl border border-slate-800 bg-slate-900/30">
            <p className="text-sm font-medium text-brand-500 mb-4">Early access includes</p>
            <div className="space-y-3">
              {[
                'Full platform access during early access period',
                'Contract analysis, research & drafting tools',
                'Direct input on product development',
                'Priority onboarding from our team',
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-500 shrink-0" />
                  <span className="text-sm text-slate-300">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <Scale className="w-5 h-5 text-brand-500" strokeWidth={2.2} />
            <span className="text-lg font-bold text-slate-50">
              Legalbree<span className="text-brand-500">ze</span><span className="text-[0.6rem] align-super text-slate-500 ml-0.5">TM</span>
            </span>
          </div>

          <h1 className="text-2xl font-bold text-white mb-1">Create your account</h1>
          <p className="text-sm text-slate-400 mb-8">Join the LegalBreeze early access program.</p>

          {error && (
            <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="fullName" className="block text-sm font-medium text-slate-300 mb-2">
                Full name
              </label>
              <input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className={inputClasses}
                placeholder="Jane Smith"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                Work email
              </label>
              <input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className={inputClasses}
                placeholder="jane@lawfirm.com"
              />
            </div>

            <div>
              <label htmlFor="role" className="block text-sm font-medium text-slate-300 mb-2">
                Your role
              </label>
              <select
                id="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={inputClasses}
              >
                <option value="attorney">Attorney</option>
                <option value="paralegal">Paralegal</option>
                <option value="admin">Firm Admin</option>
                <option value="support">Support Staff</option>
              </select>
            </div>

            <div>
              <label htmlFor="password" className="block text-sm font-medium text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength={8}
                  className={`${inputClasses} pr-11`}
                  placeholder="Minimum 8 characters"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300"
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
              {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Create Account <ArrowRight className="w-4 h-4" /></>}
            </button>

            <p className="text-xs text-slate-500 text-center">
              By creating an account, you agree to our{' '}
              <Link to="/policies/terms" className="text-brand-500 hover:underline">Terms of Service</Link>
              {' '}and{' '}
              <Link to="/policies/privacy" className="text-brand-500 hover:underline">Privacy Policy</Link>.
            </p>
          </form>

          <p className="mt-8 text-center text-sm text-slate-400">
            Already have an account?{' '}
            <Link to="/login" className="font-medium text-brand-500 hover:text-brand-400">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
