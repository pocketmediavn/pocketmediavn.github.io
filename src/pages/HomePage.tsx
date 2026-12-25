import { DjiSpotlightSection } from '../components/sections/DjiSpotlightSection';
import { HeroSection } from '../components/sections/HeroSection';
import { MarqueeRibbon } from '../components/sections/MarqueeRibbon';
import { PortfolioSection } from '../components/sections/PortfolioSection';
import { ProcessSection } from '../components/sections/ProcessSection';
import { ServicesSection } from '../components/sections/ServicesSection';
import type { ContactModalPayload, PreviewModalPayload } from '../data/siteContent';
import {
  CASE_STUDIES,
  CORE_VALUES,
  DJI_RENTAL_PACKAGES,
  DJI_SPEC_BADGES,
  HERO_SLIDES,
  MARQUEE_ITEMS,
  POCKET_REELS,
  PORTFOLIO_CATEGORIES,
  PROCESS_STEPS,
  SERVICES,
  SHOWREEL_PREVIEW,
} from '../data/siteContent';

export interface HomePageProps {
  onOpenContact: (payload: ContactModalPayload) => void;
  onOpenPreview: (payload: PreviewModalPayload) => void;
}

export function HomePage({ onOpenContact, onOpenPreview }: HomePageProps) {
  return (
    <>
      <HeroSection
        slides={HERO_SLIDES}
        showreel={SHOWREEL_PREVIEW}
        onOpenContact={onOpenContact}
        onOpenPreview={onOpenPreview}
      />

      <MarqueeRibbon items={MARQUEE_ITEMS} />

      <ServicesSection services={SERVICES} onOpenContact={onOpenContact} />

      <PortfolioSection
        categories={PORTFOLIO_CATEGORIES}
        caseStudies={CASE_STUDIES}
        reels={POCKET_REELS}
        onOpenPreview={onOpenPreview}
      />

      <DjiSpotlightSection
        specBadges={DJI_SPEC_BADGES}
        packages={DJI_RENTAL_PACKAGES}
        onOpenContact={onOpenContact}
      />

      <ProcessSection coreValues={CORE_VALUES} steps={PROCESS_STEPS} />
    </>
  );
}
