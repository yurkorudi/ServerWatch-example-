import { HeroSection } from '../features/landing/HeroSection';
import { FeaturesSection } from '../features/landing/FeaturesSection';
import { TechnologiesSection } from '../features/landing/TechnologiesSection';
import { WorkflowSection } from '../features/landing/WorkflowSection';
import { PricingSection } from '../features/pricing/PricingSection';
import { FaqSection } from '../features/faq/FaqSection';
import { TeamSection } from '../features/landing/TeamSection';

export function LandingPage() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <FeaturesSection />
      <TechnologiesSection />
      <WorkflowSection />
      <PricingSection />
      <FaqSection />
      <TeamSection />
    </div>
  );
}
