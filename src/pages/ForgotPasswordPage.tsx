import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Scale, ArrowLeft, ArrowRight, Loader2, Mail } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const ERROR_MESSAGES: Record<string, string> = {
  'Too many requests': 'Too many attempts. Please wait a few minutes before trying again.',
  'User not found': 'If an account exists with this email, you will receive a reset link.',
  'Email rate limit exceeded': 'Please wait a few minutes before requesting another reset link.',
};

function friendlyError(raw: string): string {
  return ERROR_MESSAGES[raw] || raw;
}

export default function ForgotPasswordPage() {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    const { error: err } = await resetPassword(email);
    if (err) {
      setError(friendlyError(err.message));
      setSubmitting(false);
    } else {
      setSubmitted(true);
      setSubmitting(false);
    }
  }

  const inputClasses =
    'w-full px-4 py-3 rounded-xl border border-slate-700 bg-slate-900/50 text-sm text-slate-50 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-brand-500/50 focus:border-brand-500/50 transition-all';

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 p-6">
      <div className="w-full max-w-md">
        <div className="flex items-center gap-2 mb-10">
          <Scale className="w-5 h-5 text-brand-500" strokeWidth={2.2} />
          <span className="text-lg font-bold text-slate-50">
            Legalbree<span className="text-brand-500">ze</span><span className="text-[0.6rem] align-super text-slate-500 ml-0.5">TM</span>
          </span>
        </div>

        {submitted ? (
          <div className="text-center">
            <div className="w-14 h-14 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-6">
              <Mail className="w-7 h-7 text-brand-500" />
            </div>
            <h1 className="text-2xl font-bold text-white mb-3">Check your email</h1>
            <p className="text-sm text-slate-400 mb-8">
              We sent a password reset link to <span className="font-medium text-slate-200">{email}</span>.
            </p>
            <Link to="/login" className="btn-outline text-sm px-6 py-2.5 gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to sign in
            </Link>
            <p className="mt-8 text-xs text-slate-500">
              Having trouble?{' '}
              <a
                href="mailto:support@legalbreeze.ai?subject=Password%20reset%20help"
                className="text-slate-400 hover:text-slate-300 underline underline-offset-2"
              >
                Contact support
              </a>
            </p>
          </div>
        ) : (
          <>
            <h1 className="text-2xl font-bold text-white mb-1">Reset your password</h1>
            <p className="text-sm text-slate-400 mb-8">
              Enter your email and we'll send you a reset link.
            </p>

            {error && (
              <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl text-sm text-red-400" role="alert">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-slate-300 mb-2">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className={inputClasses}
                  placeholder="you@lawfirm.com"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-primary w-full py-3.5 text-sm gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <>Send Reset Link <ArrowRight className="w-4 h-4" /></>}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-400">
              <Link to="/login" className="font-medium text-brand-500 hover:text-brand-400 inline-flex items-center gap-1">
                <ArrowLeft className="w-3.5 h-3.5" />
                Back to sign in
              </Link>
            </p>
          </>
        )}
      </div>
    </div>
  );
}
