import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroShowcase from '@/components/sections/HeroShowcase';
import CapabilitiesGrid from '@/components/sections/CapabilitiesGrid';
import PortfolioShowcase from '@/components/sections/PortfolioShowcase';
import ProcessTimeline from '@/components/sections/ProcessTimeline';
import PricingTiers from '@/components/sections/PricingTiers';
import FaqSection from '@/components/sections/FaqSection';
import AboutAgencySection from '@/components/sections/AboutAgencySection';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <HeroShowcase />
        <CapabilitiesGrid />
        <PortfolioShowcase />
        <ProcessTimeline />
        <AboutAgencySection />
        <PricingTiers />
        <FaqSection />
      </main>
      <Footer />
    </>
  );
}
