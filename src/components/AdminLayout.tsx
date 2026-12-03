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
  ShieldCheck,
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
    `flex items-center gap-3 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all ${
      isActive
        ? 'bg-[#0B3D2E] text-white shadow-sm'
        : 'text-slate-600 hover:bg-slate-100 hover:text-[#0F172A]'
    }`;

  const SidebarContent = (
    <div className="flex h-full flex-col justify-between bg-white p-4">
      <div className="space-y-6">
        {/* Brand */}
        <div className="flex items-center justify-between px-1">
          <Link to="/admin" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#F59E0B]">
              <Sun className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-extrabold text-[#0F172A] leading-none">
                SuryaGrid CRM
              </p>
              <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mt-1">
                Solar Lead Engine
              </p>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation Groups */}
        <nav className="space-y-5">
          <div>
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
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
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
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
            <p className="px-3 text-[10px] font-bold uppercase tracking-widest text-slate-400">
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
      <div className="space-y-3 border-t border-slate-100 pt-4">
        <div className="rounded-xl bg-slate-50 p-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold text-[#0F172A] truncate">{session.name}</span>
            <span
              className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                session.role === 'Admin'
                  ? 'bg-[#0B3D2E] text-white'
                  : 'bg-[#F59E0B] text-[#0F172A]'
              }`}
            >
              {session.role}
            </span>
          </div>
          <p className="mt-0.5 truncate text-[11px] text-slate-500">{session.email}</p>
        </div>

        <div className="flex gap-2">
          <Link
            to="/"
            className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            Public Site
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-red-200 bg-red-50 px-3 py-2 text-xs font-bold text-red-700 hover:bg-red-100"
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
    <div className="min-h-screen bg-slate-50 text-[#0F172A] flex overflow-x-hidden">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-slate-200 bg-white sticky top-0 h-screen overflow-y-auto">
        {SidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="relative z-10 w-72 max-w-[85vw] bg-white shadow-2xl h-full overflow-y-auto">
            {SidebarContent}
          </aside>
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg border border-slate-200 p-1.5 text-slate-600 lg:hidden"
              aria-label="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3 py-1 text-[11px] font-bold text-[#0B3D2E]">
              <ShieldCheck className="h-3.5 w-3.5 text-[#16A34A]" />
              Frontend-Only Demo CRM • Persisted in localStorage
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/solar-calculator"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg bg-[#F59E0B] px-3 py-1.5 text-xs font-extrabold text-[#0F172A] hover:bg-amber-400"
            >
              Open Solar Calculator
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-red-600 lg:hidden"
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
