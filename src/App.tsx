import { useEffect } from 'react';
import { BrowserRouter, Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { ToastProvider } from './components/ToastContext';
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
    <div className="flex min-h-screen flex-col bg-white text-[#0F172A]">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}

function AdminModulePlaceholder() {
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0B3D2E]">
        <ShieldCheck className="h-7 w-7" />
      </div>
      <h1 className="mt-4 text-2xl font-extrabold text-[#0F172A]">
        Admin Portal &amp; Sales CRM Module
      </h1>
      <p className="mt-2 text-sm text-slate-600">
        This repository currently contains the public website &amp; solar calculator module. The
        Admin CRM &amp; CMS pages are maintained in the Admin Portal branch/PR.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#0B3D2E] px-5 py-3 text-sm font-bold text-white hover:bg-[#14533F]"
      >
        Return to Home
      </Link>
    </div>
  );
}

export function App() {
  return (
    <BrowserRouter>
      <ToastProvider>
        <ScrollToTop />
        <PublicLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/solar-calculator" element={<SolarCalculatorPage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/projects/:slug" element={<ProjectDetailPage />} />
            <Route path="/services" element={<Navigate to="/services/residential" replace />} />
            <Route path="/services/:slug" element={<ServiceDetailPage />} />
            <Route path="/subsidy" element={<SubsidyPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/blog/:slug" element={<BlogDetailPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/book/:leadId" element={<BookingPage />} />
            <Route path="/admin/*" element={<AdminModulePlaceholder />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </PublicLayout>
      </ToastProvider>
    </BrowserRouter>
  );
}

export default App;
