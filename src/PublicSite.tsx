import type { ReactNode } from 'react';
import { Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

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
import OnboardingPage from './pages/OnboardingPage';
import ContactPage from './pages/ContactPage';
import ContractDemoPage from './pages/demo/ContractDemoPage';

import PrivacyPolicy from './pages/policies/PrivacyPolicy';
import TermsOfService from './pages/policies/TermsOfService';
import CookiePolicy from './pages/policies/CookiePolicy';
import GDPRPolicy from './pages/policies/GDPRPolicy';
import AcceptableUse from './pages/policies/AcceptableUse';

export default function PublicSite({
  signedIn = false,
  contractDemo = <ContractDemoPage />,
  children,
}: { signedIn?: boolean; contractDemo?: ReactNode; children: ReactNode }) {
  return (
    <div className="public-site min-h-screen flex flex-col">
      <ScrollToTop />
      <Navbar signedIn={signedIn} />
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
          <Route path="/demo/contract" element={contractDemo} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/onboarding" element={<OnboardingPage />} />
          <Route path="/policies/privacy" element={<PrivacyPolicy />} />
          <Route path="/policies/terms" element={<TermsOfService />} />
          <Route path="/policies/cookies" element={<CookiePolicy />} />
          <Route path="/policies/gdpr" element={<GDPRPolicy />} />
          <Route path="/policies/acceptable-use" element={<AcceptableUse />} />
          {children}
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
