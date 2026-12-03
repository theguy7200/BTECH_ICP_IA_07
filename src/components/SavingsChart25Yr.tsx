import { useState } from 'react';
import { getPlatformSettings } from '../store/adminStore';
import { formatInr } from '../store/leadStore';

interface SavingsChart25YrProps {
  netCostInr: number;
  yearlySavingsInr: number;
  yearlyGenerationKwh: number;
}

interface YearPoint {
  year: number;
  annualSavings: number;
  cumulativeSavings: number;
  netPosition: number;
}

export function SavingsChart25Yr({
  netCostInr,
  yearlySavingsInr,
  yearlyGenerationKwh,
}: SavingsChart25YrProps) {
  const [hoveredYear, setHoveredYear] = useState<number | null>(null);
  const cfg = getPlatformSettings();
  const degFactor = 1 - cfg.degradationPct / 100;
  const escFactor = 1 + cfg.tariffEscalationPct / 100;

  // Build 25-year projection using Admin Settings degradation & tariff escalation
  const years: YearPoint[] = [];
  let cumulative = 0;
  for (let y = 1; y <= 25; y++) {
    const degradation = Math.pow(degFactor, y - 1);
    const tariffGrowth = Math.pow(escFactor, y - 1);
    const annual = Math.round(yearlySavingsInr * degradation * tariffGrowth);
    cumulative += annual;
    years.push({
      year: y,
      annualSavings: annual,
      cumulativeSavings: cumulative,
      netPosition: cumulative - netCostInr,
    });
  }

  const maxCumulative = Math.max(1, years[years.length - 1].cumulativeSavings);
  const breakEvenYear = years.find((p) => p.netPosition >= 0)?.year ?? null;
  const activePoint =
    years.find((p) => p.year === hoveredYear) ?? years[years.length - 1];

  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="text-lg font-bold text-[#0F172A]">
            Interactive 25-Year Solar Savings Projection
          </h3>
          <p className="text-xs text-slate-500">
            Accounts for 0.5%/yr module degradation &amp; 3%/yr utility tariff inflation
          </p>
        </div>
        {breakEvenYear && (
          <span className="inline-flex items-center self-start rounded-full bg-emerald-100 px-3 py-1 text-xs font-extrabold text-[#16A34A]">
            Break-even in Year {breakEvenYear}
          </span>
        )}
      </div>

      {/* Hover readout */}
      <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-slate-50 p-3.5 text-xs">
        <div>
          <p className="text-slate-500">Selected Year</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#0F172A]">
            Year {activePoint.year}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Cumulative Savings</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#0B3D2E]">
            {formatInr(activePoint.cumulativeSavings)}
          </p>
        </div>
        <div>
          <p className="text-slate-500">Net Profit (After Cost)</p>
          <p
            className={`mt-0.5 text-sm font-extrabold ${
              activePoint.netPosition >= 0 ? 'text-[#16A34A]' : 'text-amber-600'
            }`}
          >
            {activePoint.netPosition >= 0 ? '+' : ''}
            {formatInr(activePoint.netPosition)}
          </p>
        </div>
      </div>

      {/* Interactive Bar Chart */}
      <div className="mt-6">
        <div className="relative flex h-48 items-end gap-1 sm:gap-1.5">
          {/* Investment threshold reference line */}
          {netCostInr > 0 && netCostInr < maxCumulative && (
            <div
              className="pointer-events-none absolute inset-x-0 border-t border-dashed border-[#F59E0B] z-10"
              style={{ bottom: `${(netCostInr / maxCumulative) * 100}%` }}
            >
              <span className="absolute right-0 -top-5 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-bold text-amber-900">
                Net Cost ({formatInr(netCostInr)})
              </span>
            </div>
          )}

          {years.map((pt) => {
            const heightPct = Math.max(4, (pt.cumulativeSavings / maxCumulative) * 100);
            const isPaidBack = pt.netPosition >= 0;
            const isHovered = hoveredYear === pt.year;

            return (
              <button
                key={pt.year}
                type="button"
                onMouseEnter={() => setHoveredYear(pt.year)}
                onFocus={() => setHoveredYear(pt.year)}
                onClick={() => setHoveredYear(pt.year)}
                aria-label={`Year ${pt.year}: cumulative savings ${formatInr(pt.cumulativeSavings)}`}
                className="group relative flex h-full flex-1 items-end focus:outline-none"
              >
                <div
                  className={`w-full rounded-t-md transition-all duration-200 ${
                    isHovered
                      ? 'bg-[#F59E0B]'
                      : isPaidBack
                        ? 'bg-[#16A34A] group-hover:bg-[#0B3D2E]'
                        : 'bg-[#0B3D2E]/45 group-hover:bg-[#0B3D2E]'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </button>
            );
          })}
        </div>

        {/* X-Axis Labels */}
        <div className="mt-2 flex justify-between text-[11px] font-semibold text-slate-400">
          <span>Yr 1</span>
          <span>Yr 5</span>
          <span>Yr 10</span>
          <span>Yr 15</span>
          <span>Yr 20</span>
          <span>Yr 25</span>
        </div>
      </div>

      <p className="mt-4 text-xs text-slate-500">
        Projected 25-year clean energy output:{' '}
        <span className="font-bold text-[#0F172A]">
          {Math.round(yearlyGenerationKwh * 23.5).toLocaleString('en-IN')} kWh
        </span>{' '}
        • Hover or tap any bar to inspect year-by-year returns.
      </p>
    </div>
  );
}
