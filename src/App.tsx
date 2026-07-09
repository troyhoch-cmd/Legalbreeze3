import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';
import GlobalStrictCtaGuard from './components/GlobalStrictCtaGuard';
import ProtectedRoute from './components/auth/ProtectedRoute';
import DashboardLayout from './components/dashboard/DashboardLayout';

import HomePage from './pages/HomePage';
import SolutionsPage from './pages/SolutionsPage';
import SoloAttorneysPage from './pages/solutions/SoloAttorneysPage';
import SmallFirmsPage from './pages/solutions/SmallFirmsPage';
import MidSizedPage from './pages/solutions/MidSizedPage';
import ParalegalsPage from './pages/solutions/ParalegalsPage';
import ContractReviewPage from './pages/solutions/ContractReviewPage';
import GuidedEvaluationPage from './pages/GuidedEvaluationPage';
import FeaturesPage from './pages/FeaturesPage';
import ProductPage from './pages/ProductPage';
import PricingPage from './pages/PricingPage';
import SecurityPage from './pages/SecurityPage';
import TrustCenterPage from './pages/TrustCenterPage';
import EthicalAIPage from './pages/EthicalAIPage';
import IntegrationsPage from './pages/IntegrationsPage';
import AboutPage from './pages/AboutPage';
import ContactPage from './pages/ContactPage';
import OnboardingPage from './pages/OnboardingPage';
import ResearchDemoPage from './pages/demo/ResearchDemoPage';
import ContractDemoPage from './pages/demo/ContractDemoPage';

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

import PrivacyPolicy from './pages/policies/PrivacyPolicy';
import TermsOfService from './pages/policies/TermsOfService';
import CookiePolicy from './pages/policies/CookiePolicy';
import GDPRPolicy from './pages/policies/GDPRPolicy';
import AcceptableUse from './pages/policies/AcceptableUse';

const DASHBOARD_PATHS = ['/dashboard', '/admin'];
const AUTH_PATHS = ['/login', '/signup', '/forgot-password'];

function App() {
  const location = useLocation();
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
    <div className="min-h-screen flex flex-col">
      <ScrollToTop />
      <GlobalStrictCtaGuard />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/solutions" element={<SolutionsPage />} />
          <Route path="/solutions/solo-attorneys" element={<SoloAttorneysPage />} />
          <Route path="/solutions/small-firms" element={<SmallFirmsPage />} />
          <Route path="/solutions/mid-sized" element={<MidSizedPage />} />
          <Route path="/solutions/paralegals" element={<ParalegalsPage />} />
          <Route path="/solutions/contract-review" element={<ContractReviewPage />} />
          <Route path="/guided-evaluation" element={<GuidedEvaluationPage />} />
          <Route path="/product" element={<ProductPage />} />
          <Route path="/features" element={<FeaturesPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/security" element={<SecurityPage />} />
          <Route path="/trust-center" element={<TrustCenterPage />} />
          <Route path="/ethical-ai" element={<EthicalAIPage />} />
          <Route path="/integrations" element={<IntegrationsPage />} />
          <Route path="/demo/research" element={<ResearchDemoPage />} />
          <Route path="/demo/contract" element={<ContractDemoPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/policies/privacy" element={<PrivacyPolicy />} />
          <Route path="/policies/terms" element={<TermsOfService />} />
          <Route path="/policies/cookies" element={<CookiePolicy />} />
          <Route path="/policies/gdpr" element={<GDPRPolicy />} />
          <Route path="/policies/acceptable-use" element={<AcceptableUse />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
