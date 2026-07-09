import HeroSection from '../components/home/HeroSection';
import HowItWorksQuick from '../components/home/HowItWorksQuick';
import ProductModules from '../components/home/ProductModules';
import RAGProof from '../components/home/RAGProof';
import SampleOutputs from '../components/home/SampleOutputs';
import LegalBreezeShowcase from '../components/home/LegalBreezeShowcase';
import TrustGrid from '../components/home/TrustGrid';
import PricingPreview from '../components/home/PricingPreview';
import ProofStrip from '../components/home/ProofStrip';
import CTABar from '../components/home/CTABar';

export default function HomePage() {
  return (
    <main id="main-content">
      <HeroSection />
      <HowItWorksQuick />
      <ProductModules />
      <RAGProof />
      <SampleOutputs />
      <LegalBreezeShowcase />
      <TrustGrid />
      <PricingPreview />
      <ProofStrip />
      <CTABar />
    </main>
  );
}
