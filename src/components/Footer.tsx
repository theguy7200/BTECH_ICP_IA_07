import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, Sparkles, Sun } from 'lucide-react';
import { BRAND } from '../data/solarData';

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#17152D] text-[#EEE9FF]">
      {/* Subtle decorative orbs */}
      <div className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-[#7657F6]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 right-0 h-80 w-80 rounded-full bg-[#FF7D91]/15 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link to="/" className="inline-flex items-center gap-2.5">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-[#7657F6] to-[#5336C9] text-white shadow-lg">
                <Sun className="h-5 w-5 text-[#FFE0D2]" />
              </div>
              <div>
                <p className="font-display text-lg font-extrabold tracking-tight text-white">
                  {BRAND.name}
                  <span className="text-[#FF7D91]">.</span>
                </p>
                <p className="text-[11px] uppercase tracking-wider text-[#BFE8FF]/80">
                  Smart Rooftop Solar
                </p>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-[#EEE9FF]/75">
              Modern rooftop solar engineering for Indian homes, commercial campuses, and
              factories—with instant ROI mapping and end-to-end subsidy care.
            </p>
            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white">
              <Sparkles className="h-3.5 w-3.5 text-[#32BFA0]" />
              25-Year Output Warranty
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#BFE8FF]">
              Solar Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EEE9FF]/80">
              <li>
                <Link to="/services/residential" className="hover:text-[#FF7D91] transition-colors">
                  Residential Rooftop Solar
                </Link>
              </li>
              <li>
                <Link to="/services/commercial" className="hover:text-[#FF7D91] transition-colors">
                  Commercial &amp; Office Solar
                </Link>
              </li>
              <li>
                <Link to="/services/industrial" className="hover:text-[#FF7D91] transition-colors">
                  Industrial &amp; Factory Plants
                </Link>
              </li>
              <li>
                <Link to="/solar-calculator" className="hover:text-[#FF7D91] transition-colors">
                  Roof Mapper &amp; Calculator
                </Link>
              </li>
              <li>
                <Link to="/subsidy" className="hover:text-[#FF7D91] transition-colors">
                  PM Surya Ghar Subsidy Guide
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#BFE8FF]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#EEE9FF]/80">
              <li>
                <Link to="/projects" className="hover:text-[#FF7D91] transition-colors">
                  Featured Installations
                </Link>
              </li>
              <li>
                <Link to="/blog" className="hover:text-[#FF7D91] transition-colors">
                  Solar Knowledge Hub
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FF7D91] transition-colors">
                  Book Free Site Survey
                </Link>
              </li>
              <li>
                <Link to="/admin/login" className="hover:text-[#FF7D91] transition-colors">
                  Admin &amp; Sales CRM
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#BFE8FF]">
              Headquarters
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-[#EEE9FF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF7D91]" />
                <span>{BRAND.headquarters}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#BFE8FF]" />
                <span>{BRAND.phone}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#FFB454]" />
                <span>{BRAND.email}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#EEE9FF]/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.fullName}. Demo frontend application with local persistence.
          </p>
          <a
            href="https://theangaarlabs.com"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-press inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7657F6]/90 to-[#FF7D91]/90 px-4 py-1.5 font-bold text-white shadow-md transition-all hover:brightness-110"
          >
            Designed &amp; developed by The Angaar Labs
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
