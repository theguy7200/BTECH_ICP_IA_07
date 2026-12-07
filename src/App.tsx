import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AdminLayout } from './components/AdminLayout';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastProvider } from './components/ToastContext';
import { AdminCalendarPage } from './pages/AdminCalendarPage';
import { AdminCmsBlogPage } from './pages/AdminCmsBlogPage';
import { AdminCmsFaqsPage } from './pages/AdminCmsFaqsPage';
import { AdminCmsProjectsPage } from './pages/AdminCmsProjectsPage';
import { AdminCmsTestimonialsPage } from './pages/AdminCmsTestimonialsPage';
import { AdminDashboardPage } from './pages/AdminDashboardPage';
import { AdminLeadsPage } from './pages/AdminLeadsPage';
import { AdminLoginPage } from './pages/AdminLoginPage';
import { AdminSettingsPage } from './pages/AdminSettingsPage';
import { AdminUsersPage } from './pages/AdminUsersPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { BlogPage } from './pages/BlogPage';
import { BookingPage } from './pages/BookingPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { SolarCalculatorPage } from './pages/SolarCalculatorPage';
import { SubsidyPage } from './pages/SubsidyPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function PublicLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FFF9F4] text-[#17152D]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ScrollToTop />
        <Routes>
          {/* Public Website Routes */}
          <Route path="/" element={<PublicLayout><HomePage /></PublicLayout>} />
          <Route path="/solar-calculator" element={<PublicLayout><SolarCalculatorPage /></PublicLayout>} />
          <Route path="/projects" element={<PublicLayout><ProjectsPage /></PublicLayout>} />
          <Route path="/projects/:slug" element={<PublicLayout><ProjectDetailPage /></PublicLayout>} />
          <Route path="/services" element={<Navigate to="/services/residential" replace />} />
          <Route path="/services/:slug" element={<PublicLayout><ServiceDetailPage /></PublicLayout>} />
          <Route path="/subsidy" element={<PublicLayout><SubsidyPage /></PublicLayout>} />
          <Route path="/blog" element={<PublicLayout><BlogPage /></PublicLayout>} />
          <Route path="/blog/:slug" element={<PublicLayout><BlogDetailPage /></PublicLayout>} />
          <Route path="/contact" element={<PublicLayout><ContactPage /></PublicLayout>} />
          <Route path="/book/:leadId" element={<PublicLayout><BookingPage /></PublicLayout>} />

          {/* Admin & Sales CRM Routes */}
          <Route path="/admin/login" element={<AdminLoginPage />} />
          <Route path="/admin" element={<AdminLayout><AdminDashboardPage /></AdminLayout>} />
          <Route path="/admin/leads" element={<AdminLayout><AdminLeadsPage /></AdminLayout>} />
          <Route path="/admin/content/projects" element={<AdminLayout><AdminCmsProjectsPage /></AdminLayout>} />
          <Route path="/admin/content/blog" element={<AdminLayout><AdminCmsBlogPage /></AdminLayout>} />
          <Route path="/admin/content/faqs" element={<AdminLayout><AdminCmsFaqsPage /></AdminLayout>} />
          <Route path="/admin/content/testimonials" element={<AdminLayout><AdminCmsTestimonialsPage /></AdminLayout>} />
          <Route path="/admin/settings" element={<AdminLayout><AdminSettingsPage /></AdminLayout>} />
          <Route path="/admin/calendar" element={<AdminLayout><AdminCalendarPage /></AdminLayout>} />
          <Route path="/admin/users" element={<AdminLayout><AdminUsersPage /></AdminLayout>} />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
