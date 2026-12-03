import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, Sun } from 'lucide-react';
import { BRAND } from '../data/solarData';

export function Footer() {
  return (
    <footer className="bg-[#0B3D2E] text-emerald-50">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#F59E0B] ring-1 ring-white/20">
                <Sun className="h-5 w-5" />
              </div>
              <div>
                <p className="text-lg font-extrabold tracking-tight text-white">
                  {BRAND.name}
                  <span className="text-[#F59E0B]">.</span>
                </p>
                <p className="text-[11px] uppercase tracking-wider text-emerald-200/80">
                  MNRE Approved Solar EPC
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-emerald-100/80">
              Engineering reliable rooftop solar plants for Indian homes, commercial campuses,
              and factories with end-to-end subsidy and net-metering support.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-100">
              <span className="h-2 w-2 rounded-full bg-[#16A34A]" />
              25-Year Output Warranty
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Solar Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <Link to="/services/residential" className="hover:text-[#F59E0B] transition-colors">
                  Residential Rooftop Solar
                </Link>
              </li>
              <li>
                <Link to="/services/commercial" className="hover:text-[#F59E0B] transition-colors">
                  Commercial &amp; Office Solar
                </Link>
              </li>
              <li>
                <Link to="/services/industrial" className="hover:text-[#F59E0B] transition-colors">
                  Industrial &amp; Factory Plants
                </Link>
              </li>
              <li>
                <Link to="/solar-calculator" className="hover:text-[#F59E0B] transition-colors">
                  Solar Savings Calculator
                </Link>
              </li>
              <li>
                <Link to="/subsidy" className="hover:text-[#F59E0B] transition-colors">
                  PM Surya Ghar Subsidy Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-emerald-100/80">
              <li>
                <Link to="/projects" className="hover:text-[#F59E0B] transition-colors">
                  Featured Installations
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#F59E0B] transition-colors">
                  Solar Knowledge Hub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#F59E0B] transition-colors">
                  Book Free Site Survey
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-[#F59E0B] transition-colors">
                  Admin Lead Engine Portal
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-emerald-100/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BRAND.headquarters}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BRAND.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#F59E0B]" />
                <span>{BRAND.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/15 pt-8 text-xs text-emerald-100/75 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName}. Demo frontend application with local persistence.
          </p>
          <a
            href="https://theangaarlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-full bg-white/10 px-3.5 py-1.5 font-semibold text-white transition-colors hover:bg-[#F59E0B] hover:text-[#0F172A]"
          >
            Designed &amp; developed by The Angaar Labs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
