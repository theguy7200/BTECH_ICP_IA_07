import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import {
  BookOpen,
  Calendar,
  ExternalLink,
  FolderKanban,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  MessageSquareQuote,
  Settings,
  Sparkles,
  Sun,
  Users,
  X,
} from 'lucide-react';
import { useToast } from './ToastContext';
import { getAdminSession, setAdminSession } from '../store/adminStore';

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { showToast } = useToast();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const session = getAdminSession();

  useEffect(() => {
    if (!session) {
      navigate('/admin/login', { replace: true, state: { from: location.pathname } });
    }
  }, [session, navigate, location.pathname]);

  if (!session) return null;

  const handleLogout = () => {
    setAdminSession(null);
    showToast({
      type: 'info',
      title: 'Signed out',
      description: 'Demo admin session cleared.',
    });
    navigate('/admin/login');
  };

  const navItemClass = ({ isActive }: { isActive: boolean }) =>
    `flex items-center gap-3 rounded-full px-4 py-2.5 text-xs font-bold transition-all ${
      isActive
        ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-[0_10px_24px_-8px_rgba(118,87,246,0.5)]'
        : 'text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#17152D]'
    }`;

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between px-1">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7657F6] to-[#5336C9] text-white shadow-md">
              <Sun className="h-5 w-5 text-[#FFE0D2]" />
            </div>
            <div>
              <p className="font-display text-sm font-extrabold text-[#17152D] leading-none">
                SuryaGrid CRM
              </p>
              <p className="text-[10px] font-bold uppercase tracking-wider text-[#77748A] mt-1">
                Solar Lead Engine
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-full p-1 text-[#77748A] lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="space-y-5">
          <div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-[#77748A]">
              Sales &amp; Operations
            </p>
            <div className="mt-2 space-y-1">
              <NavLink to="/admin" end className={navItemClass} onClick={() => setSidebarOpen(false)}>
                <LayoutDashboard className="h-4 w-4" />
                Overview &amp; Analytics
              </NavLink>
              <NavLink to="/admin/leads" className={navItemClass} onClick={() => setSidebarOpen(false)}>
                <FolderKanban className="h-4 w-4" />
                CRM Leads &amp; Kanban
              </NavLink>
              <NavLink to="/admin/calendar" className={navItemClass} onClick={() => setSidebarOpen(false)}>
                <Calendar className="h-4 w-4" />
                Site Visit Calendar
              </NavLink>
            </div>
          </div>

          <div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-[#77748A]">
              Website CMS
            </p>
            <div className="mt-2 space-y-1">
              <NavLink
                to="/admin/content/projects"
                className={navItemClass}
                onClick={() => setSidebarOpen(false)}
              >
                <Sun className="h-4 w-4" />
                Projects
              </NavLink>
              <NavLink
                to="/admin/content/blog"
                className={navItemClass}
                onClick={() => setSidebarOpen(false)}
              >
                <BookOpen className="h-4 w-4" />
                Blog Posts
              </NavLink>
              <NavLink
                to="/admin/content/faqs"
                className={navItemClass}
                onClick={() => setSidebarOpen(false)}
              >
                <HelpCircle className="h-4 w-4" />
                FAQs
              </NavLink>
              <NavLink
                to="/admin/content/testimonials"
                className={navItemClass}
                onClick={() => setSidebarOpen(false)}
              >
                <MessageSquareQuote className="h-4 w-4" />
                Testimonials
              </NavLink>
            </div>
          </div>

          <div>
            <p className="px-4 text-[10px] font-bold uppercase tracking-widest text-[#77748A]">
              Configuration
            </p>
            <div className="mt-2 space-y-1">
              <NavLink to="/admin/settings" className={navItemClass} onClick={() => setSidebarOpen(false)}>
                <Settings className="h-4 w-4" />
                Solar Settings
              </NavLink>
              <NavLink to="/admin/users" className={navItemClass} onClick={() => setSidebarOpen(false)}>
                <Users className="h-4 w-4" />
                Team &amp; Roles
              </NavLink>
            </div>
          </div>
        </nav>
      </div>

      {/* Bottom Profile & Logout */}
      <div className="space-y-3 border-t border-[#EEE9FF] pt-4">
        <div className="rounded-2xl bg-[#F7F4FF] p-3.5 text-xs">
          <div className="flex items-center justify-between gap-2">
            <span className="font-extrabold text-[#17152D] truncate">{session.name}</span>
            <span
              className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                session.role === 'Admin'
                  ? 'bg-[#7657F6] text-white'
                  : 'bg-[#FFE0D2] text-[#17152D]'
              }`}
            >
              {session.role}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-[#77748A]">{session.email}</p>
        </div>

        <div className="flex gap-2">
          <Link
            to="/"
            className="btn-press flex-1 inline-flex items-center justify-center gap-1.5 rounded-full border border-[#7657F6]/20 bg-white px-3 py-2 text-xs font-bold text-[#5336C9] hover:bg-[#F7F4FF]"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Public Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="btn-press inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FFE0D2] px-3.5 py-2 text-xs font-bold text-[#17152D] hover:bg-[#FF7D91] hover:text-white"
            title="Logout"
          >
            <LogOut className="h-3.5 w-3.5" />
            Logout
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#FFF9F4] text-[#17152D] flex overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-68 shrink-0 border-r border-[#7657F6]/12 bg-white sticky top-0 h-screen overflow-y-auto">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-[#17152D]/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white shadow-2xl h-full overflow-y-auto">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        <header className="sticky top-0 z-30 flex h-15 items-center justify-between border-b border-[#7657F6]/10 bg-[#FFF9F4]/90 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-full border border-[#7657F6]/20 bg-white p-2 text-[#17152D] lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-3.5 py-1 text-[11px] font-bold text-[#5336C9]">
              <Sparkles className="h-3.5 w-3.5 text-[#FF7D91]" />
              Frontend-Only Demo CRM • Persisted in localStorage
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/solar-calculator"
              className="btn-press hidden sm:inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-4 py-1.5 text-xs font-bold text-white shadow-sm hover:brightness-110"
            >
              Open Solar Calculator
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 rounded-full bg-[#FFE0D2] p-2 text-[#17152D] lg:hidden"
              aria-label="Logout"
            >
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
