import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { HeroSection } from '@/components/home/hero-section';
import { BrandIntroSection } from '@/components/home/brand-intro-section';
import { FeaturedProductsSection } from '@/components/home/featured-products-section';
import { CapabilitiesSection } from '@/components/home/capabilities-section';
import { ProcessSection } from '@/components/home/process-section';
import { WhyUsSection } from '@/components/home/why-us-section';
import { ExploreSection } from '@/components/home/explore-section';
import { InquiryCTASection } from '@/components/home/inquiry-cta-section';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="main-content">
        <HeroSection />
        <BrandIntroSection />
        <FeaturedProductsSection />
        <CapabilitiesSection />
        <ProcessSection />
        <WhyUsSection />
        <ExploreSection />
        <InquiryCTASection />
      </main>
      <SiteFooter />
    </>
  );
}
