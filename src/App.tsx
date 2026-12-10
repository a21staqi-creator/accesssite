import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ToastProvider } from './frontend/context/ToastContext';
import { CartProvider } from './frontend/context/CartContext';
import {
  NavigationProvider,
  useNavigationTransition,
} from './frontend/context/NavigationContext';
import { AmbientBackground } from './frontend/components/AmbientBackground';
import { Navbar } from './frontend/components/Navbar';
import { Footer } from './frontend/components/Footer';
import { MobileBottomNav } from './frontend/components/MobileBottomNav';
import { ScrollProgressBar } from './frontend/components/ScrollProgressBar';
import { CustomCursor } from './frontend/components/CustomCursor';
import { TouchRipple } from './frontend/components/TouchRipple';
import { FilmGrainOverlay } from './frontend/components/FilmGrainOverlay';
import { FloatingLambdaBackdrop } from './frontend/components/FloatingLambdaBackdrop';
import { ChapterRail } from './frontend/components/ChapterRail';
import { Preloader } from './frontend/components/Preloader';
import { PageStagger } from './frontend/components/PageStagger';

import { HomePage } from './frontend/pages/HomePage';
import { WebsiteOrderPage } from './frontend/pages/WebsiteOrderPage';
import { EcommercePage } from './frontend/pages/EcommercePage';
import { TelegramBotPage } from './frontend/pages/TelegramBotPage';
import { VpnPage } from './frontend/pages/VpnPage';
import { CafeMenuPage } from './frontend/pages/CafeMenuPage';
import { CustomDevPage } from './frontend/pages/CustomDevPage';
import { DomainHostPage } from './frontend/pages/DomainHostPage';
import { PricingPage } from './frontend/pages/PricingPage';
import { PortfolioPage } from './frontend/pages/PortfolioPage';
import { AboutPage } from './frontend/pages/AboutPage';
import { ContactPage } from './frontend/pages/ContactPage';
import { FaqPage } from './frontend/pages/FaqPage';
import { LegalPage } from './frontend/pages/LegalPage';
import { CartPage } from './frontend/pages/CartPage';
import { LoginPage, RegisterPage, ForgotPasswordPage } from './frontend/pages/AuthPages';
import { NotFoundPage } from './frontend/pages/NotFoundPage';

function AppLayout() {
  const { pageViewportRef, displayedLocation } = useNavigationTransition();

  return (
    <>
      <ScrollProgressBar />
      <CustomCursor />
      <TouchRipple />
      <FilmGrainOverlay />
      <AmbientBackground />
      <FloatingLambdaBackdrop />
      <ChapterRail />
      <div className="svh-screen flex flex-col relative">
        <Navbar />
        <main ref={pageViewportRef} className="flex-1 overflow-x-clip">
          <PageStagger key={displayedLocation.key || displayedLocation.pathname}>
            <Routes location={displayedLocation}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services/website" element={<WebsiteOrderPage />} />
              <Route path="/services/ecommerce" element={<EcommercePage />} />
              <Route path="/services/telegram-bot" element={<TelegramBotPage />} />
              <Route path="/services/vpn" element={<VpnPage />} />
              <Route path="/services/cafe-menu" element={<CafeMenuPage />} />
              <Route path="/services/custom-dev" element={<CustomDevPage />} />
              <Route path="/services/domain-host" element={<DomainHostPage />} />
              <Route path="/pricing" element={<PricingPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/faq" element={<FaqPage />} />
              <Route path="/legal" element={<LegalPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/forgot-password" element={<ForgotPasswordPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </PageStagger>
        </main>
        <Footer />
        <MobileBottomNav />
      </div>
    </>
  );
}

export default function App() {
  const [preloaded, setPreloaded] = useState(false);

  return (
    <ToastProvider>
      <CartProvider>
        <BrowserRouter>
          {!preloaded && <Preloader onComplete={() => setPreloaded(true)} />}
          <NavigationProvider>
            <AppLayout />
          </NavigationProvider>
        </BrowserRouter>
      </CartProvider>
    </ToastProvider>
  );
}
