import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { UiPreviewProvider } from './context/UiPreviewContext';
import DashboardLayout from './components/layout/DashboardLayout';
import LoginPage from './pages/LoginPage';
import OverviewPage from './pages/OverviewPage';
import KnowledgeBasePage from './pages/KnowledgeBasePage';
import SessionsPage from './pages/SessionsPage';
import WhatsAppPage from './pages/WhatsAppPage';

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/login" element={<LoginPage />} />
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<OverviewPage />} />
          <Route path="/knowledge-base" element={<KnowledgeBasePage />} />
          <Route path="/sessions" element={<SessionsPage />} />
          <Route path="/whatsapp" element={<WhatsAppPage />} />
        </Route>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <UiPreviewProvider>
        <AnimatedRoutes />
      </UiPreviewProvider>
    </BrowserRouter>
  );
}
