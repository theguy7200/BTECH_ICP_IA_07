import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Landmark,
  ShieldCheck,
} from 'lucide-react';
import { formatInr } from '../store/leadStore';

export function SubsidyPage() {
  const [selectedKw, setSelectedKw] = useState<number>(3);
  const [isGridConnected, setIsGridConnected] = useState(true);
  const [isDcrPanel, setIsDcrPanel] = useState(true);

  const computeSubsidy = () => {
    if (!isGridConnected || !isDcrPanel) return 0;
    if (selectedKw === 1) return 30000;
    if (selectedKw === 2) return 60000;
    return 78000;
  };

  const subsidy = computeSubsidy();
  const estGross = selectedKw * (selectedKw <= 2 ? 62000 : 58000);
  const netCost = Math.max(0, estGross - subsidy);

  return (
    <div className="bg-[#FFF9F4]">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#7657F6] via-[#5336C9] to-[#17152D] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF7D91] to-[#FFB454] px-4 py-1 text-xs font-extrabold text-[#17152D]">
              <Landmark className="h-3.5 w-3.5" />
              Government of India • MNRE National Portal
            </span>
            <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
              PM Surya Ghar: Muft Bijli Yojana Subsidy Guide
            </h1>
            <p className="text-base leading-relaxed text-[#EEE9FF]/85 sm:text-lg">
              Receive up to ₹78,000 Direct Benefit Transfer (DBT) into your bank account when you
              install an on-grid rooftop solar plant with Made-in-India DCR solar modules.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Subsidy Checker */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-[28px] border border-[#7657F6]/15 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-[#17152D]">
                Interactive Subsidy Eligibility &amp; Slab Checker
              </h2>
              <p className="mt-1.5 text-sm text-[#77748A]">
                Select your planned residential rooftop capacity to check your exact Central
                Financial Assistance (CFA).
              </p>

              <div className="mt-6">
                <label className="text-xs font-bold uppercase tracking-wider text-[#77748A]">
                  Select System Capacity
                </label>
                <div className="mt-2.5 grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {[1, 2, 3, 5, 10].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSelectedKw(kw)}
                      className={`btn-press rounded-full border py-3 text-sm font-extrabold transition-all ${
                        selectedKw === kw
                          ? 'border-[#7657F6] bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-md'
                          : 'border-[#7657F6]/15 bg-[#F7F4FF] text-[#17152D] hover:bg-[#EEE9FF]'
                      }`}
                    >
                      {kw} kW
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <label className="flex items-center justify-between rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/45 p-4 cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-[#17152D]">
                      On-Grid Residential Electricity Connection
                    </p>
                    <p className="text-xs text-[#77748A]">
                      Off-grid battery-only setups are not covered under residential DBT.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={isGridConnected}
                    onChange={(e) => setIsGridConnected(e.target.checked)}
                    className="h-5 w-5 accent-[#7657F6]"
                  />
                </label>

                <label className="flex items-center justify-between rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/45 p-4 cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-[#17152D]">
                      DCR + ALMM Certified Made-in-India Panels
                    </p>
                    <p className="text-xs text-[#77748A]">
                      SuryaGrid installs 100% DCR-compliant panels for subsidized residential homes.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={isDcrPanel}
                    onChange={(e) => setIsDcrPanel(e.target.checked)}
                    className="h-5 w-5 accent-[#7657F6]"
                  />
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-[28px] bg-[#17152D] p-7 text-white shadow-xl flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-[#BFE8FF]">
                  Your Estimated Subsidy Result
                </p>
                <p className="mt-3 font-display text-4xl font-extrabold text-[#FFE0D2]">
                  {formatInr(subsidy)}
                </p>
                <p className="mt-1 text-sm text-[#EEE9FF]/80">
                  {subsidy > 0
                    ? `Eligible for direct bank transfer within 30 days of ${selectedKw} kW commissioning.`
                    : 'Not eligible under current selections. Requires On-Grid + DCR modules.'}
                </p>

                <div className="mt-6 space-y-3 rounded-2xl bg-white/10 p-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-[#EEE9FF]/80">Estimated Gross Cost ({selectedKw} kW)</span>
                    <span className="font-bold">{formatInr(estGross)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#EEE9FF]/80">Govt. Subsidy Deduction</span>
                    <span className="font-bold text-[#32BFA0]">- {formatInr(subsidy)}</span>
                  </div>
                  <div className="flex justify-between border-t border-white/15 pt-2.5 text-base font-extrabold">
                    <span>Net Effective Cost</span>
                    <span>{formatInr(netCost)}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  to="/solar-calculator"
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#FF7D91] px-5 py-3.5 text-sm font-extrabold text-white shadow-lg hover:brightness-110"
                >
                  Run Full Bill &amp; ROI Calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="btn-press inline-flex items-center justify-center rounded-full border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  Ask Our Subsidy Desk to Apply
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents & Process */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-8 lg:grid-cols-2">
          <div className="rounded-[28px] border border-[#7657F6]/12 bg-white p-7 shadow-xs">
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#7657F6]" />
              <h3 className="font-display text-xl font-extrabold text-[#17152D]">
                Documents Checklist
              </h3>
            </div>
            <p className="mt-2 text-sm text-[#77748A]">
              Keep these ready — SuryaGrid uploads and verifies everything on pmsuryaghar.gov.in.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                'Latest electricity bill (Consumer Number & Sanctioned Load)',
                'Aadhaar Card linked with registered mobile number',
                'Cancelled cheque or bank passbook copy for DBT credit',
                'Property ownership proof (Electricity bill name match or Tax receipt)',
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-sm text-[#17152D]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32BFA0]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[28px] border border-[#7657F6]/12 bg-[#F7F4FF] p-7">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#5336C9]" />
              <h3 className="font-display text-xl font-extrabold text-[#17152D]">
                5-Step Subsidy &amp; Net-Metering Flow
              </h3>
            </div>
            <ol className="mt-5 space-y-3.5 text-sm text-[#17152D]">
              {[
                'Registration on PM Surya Ghar National Portal with Consumer ID.',
                'DISCOM Technical Feasibility Approval (TFA) in 3–5 working days.',
                'Installation of ALMM/DCR solar modules & smart inverter by SuryaGrid.',
                'DISCOM inspection, bi-directional net meter installation & commissioning certificate.',
                'Bank details verification & ₹30,000–₹78,000 DBT credited within 30 days.',
              ].map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#7657F6] to-[#5336C9] text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex items-center gap-2 text-xs font-bold text-[#5336C9]">
              <BadgeCheck className="h-4 w-4 text-[#32BFA0]" />
              Zero hidden documentation fees with SuryaGrid turnkey EPC.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
