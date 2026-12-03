import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  FileText,
  Landmark,
  ShieldCheck,
  Sun,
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
    <div className="bg-white">
      {/* Hero */}
      <section className="bg-[#0B3D2E] py-14 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3.5 py-1 text-xs font-extrabold text-[#0F172A]">
              <Landmark className="h-3.5 w-3.5" />
              Government of India • MNRE National Portal
            </span>
            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
              PM Surya Ghar: Muft Bijli Yojana Subsidy Guide
            </h1>
            <p className="text-base leading-relaxed text-emerald-100/85 sm:text-lg">
              Receive up to ₹78,000 Direct Benefit Transfer (DBT) into your bank account when you
              install an on-grid rooftop solar plant with Made-in-India DCR solar modules.
            </p>
          </div>
        </div>
      </section>

      {/* Interactive Subsidy Checker */}
      <section className="py-14 bg-[#E0F2FE]/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                Interactive Subsidy Eligibility &amp; Slab Checker
              </h2>
              <p className="mt-1.5 text-sm text-slate-600">
                Select your planned residential rooftop capacity to check your exact Central
                Financial Assistance (CFA).
              </p>

              <div className="mt-6">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Select System Capacity
                </label>
                <div className="mt-2.5 grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {[1, 2, 3, 5, 10].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onClick={() => setSelectedKw(kw)}
                      className={`rounded-2xl border py-3 text-sm font-extrabold transition-all ${
                        selectedKw === kw
                          ? 'border-[#0B3D2E] bg-[#0B3D2E] text-white shadow'
                          : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                      }`}
                    >
                      {kw} kW
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-6 space-y-3">
                <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">
                      On-Grid Residential Electricity Connection
                    </p>
                    <p className="text-xs text-slate-500">
                      Off-grid battery-only setups are not covered under residential DBT.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={isGridConnected}
                    onChange={(e) => setIsGridConnected(e.target.checked)}
                    className="h-5 w-5 accent-[#0B3D2E]"
                  />
                </label>

                <label className="flex items-center justify-between rounded-2xl border border-slate-200 p-4 cursor-pointer">
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">
                      DCR + ALMM Certified Made-in-India Panels
                    </p>
                    <p className="text-xs text-slate-500">
                      SuryaGrid installs 100% DCR-compliant panels for subsidized residential homes.
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={isDcrPanel}
                    onChange={(e) => setIsDcrPanel(e.target.checked)}
                    className="h-5 w-5 accent-[#0B3D2E]"
                  />
                </label>
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-[#0B3D2E] p-7 text-white shadow-xl flex flex-col justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                  Your Estimated Subsidy Result
                </p>
                <p className="mt-3 text-4xl font-extrabold text-[#F59E0B]">
                  {formatInr(subsidy)}
                </p>
                <p className="mt-1 text-sm text-emerald-100/85">
                  {subsidy > 0
                    ? `Eligible for direct bank transfer within 30 days of ${selectedKw} kW commissioning.`
                    : 'Not eligible under current selections. Requires On-Grid + DCR modules.'}
                </p>

                <div className="mt-6 space-y-3 rounded-2xl bg-white/10 p-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-emerald-100/80">Estimated Gross Cost ({selectedKw} kW)</span>
                    <span className="font-bold">{formatInr(estGross)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-emerald-100/80">Govt. Subsidy Deduction</span>
                    <span className="font-bold text-[#F59E0B]">- {formatInr(subsidy)}</span>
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
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3.5 text-sm font-extrabold text-[#0F172A] hover:bg-amber-400"
                >
                  Run Full Bill &amp; ROI Calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white hover:bg-white/20"
                >
                  Ask Our Subsidy Desk to Apply
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Documents & Process */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid gap-10 lg:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 p-7">
            <div className="flex items-center gap-2.5">
              <FileText className="h-5 w-5 text-[#0B3D2E]" />
              <h3 className="text-xl font-extrabold text-[#0F172A]">Documents Checklist</h3>
            </div>
            <p className="mt-2 text-sm text-slate-600">
              Keep these ready — SuryaGrid uploads and verifies everything on pmsuryaghar.gov.in.
            </p>
            <ul className="mt-5 space-y-3">
              {[
                'Latest electricity bill (Consumer Number & Sanctioned Load)',
                'Aadhaar Card linked with registered mobile number',
                'Cancelled cheque or bank passbook copy for DBT credit',
                'Property ownership proof (Electricity bill name match or Tax receipt)',
              ].map((doc) => (
                <li key={doc} className="flex items-start gap-3 text-sm text-slate-700">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-7">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#0B3D2E]" />
              <h3 className="text-xl font-extrabold text-[#0F172A]">
                5-Step Subsidy &amp; Net-Metering Flow
              </h3>
            </div>
            <ol className="mt-5 space-y-3.5 text-sm text-slate-700">
              {[
                'Registration on PM Surya Ghar National Portal with Consumer ID.',
                'DISCOM Technical Feasibility Approval (TFA) in 3–5 working days.',
                'Installation of ALMM/DCR solar modules & smart inverter by SuryaGrid.',
                'DISCOM inspection, bi-directional net meter installation & commissioning certificate.',
                'Bank details verification & ₹30,000–₹78,000 DBT credited within 30 days.',
              ].map((step, idx) => (
                <li key={step} className="flex items-start gap-3">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0B3D2E] text-xs font-bold text-[#F59E0B]">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#0B3D2E]">
              <BadgeCheck className="h-4 w-4 text-[#16A34A]" />
              Zero hidden documentation fees with SuryaGrid turnkey EPC.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
