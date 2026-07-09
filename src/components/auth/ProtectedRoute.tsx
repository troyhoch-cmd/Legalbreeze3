import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { Loader2 } from 'lucide-react';

interface Props {
  children: React.ReactNode;
  requireAdmin?: boolean;
}

export default function ProtectedRoute({ children, requireAdmin = false }: Props) {
  const { user, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-950">
        <div className="text-center">
          <Loader2 className="w-8 h-8 text-brand-500 animate-spin mx-auto mb-3" />
          <p className="text-sm text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    const wasOnProtectedRoute = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin');
    const redirectTo = wasOnProtectedRoute ? '/login?reason=session_expired' : '/login';
    return <Navigate to={redirectTo} replace />;
  }

  if (requireAdmin) {
    if (!profile?.is_platform_admin) {
      return <Navigate to="/dashboard" replace />;
    }
    if (profile === null) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-slate-950">
          <div className="text-center">
            <Loader2 className="w-8 h-8 text-brand-500 animate-spin mx-auto mb-3" />
            <p className="text-sm text-slate-400">Verifying access...</p>
          </div>
        </div>
      );
    }
  }

  return <>{children}</>;
}
