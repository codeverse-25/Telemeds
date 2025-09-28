import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import AIHealthAssistant from './pages/ai-health-assistant';
import ConsultationRoom from './pages/consultation-room';
import AboutTeleMeds from './pages/about-tele-meds';
import MedicinePortal from './pages/medicine-portal';
import HealthRecordsVault from './pages/health-records-vault';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<AboutTeleMeds />} />
        <Route path="/ai-health-assistant" element={<AIHealthAssistant />} />
        <Route path="/consultation-room" element={<ConsultationRoom />} />
        <Route path="/about-tele-meds" element={<AboutTeleMeds />} />
        <Route path="/medicine-portal" element={<MedicinePortal />} />
        <Route path="/health-records-vault" element={<HealthRecordsVault />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
