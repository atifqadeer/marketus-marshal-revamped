/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {MotionConfig} from 'motion/react';
import {useEffect} from 'react';
import {BrowserRouter, Navigate, Route, Routes, useLocation} from 'react-router-dom';
import {ScrollToTopButton} from './components/ui/ScrollToTopButton';
import {AboutPage} from './pages/AboutPage';
import {ContactPage} from './pages/ContactPage';
import {HomePage} from './pages/HomePage';
import {LegalPage} from './pages/LegalPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {ServicesPage} from './pages/ServicesPage';

function ScrollToTopOnRoute() {
  const {pathname, hash} = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <ScrollToTopOnRoute />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about-us" element={<AboutPage />} />
          <Route path="/about" element={<Navigate to="/about-us" replace />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/services/:slug" element={<ServiceDetailPage />} />
          <Route path="/contact-us" element={<ContactPage />} />
          <Route path="/contact" element={<Navigate to="/contact-us" replace />} />
          <Route path="/privacy-policy" element={<LegalPage type="privacy" />} />
          <Route path="/term-of-services" element={<LegalPage type="terms" />} />
          <Route path="/terms-of-service" element={<Navigate to="/term-of-services" replace />} />
          <Route path="/cookie-policy" element={<LegalPage type="cookie" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ScrollToTopButton />
      </BrowserRouter>
    </MotionConfig>
  );
}
