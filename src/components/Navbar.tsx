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
  Sparkles,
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
    `rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all duration-200 ${
      isActive
        ? 'bg-[#EEE9FF] text-[#5336C9]'
        : 'text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#17152D]'
    }`;

  return (
    <header className="sticky top-0 z-40 border-b border-[#7657F6]/10 bg-[#FFF9F4]/90 backdrop-blur-xl">
      {/* Top gradient ribbon */}
      <div className="hidden bg-gradient-to-r from-[#5336C9] via-[#7657F6] to-[#FF7D91] px-4 py-1.5 text-xs text-white sm:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <span className="flex items-center gap-2 font-semibold">
            <Sparkles className="h-3.5 w-3.5 text-[#FFE0D2]" />
            PM Surya Ghar Approved • Up to ₹78,000 Direct Bank Subsidy
          </span>
          <span className="text-white/90 font-medium">
            Free 3D Roof Audit Across 14 Cities • {BRAND.phone}
          </span>
        </div>
      </div>

      <div className="mx-auto flex h-17 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Brand Identity */}
        <Link
          to="/"
          onClick={() => setMobileOpen(false)}
          className="flex items-center gap-2.5 group"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7657F6] to-[#5336C9] text-white shadow-[0_10px_24px_-8px_rgba(118,87,246,0.55)] transition-transform duration-200 group-hover:scale-105 group-hover:rotate-3">
            <Sun className="h-5 w-5 text-[#FFE0D2]" />
          </div>
          <div className="flex flex-col">
            <span className="font-display text-lg font-extrabold tracking-tight text-[#17152D] leading-none">
              {BRAND.name}
              <span className="text-[#FF7D91]">.</span>
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#77748A] mt-0.5">
              Smart Solar SaaS
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1.5 lg:flex">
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
              className={`flex items-center gap-1 rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                isServicesActive
                  ? 'bg-[#EEE9FF] text-[#5336C9]'
                  : 'text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#17152D]'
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
              <div className="absolute left-0 top-full pt-2 w-76">
                <div className="rounded-[24px] border border-[#7657F6]/15 bg-white p-2.5 shadow-[0_24px_60px_-18px_rgba(23,21,45,0.2)]">
                  <Link
                    to="/services/residential"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[#F7F4FF]"
                  >
                    <div className="rounded-xl bg-[#EEE9FF] p-2.5 text-[#5336C9]">
                      <Home className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#17152D]">Residential Solar</p>
                      <p className="text-xs text-[#77748A]">2–15 kW • Up to ₹78k subsidy</p>
                    </div>
                  </Link>
                  <Link
                    to="/services/commercial"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[#FFF9F4]"
                  >
                    <div className="rounded-xl bg-[#FFE0D2] p-2.5 text-[#FF7D91]">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#17152D]">Commercial Solar</p>
                      <p className="text-xs text-[#77748A]">15–250 kW • 40% Depreciation</p>
                    </div>
                  </Link>
                  <Link
                    to="/services/industrial"
                    onClick={() => setServicesOpen(false)}
                    className="flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-[#BFE8FF]/25"
                  >
                    <div className="rounded-xl bg-[#BFE8FF] p-2.5 text-[#17152D]">
                      <Factory className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#17152D]">Industrial Solar</p>
                      <p className="text-xs text-[#77748A]">100 kW–5 MW • DG Sync &amp; PPA</p>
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
        <div className="hidden items-center gap-2.5 lg:flex">
          <Link
            to="/admin/login"
            className="btn-press inline-flex items-center gap-1.5 rounded-full border border-[#7657F6]/20 bg-white px-4 py-2 text-xs font-bold text-[#17152D] shadow-xs transition-all hover:border-[#7657F6]/45 hover:bg-[#F7F4FF]"
          >
            <ShieldCheck className="h-3.5 w-3.5 text-[#7657F6]" />
            Admin Login
          </Link>
          <Link
            to="/solar-calculator"
            className="btn-press inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-2.5 text-sm font-bold text-white shadow-[0_12px_28px_-8px_rgba(118,87,246,0.5)] transition-all hover:-translate-y-0.5 hover:brightness-110"
          >
            <Calculator className="h-4 w-4 text-[#FFE0D2]" />
            Solar Calculator
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-full border border-[#7657F6]/20 bg-white p-2.5 text-[#17152D] lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#7657F6]/10 bg-white px-4 py-5 shadow-xl lg:hidden">
          <div className="flex flex-col gap-1">
            <Link
              to="/"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm font-bold text-[#17152D] hover:bg-[#F7F4FF]"
            >
              Home
            </Link>
            <div className="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#77748A]">
              Services
            </div>
            <Link
              to="/services/residential"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-6 py-2 text-sm font-semibold text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#5336C9]"
            >
              Residential Rooftop Solar
            </Link>
            <Link
              to="/services/commercial"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-6 py-2 text-sm font-semibold text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#5336C9]"
            >
              Commercial &amp; Office Solar
            </Link>
            <Link
              to="/services/industrial"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-6 py-2 text-sm font-semibold text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#5336C9]"
            >
              Industrial &amp; Factory Solar
            </Link>
            <Link
              to="/projects"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm font-bold text-[#17152D] hover:bg-[#F7F4FF]"
            >
              Projects
            </Link>
            <Link
              to="/subsidy"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm font-bold text-[#17152D] hover:bg-[#F7F4FF]"
            >
              Govt. Subsidy (PM Surya Ghar)
            </Link>
            <Link
              to="/blog"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm font-bold text-[#17152D] hover:bg-[#F7F4FF]"
            >
              Blog &amp; Guides
            </Link>
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-2xl px-4 py-2.5 text-sm font-bold text-[#17152D] hover:bg-[#F7F4FF]"
            >
              Contact
            </Link>

            <div className="mt-3 flex flex-col gap-2.5 border-t border-[#EEE9FF] pt-4">
              <Link
                to="/solar-calculator"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3 text-sm font-bold text-white shadow-md"
              >
                <Calculator className="h-4 w-4" />
                Calculate My Solar Savings
              </Link>
              <Link
                to="/admin/login"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#7657F6]/20 bg-[#F7F4FF] px-5 py-2.5 text-sm font-bold text-[#5336C9]"
              >
                <ShieldCheck className="h-4 w-4" />
                Admin Login
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
