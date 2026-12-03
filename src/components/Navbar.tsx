import { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  Building2,
  Calculator,
  ChevronDown,
  Factory,
  Home,
  Menu,
  ShieldCheck,
  Sun,
  X,
} from 'lucide-react';
import { BRAND } from '../data/solarData';

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const location = useLocation();

  const isServicesActive = location.pathname.startsWith('/services');

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `text-sm font-medium transition-colors duration-200 ${
      isActive ? 'text-[#0B3D2E] font-semibold' : 'text-slate-600 hover:text-[#0B3D2E]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top subtle trust bar */}
      <div className="hidden border-b border-emerald-950/10 bg-[#0B3D2E] px-4 py-1.5 text-xs text-emerald-50 sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="flex items-center gap-2 font-medium">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#F59E0B]" />
            PM Surya Ghar Approved Vendor • Up to ₹78,000 Direct Bank Subsidy
          </span>
          <span className="text-emerald-100/80">
            Free Site Survey Across 14 Indian Cities • Call {BRAND.phone}
          </span>
        </div>
      </div>

      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#0B3D2E] text-[#F59E0B] shadow-sm transition-transform duration-200 group-hover:scale-105">
            <Sun className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-extrabold tracking-tight text-[#0F172A] leading-none">
              {BRAND.name}
              <span className="text-[#F59E0B]">.</span>
            </span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-slate-500 mt-0.5">
              Clean Solar EPC
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex">
          <NavLink to="/" className={navLinkClass} end>
            Home
          </NavLink>

          {/* Services Dropdown */}
          <div
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              className={`flex items-center gap-1 text-sm font-medium transition-colors ${
                isServicesActive
                  ? 'font-semibold text-[#0B3D2E]'
                  : 'text-slate-600 hover:text-[#0B3D2E]'
              }`}
            >
              Services
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
            </button>

            {servicesOpen && (
              <div className="absolute left-0 top-full pt-2 w-72">
                <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-xl shadow-slate-900/10">
                  <Link
                    to="/services/residential"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#E0F2FE]/50"
                  >
                    <div className="rounded-lg bg-[#0B3D2E]/10 p-2 text-[#0B3D2E]">
                      <Home className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Residential Solar</p>
                      <p className="text-xs text-slate-500">2–15 kW • Up to ₹78k subsidy</p>
                    </div>
                  </Link>
                  <Link
                    to="/services/commercial"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#E0F2FE]/50"
                  >
                    <div className="rounded-lg bg-[#F59E0B]/15 p-2 text-amber-700">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Commercial Solar</p>
                      <p className="text-xs text-slate-500">15–250 kW • 40% Depreciation</p>
                    </div>
                  </Link>
                  <Link
                    to="/services/industrial"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#E0F2FE]/50"
                  >
                    <div className="rounded-lg bg-emerald-100 p-2 text-[#16A34A]">
                      <Factory className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-[#0F172A]">Industrial Solar</p>
                      <p className="text-xs text-slate-500">100 kW–5 MW • DG Sync & PPA</p>
                    </div>
                  </Link>
                </div>
              </div>
            )}
          </div>

          <NavLink to="/projects" className={navLinkClass}>
            Projects
          </NavLink>
          <NavLink to="/subsidy" className={navLinkClass}>
            Subsidy
          </NavLink>
          <NavLink to="/blog" className={navLinkClass}>
            Blog
          </NavLink>
          <NavLink to="/contact" className={navLinkClass}>
            Contact
          </NavLink>
        </nav>

        {/* Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/admin/login"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 transition-all hover:border-[#0B3D2E]/30 hover:bg-slate-50 hover:text-[#0B3D2E]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#0B3D2E]" />
            Admin Login
          </Link>
          <Link
            to="/solar-calculator"
            className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-2.5 text-sm font-bold text-[#0F172A] shadow-sm shadow-amber-500/20 transition-all hover:bg-amber-400 hover:-translate-y-0.5"
          >
            <Calculator className="h-4 w-4" />
            Solar Calculator
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-xl border border-slate-200 p-2 text-slate-700 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              Home
            </Link>
            <div className="px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-slate-400">
              Services
            </div>
            <Link
              to="/services/residential"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Residential Rooftop Solar
            </Link>
            <Link
              to="/services/commercial"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Commercial & Office Solar
            </Link>
            <Link
              to="/services/industrial"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Industrial & Factory Solar
            </Link>
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              Projects
            </Link>
            <Link
              to="/subsidy"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              Govt. Subsidy (PM Surya Ghar)
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              Blog & Guides
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl px-3 py-2.5 text-sm font-semibold text-[#0F172A] hover:bg-slate-50"
            >
              Contact
            </Link>

            <div className="mt-3 flex flex-col gap-2 border-t border-slate-100 pt-3">
              <Link
                to="/solar-calculator"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-4 py-3 text-sm font-bold text-[#0F172A]"
              >
                <Calculator className="h-4 w-4" />
                Calculate Your Solar Savings
              </Link>
              <Link
                to="/admin/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-semibold text-slate-700"
              >
                <ShieldCheck className="h-4 w-4 text-[#0B3D2E]" />
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
