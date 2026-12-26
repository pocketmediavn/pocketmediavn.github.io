import { useCallback, useEffect, useState } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ContactModal } from './components/modals/ContactModal';
import { PreviewModal } from './components/modals/PreviewModal';
import { ScrollToTop } from './components/routing/ScrollToTop';
import { CtaFooterSection } from './components/sections/CtaFooterSection';
import { Navbar } from './components/sections/Navbar';
import type { ContactModalPayload, PreviewModalPayload } from './data/siteContent';
import {
  CONTACT_CHANNELS,
  FOOTER_DATA,
  NAV_ITEMS,
} from './data/siteContent';
import { ScrollTrigger } from './lib/gsap';
import { AboutPage } from './pages/AboutPage';
import { DjiRentalPage } from './pages/DjiRentalPage';
import { HomePage } from './pages/HomePage';

const ROUTE_TITLES: Record<string, string> = {
  '/': 'Pocket Media — Creative Marketing Agency, Video Production & Thuê DJI Osmo Pocket 4 Pro',
  '/thue-dji-pocket': 'Thuê DJI Osmo Pocket 4 Pro Vlog Combo | Pocket Media Đồng Nai',
  '/gioi-thieu': 'Giới thiệu & Đội ngũ Sáng lập | Pocket Media',
};

function AppShell() {
  const { pathname } = useLocation();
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
    document.title = ROUTE_TITLES[pathname] ?? ROUTE_TITLES['/'];
  }, [pathname]);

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
      <ScrollToTop />
      <Navbar navItems={NAV_ITEMS} onOpenContact={handleOpenContact} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                onOpenContact={handleOpenContact}
                onOpenPreview={handleOpenPreview}
              />
            }
          />
          <Route
            path="/thue-dji-pocket"
            element={<DjiRentalPage onOpenContact={handleOpenContact} />}
          />
          <Route
            path="/gioi-thieu"
            element={<AboutPage onOpenContact={handleOpenContact} />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <CtaFooterSection
        key={pathname}
        contact={CONTACT_CHANNELS}
        footer={FOOTER_DATA}
        onOpenContact={handleOpenContact}
        showCtaBanner={pathname === '/'}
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

export function App() {
  return (
    <BrowserRouter>
      <AppShell />
    </BrowserRouter>
  );
}

export default App;
