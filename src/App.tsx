import { Routes, Route, useLocation } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import GlobalStrictCtaGuard from './components/GlobalStrictCtaGuard';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';

import PublicSite from './PublicSite';
import { useAuth } from './contexts/AuthContext';
import ResearchDemoPage from './pages/demo/ResearchDemoPage';

import LoginPage from './pages/LoginPage';
import SignUpPage from './pages/SignUpPage';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

import DashboardOverview from './pages/dashboard/DashboardOverview';
import DocumentsPage from './pages/dashboard/DocumentsPage';
import ResearchPage from './pages/dashboard/ResearchPage';
import AnalyticsPage from './pages/dashboard/AnalyticsPage';
import DraftingPage from './pages/dashboard/DraftingPage';
import IntegrationsSettingsPage from './pages/dashboard/IntegrationsSettingsPage';
import SettingsPage from './pages/dashboard/SettingsPage';

import AdminOverview from './pages/admin/AdminOverview';
import UserManagement from './pages/admin/UserManagement';
import FirmManagement from './pages/admin/FirmManagement';
import AuditLogs from './pages/admin/AuditLogs';

const DASHBOARD_PATHS = ['/dashboard', '/admin'];
const AUTH_PATHS = ['/login', '/signup', '/forgot-password'];

function App() {
  const location = useLocation();
  const { user, loading } = useAuth();
  const isDashboard = DASHBOARD_PATHS.some((p) => location.pathname.startsWith(p));
  const isAuth = AUTH_PATHS.some((p) => location.pathname.startsWith(p));

  if (isAuth) {
    return (
      <>
        <ScrollToTop />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
        </Routes>
      </>
    );
  }

  if (isDashboard) {
    return (
      <>
        <ScrollToTop />
        <ProtectedRoute>
          <DashboardLayout>
            <Routes>
              <Route path="/dashboard" element={<DashboardOverview />} />
              <Route path="/dashboard/documents" element={<DocumentsPage />} />
              <Route path="/dashboard/research" element={<ResearchPage />} />
              <Route path="/dashboard/analytics" element={<AnalyticsPage />} />
              <Route path="/dashboard/drafting" element={<DraftingPage />} />
              <Route path="/dashboard/integrations" element={<IntegrationsSettingsPage />} />
              <Route path="/dashboard/settings" element={<SettingsPage />} />
              <Route path="/admin" element={<ProtectedRoute requireAdmin><AdminOverview /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute requireAdmin><UserManagement /></ProtectedRoute>} />
              <Route path="/admin/firms" element={<ProtectedRoute requireAdmin><FirmManagement /></ProtectedRoute>} />
              <Route path="/admin/audit-logs" element={<ProtectedRoute requireAdmin><AuditLogs /></ProtectedRoute>} />
            </Routes>
          </DashboardLayout>
        </ProtectedRoute>
      </>
    );
  }

  return (
    <>
      <GlobalStrictCtaGuard />
      <PublicSite signedIn={!loading && Boolean(user)}>
        <Route path="/demo/research" element={<ResearchDemoPage />} />
      </PublicSite>
    </>
  );
}

export default App;
