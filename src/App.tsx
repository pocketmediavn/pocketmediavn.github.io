import { useCallback, useEffect, useState } from 'react';
import { ContactModal } from './components/modals/ContactModal';
import { PreviewModal } from './components/modals/PreviewModal';
import { CtaFooterSection } from './components/sections/CtaFooterSection';
import { DjiSpotlightSection } from './components/sections/DjiSpotlightSection';
import { HeroSection } from './components/sections/HeroSection';
import { MarqueeRibbon } from './components/sections/MarqueeRibbon';
import { Navbar } from './components/sections/Navbar';
import { PortfolioSection } from './components/sections/PortfolioSection';
import { ProcessSection } from './components/sections/ProcessSection';
import { ServicesSection } from './components/sections/ServicesSection';
import type { ContactModalPayload, PreviewModalPayload } from './data/siteContent';
import {
  CASE_STUDIES,
  CONTACT_CHANNELS,
  CORE_VALUES,
  DJI_RENTAL_PACKAGES,
  DJI_SPEC_BADGES,
  FOOTER_DATA,
  HERO_SLIDES,
  MARQUEE_ITEMS,
  NAV_ITEMS,
  POCKET_REELS,
  PORTFOLIO_CATEGORIES,
  PROCESS_STEPS,
  SERVICES,
  SHOWREEL_PREVIEW,
} from './data/siteContent';
import { ScrollTrigger } from './lib/gsap';

export function App() {
  const [contactPayload, setContactPayload] = useState<ContactModalPayload | null>(null);
  const [previewPayload, setPreviewPayload] = useState<PreviewModalPayload | null>(null);

  const handleOpenContact = useCallback((payload: ContactModalPayload) => {
    setContactPayload(payload);
  }, []);

  const handleCloseContact = useCallback(() => {
    setContactPayload(null);
  }, []);

  const handleOpenPreview = useCallback((payload: PreviewModalPayload) => {
    setPreviewPayload(payload);
  }, []);

  const handleClosePreview = useCallback(() => {
    setPreviewPayload(null);
  }, []);

  useEffect(() => {
    let active = true;
    if (document.fonts?.ready) {
      void document.fonts.ready.then(() => {
        if (active) {
          ScrollTrigger.refresh();
        }
      });
    }
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="min-h-screen bg-[#050505] text-white">
      <Navbar navItems={NAV_ITEMS} onOpenContact={handleOpenContact} />

      <main>
        <HeroSection
          slides={HERO_SLIDES}
          showreel={SHOWREEL_PREVIEW}
          onOpenContact={handleOpenContact}
          onOpenPreview={handleOpenPreview}
        />

        <MarqueeRibbon items={MARQUEE_ITEMS} />

        <ServicesSection services={SERVICES} onOpenContact={handleOpenContact} />

        <PortfolioSection
          categories={PORTFOLIO_CATEGORIES}
          caseStudies={CASE_STUDIES}
          reels={POCKET_REELS}
          onOpenPreview={handleOpenPreview}
        />

        <DjiSpotlightSection
          specBadges={DJI_SPEC_BADGES}
          packages={DJI_RENTAL_PACKAGES}
          onOpenContact={handleOpenContact}
        />

        <ProcessSection coreValues={CORE_VALUES} steps={PROCESS_STEPS} />
      </main>

      <CtaFooterSection
        contact={CONTACT_CHANNELS}
        footer={FOOTER_DATA}
        onOpenContact={handleOpenContact}
      />

      <PreviewModal
        payload={previewPayload}
        onClose={handleClosePreview}
        onRequestSimilar={handleOpenContact}
      />

      <ContactModal
        payload={contactPayload}
        contact={CONTACT_CHANNELS}
        onClose={handleCloseContact}
      />
    </div>
  );
}

export default App;
