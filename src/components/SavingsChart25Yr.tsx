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
    <div className="rounded-[28px] border border-[#7657F6]/15 bg-white p-6 shadow-[0_20px_55px_-20px_rgba(118,87,246,0.16)] sm:p-7">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-lg font-extrabold text-[#17152D]">
            Interactive 25-Year Savings Projection
          </h3>
          <p className="text-xs text-[#77748A]">
            Accounts for {cfg.degradationPct}%/yr degradation &amp; {cfg.tariffEscalationPct}%/yr tariff growth
          </p>
        </div>
        {breakEvenYear && (
          <span className="inline-flex items-center self-start rounded-full bg-[#32BFA0]/15 px-3.5 py-1 text-xs font-extrabold text-[#32BFA0]">
            Break-even in Year {breakEvenYear}
          </span>
        )}
      </div>

      {/* Hover readout */}
      <div className="mt-5 grid grid-cols-3 gap-3 rounded-2xl bg-[#F7F4FF] p-3.5 text-xs">
        <div>
          <p className="text-[#77748A]">Selected Year</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#17152D]">
            Year {activePoint.year}
          </p>
        </div>
        <div>
          <p className="text-[#77748A]">Cumulative Savings</p>
          <p className="mt-0.5 text-sm font-extrabold text-[#5336C9]">
            {formatInr(activePoint.cumulativeSavings)}
          </p>
        </div>
        <div>
          <p className="text-[#77748A]">Net Profit</p>
          <p
            className={`mt-0.5 text-sm font-extrabold ${
              activePoint.netPosition >= 0 ? 'text-[#32BFA0]' : 'text-[#FF7D91]'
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
          {netCostInr > 0 && netCostInr < maxCumulative && (
            <div
              className="pointer-events-none absolute inset-x-0 border-t-2 border-dashed border-[#FF7D91] z-10"
              style={{ bottom: `${(netCostInr / maxCumulative) * 100}%` }}
            >
              <span className="absolute right-0 -top-5 rounded-full bg-[#FFE0D2] px-2 py-0.5 text-[10px] font-bold text-[#17152D]">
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
                  className={`w-full rounded-t-lg transition-all duration-200 ${
                    isHovered
                      ? 'bg-[#FF7D91]'
                      : isPaidBack
                        ? 'bg-gradient-to-t from-[#5336C9] to-[#7657F6]'
                        : 'bg-[#BFE8FF] group-hover:bg-[#7657F6]/60'
                  }`}
                  style={{ height: `${heightPct}%` }}
                />
              </button>
            );
          })}
        </div>

        <div className="mt-2 flex justify-between text-[11px] font-semibold text-[#77748A]">
          <span>Yr 1</span>
          <span>Yr 5</span>
          <span>Yr 10</span>
          <span>Yr 15</span>
          <span>Yr 20</span>
          <span>Yr 25</span>
        </div>
      </div>

      <p className="mt-4 text-xs text-[#77748A]">
        Projected 25-year clean output:{' '}
        <span className="font-bold text-[#17152D]">
          {Math.round(yearlyGenerationKwh * 23.5).toLocaleString('en-IN')} kWh
        </span>{' '}
        • Hover or tap any bar to inspect yearly returns.
      </p>
    </div>
  );
}
