import { useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  ChevronDown,
  Download,
  FileCheck2,
  Leaf,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Zap,
} from 'lucide-react';
import { ConsultationModal } from '../components/ConsultationModal';
import { RoofMapper } from '../components/RoofMapper';
import { SavingsChart25Yr } from '../components/SavingsChart25Yr';
import { useToast } from '../components/ToastContext';
import { getPlatformSettings } from '../store/adminStore';
import {
  calculateDetailedSolarPlan,
  formatInr,
  type CalculatorCity,
  type CalculatorSettings,
} from '../store/leadStore';
import type { PropertyCategory, SolarQuoteSummary, SurveyBooking } from '../types/solar';

const CITY_OPTIONS: CalculatorCity[] = ['Mathura', 'Delhi', 'Agra', 'Lucknow', 'Other'];

function useAnimatedValue(target: number, durationMs = 340) {
  const [display, setDisplay] = useState(target);
  useEffect(() => {
    const start = display;
    const diff = target - start;
    if (Math.abs(diff) < 0.01) {
      setDisplay(target);
      return;
    }
    const startTime = performance.now();
    let frameId = 0;
    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / durationMs);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(start + diff * eased);
      if (progress < 1) frameId = requestAnimationFrame(tick);
    };
    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [target]);
  return display;
}

export function SolarCalculatorPage() {
  const { showToast } = useToast();
  const [platformSettings] = useState(() => getPlatformSettings());

  const [city, setCity] = useState<CalculatorCity>('Mathura');
  const [customCity, setCustomCity] = useState('Jaipur');
  const [propertyType, setPropertyType] = useState<PropertyCategory>('residential');
  const [inputMode, setInputMode] = useState<'bill' | 'units'>('bill');
  const [monthlyBill, setMonthlyBill] = useState<number>(3000);
  const [monthlyUnitsInput, setMonthlyUnitsInput] = useState<number>(
    Math.round(3000 / Math.max(1, platformSettings.cityTariffs.Mathura))
  );
  const [roofAreaSqM, setRoofAreaSqM] = useState<number>(60);
  const [roofType, setRoofType] = useState<SurveyBooking['roofType']>('RCC Flat Roof');
  const [mapperKey, setMapperKey] = useState(0);

  const [assumptionsOpen, setAssumptionsOpen] = useState(false);
  const [settings, setSettings] = useState<CalculatorSettings>(() => ({
    tariff: platformSettings.cityTariffs.Mathura,
    generationPerKwPerDay: platformSettings.generationPerKwPerDay,
    panelWatt: platformSettings.panelWatt,
    panelFootprintSqM: platformSettings.panelFootprintSqM,
    usableFactor: platformSettings.usableFactor,
    costPerKw: platformSettings.costPerKw,
    exportRate: platformSettings.exportRate,
    residentialMaxSubsidy: platformSettings.subsidySlabs.kw3Plus,
    subsidyKw1: platformSettings.subsidySlabs.kw1,
    subsidyKw2: platformSettings.subsidySlabs.kw2,
    degradationPct: platformSettings.degradationPct,
    tariffEscalationPct: platformSettings.tariffEscalationPct,
  }));

  const [modalOpen, setModalOpen] = useState(false);

  const effectiveCity = city === 'Other' ? customCity.trim() || 'Other City' : city;
  const effectiveMonthlyBill =
    inputMode === 'bill' ? monthlyBill : Math.round(monthlyUnitsInput * settings.tariff);

  const result = useMemo(
    () =>
      calculateDetailedSolarPlan({
        monthlyBillInr: effectiveMonthlyBill,
        propertyType,
        roofAreaSqM,
        settings,
      }),
    [effectiveMonthlyBill, propertyType, roofAreaSqM, settings]
  );

  // Smoothly animated fintech numbers
  const animNetCost = useAnimatedValue(result.netCostInr);
  const animYearlySavings = useAnimatedValue(result.yearlySavingsInr);
  const animSystemCost = useAnimatedValue(result.systemCostInr);

  const quoteSummary: SolarQuoteSummary = useMemo(
    () => ({
      monthlyBillInr: result.monthlyBillInr,
      city: effectiveCity,
      propertyType,
      roofAreaSqFt: result.roofAreaSqFt,
      roofAreaSqM: result.roofAreaSqM,
      usableRoofSqM: result.roofUsableSqM,
      recommendedKw: result.requiredKw,
      actualSystemKw: result.systemKw,
      panelsCount: result.panels,
      estimatedCostInr: result.systemCostInr,
      subsidyInr: result.subsidyInr,
      netCostInr: result.netCostInr,
      monthlySavingsInr: result.monthlySavingsInr,
      annualSavingsInr: result.yearlySavingsInr,
      paybackYears: result.paybackYears,
      lifetimeSavingsInr: result.lifetimeSavingsInr,
      co2OffsetTonsPerYear: result.co2AvoidedTonsPerYear,
    }),
    [result, effectiveCity, propertyType]
  );

  const handleBillChange = (val: number) => {
    const safe = Math.max(0, val);
    setMonthlyBill(safe);
    setMonthlyUnitsInput(Math.round(safe / Math.max(1, settings.tariff)));
  };

  const handleUnitsChange = (units: number) => {
    const safe = Math.max(0, units);
    setMonthlyUnitsInput(safe);
    setMonthlyBill(Math.round(safe * settings.tariff));
  };

  const handleResetDefaults = () => {
    setCity('Mathura');
    setPropertyType('residential');
    setInputMode('bill');
    setMonthlyBill(3000);
    setMonthlyUnitsInput(Math.round(3000 / Math.max(1, platformSettings.cityTariffs.Mathura)));
    setRoofAreaSqM(60);
    setRoofType('RCC Flat Roof');
    setMapperKey((k) => k + 1);
    setSettings({
      tariff: platformSettings.cityTariffs.Mathura,
      generationPerKwPerDay: platformSettings.generationPerKwPerDay,
      panelWatt: platformSettings.panelWatt,
      panelFootprintSqM: platformSettings.panelFootprintSqM,
      usableFactor: platformSettings.usableFactor,
      costPerKw: platformSettings.costPerKw,
      exportRate: platformSettings.exportRate,
      residentialMaxSubsidy: platformSettings.subsidySlabs.kw3Plus,
      subsidyKw1: platformSettings.subsidySlabs.kw1,
      subsidyKw2: platformSettings.subsidySlabs.kw2,
      degradationPct: platformSettings.degradationPct,
      tariffEscalationPct: platformSettings.tariffEscalationPct,
    });
    showToast({
      type: 'info',
      title: 'Reset to default calculator parameters',
      description: 'Restored ₹3,000 bill, ₹7/unit tariff, 60 m² roof, and 540W panels.',
    });
  };

  const handleFitToRoof = () => {
    if (result.maxPanels <= 0) return;
    const maxKw = (result.maxPanels * settings.panelWatt) / 1000;
    const maxMonthlyBill = Math.round(
      maxKw * settings.generationPerKwPerDay * 30 * settings.tariff
    );
    handleBillChange(maxMonthlyBill);
    showToast({
      type: 'info',
      title: `Adjusted target to fit ${result.maxPanels} panels`,
      description: `Matched system output to your ${result.roofUsableSqM} m² usable roof.`,
    });
  };

  const handleDownloadReport = () => {
    const reportHtml = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<title>SuryaGrid Solar Savings Report — ${effectiveCity}</title>
<style>
  body { font-family: system-ui, -apple-system, sans-serif; color: #17152D; background: #FFF9F4; max-width: 780px; margin: 40px auto; padding: 0 20px; line-height: 1.5; }
  .header { background: linear-gradient(135deg, #7657F6, #5336C9); color: #fff; padding: 28px; border-radius: 24px; }
  .badge { display: inline-block; background: #FFE0D2; color: #17152D; font-weight: 700; font-size: 12px; padding: 4px 12px; border-radius: 999px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin: 24px 0; }
  .card { background: #fff; border: 1px solid #EEE9FF; border-radius: 18px; padding: 14px; }
  .label { font-size: 12px; color: #77748A; text-transform: uppercase; font-weight: 700; }
  .val { font-size: 20px; font-weight: 800; color: #5336C9; margin-top: 4px; }
  .disclaimer { background: #EEE9FF; padding: 14px; border-radius: 14px; font-size: 12px; color: #5336C9; }
</style>
</head>
<body>
  <div class="header">
    <span class="badge">SuryaGrid Solar Savings Report</span>
    <h1 style="margin:10px 0 4px;">${result.requiredKw} kW Recommended (${result.systemKw} kW Actual)</h1>
    <p style="margin:0;opacity:0.9;">${effectiveCity} • ${propertyType.toUpperCase()} • ${roofType}</p>
  </div>
  <div class="grid">
    <div class="card"><div class="label">Solar Modules</div><div class="val">${result.panels} × ${settings.panelWatt}W Panels</div></div>
    <div class="card"><div class="label">Roof Area (Usable)</div><div class="val">${result.roofAreaSqM} m² (${result.roofUsableSqM} m² usable)</div></div>
    <div class="card"><div class="label">Gross Installation Cost</div><div class="val">${formatInr(result.systemCostInr)}</div></div>
    <div class="card"><div class="label">Government Subsidy</div><div class="val">${formatInr(result.subsidyInr)}</div></div>
    <div class="card"><div class="label">Final Net Investment</div><div class="val">${formatInr(result.netCostInr)}</div></div>
    <div class="card"><div class="label">Estimated Payback</div><div class="val">${result.paybackYears} Years</div></div>
    <div class="card"><div class="label">Annual Generation</div><div class="val">${result.yearlyGenerationKwh.toLocaleString('en-IN')} kWh/yr</div></div>
    <div class="card"><div class="label">Annual Savings</div><div class="val">${formatInr(result.yearlySavingsInr)}/yr (${formatInr(result.monthlySavingsInr)}/mo)</div></div>
  </div>
  <p><strong>Environmental Impact:</strong> Avoids ~${result.co2AvoidedTonsPerYear} tonnes of CO₂ annually. 25-year projected net savings: ${formatInr(result.lifetimeSavingsInr)}.</p>
  <div class="disclaimer"><strong>Disclaimer:</strong> Estimate — final values, structural design, and subsidy eligibility are confirmed after physical site survey.</div>
</body>
</html>`;

    const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `suryagrid-solar-report-${effectiveCity.toLowerCase().replace(/\s+/g, '-')}.html`;
    link.click();
    URL.revokeObjectURL(url);

    showToast({
      type: 'success',
      title: 'Savings Report downloaded',
      description: `Saved ${result.systemKw} kW (${result.panels} panels) summary for ${effectiveCity}.`,
    });
  };

  // Visual breakdown bar percentages
  const subsidySharePct =
    result.systemCostInr > 0
      ? Math.round((result.subsidyInr / result.systemCostInr) * 100)
      : 0;
  const netSharePct = 100 - subsidySharePct;
  const paybackBarPct = Math.min(100, Math.round((result.paybackYears / 25) * 100));

  return (
    <div className="bg-gradient-to-b from-[#F7F4FF] via-[#FFF9F4] to-[#FFF9F4] py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-[#7657F6]/15 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-4 py-1 text-xs font-bold text-[#5336C9]">
              <Calculator className="h-3.5 w-3.5 text-[#FF7D91]" />
              Roof Mapper &amp; Fintech Solar ROI Engine
            </span>
            <h1 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
              Map Your Roof &amp; Calculate Solar Savings
            </h1>
            <p className="mt-1.5 text-sm text-[#77748A] sm:text-base">
              Draw your rooftop polygon on the left and tune your electricity inputs on the right
              for instant capacity, subsidy, and 25-year ROI projections.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="btn-press inline-flex items-center self-start gap-1.5 rounded-full border border-[#7657F6]/20 bg-white px-4 py-2.5 text-xs font-bold text-[#5336C9] shadow-xs hover:bg-[#EEE9FF]/50"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Reset Demo Defaults
          </button>
        </div>

        {/* TWO MAIN PANELS */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT SIDE — ROOF MAPPER + 25-YR CHART */}
          <div className="lg:col-span-6 space-y-6">
            <RoofMapper
              key={mapperKey}
              city={city}
              roofAreaSqM={roofAreaSqM}
              usableFactor={settings.usableFactor}
              recommendedPanels={result.panels}
              maxPanels={result.maxPanels}
              roofType={roofType}
              onRoofTypeChange={setRoofType}
              onRoofAreaChange={(area) => setRoofAreaSqM(area)}
              onSelectAddressCity={(mappedCity, extraCity) => {
                setCity(mappedCity);
                if (extraCity) setCustomCity(extraCity);
              }}
            />

            <div className="hidden lg:block">
              <SavingsChart25Yr
                netCostInr={result.netCostInr}
                yearlySavingsInr={result.yearlySavingsInr}
                yearlyGenerationKwh={result.yearlyGenerationKwh}
              />
            </div>
          </div>

          {/* RIGHT SIDE — SOLAR CALCULATOR */}
          <div className="lg:col-span-6 space-y-6">
            {/* Inputs Card */}
            <div className="rounded-[28px] border border-[#7657F6]/15 bg-white p-6 shadow-[0_20px_55px_-20px_rgba(118,87,246,0.16)] space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#7657F6]">
                    Step 2 • Consumption &amp; Inputs
                  </span>
                  <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                    Electricity &amp; Property Details
                  </h2>
                </div>
                <span className="rounded-full bg-[#32BFA0]/15 px-3 py-1 text-xs font-extrabold text-[#32BFA0]">
                  Live Sync
                </span>
              </div>

              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-[#77748A]">
                  Property Type
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(['residential', 'commercial', 'industrial'] as PropertyCategory[]).map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPropertyType(type)}
                        className={`btn-press rounded-full border px-3 py-2.5 text-xs font-bold capitalize transition-all ${
                          propertyType === type
                            ? 'border-[#7657F6] bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-sm'
                            : 'border-[#7657F6]/15 bg-[#F7F4FF]/50 text-[#17152D] hover:bg-[#EEE9FF]'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                    City
                  </label>
                  <select
                    value={city}
                    onChange={(e) => {
                      const nextCity = e.target.value as CalculatorCity;
                      setCity(nextCity);
                      const nextTariff = platformSettings.cityTariffs[nextCity] ?? 7;
                      setSettings((prev) => ({ ...prev, tariff: nextTariff }));
                    }}
                    className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2.5 text-sm font-bold text-[#17152D] outline-none focus:border-[#7657F6] focus:bg-white"
                  >
                    {CITY_OPTIONS.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                  {city === 'Other' && (
                    <input
                      type="text"
                      value={customCity}
                      onChange={(e) => setCustomCity(e.target.value)}
                      placeholder="Enter your city name"
                      className="mt-2 w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2 text-xs font-semibold outline-none focus:border-[#7657F6]"
                    />
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#77748A]">
                    Roof Area (m²)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50000}
                    value={roofAreaSqM}
                    onChange={(e) => setRoofAreaSqM(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF]/40 px-3.5 py-2.5 text-sm font-extrabold text-[#17152D] outline-none focus:border-[#7657F6] focus:bg-white"
                  />
                  <p className="mt-1 text-[11px] text-[#77748A]">
                    Synced with Roof Mapper ({result.roofAreaSqFt.toLocaleString('en-IN')} sq ft)
                  </p>
                </div>
              </div>

              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-[#77748A]">
                    {inputMode === 'bill'
                      ? 'Monthly Electricity Bill (₹)'
                      : 'Monthly Consumption (Units / kWh)'}
                  </label>
                  <div className="inline-flex rounded-full border border-[#7657F6]/15 bg-[#F7F4FF] p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setInputMode('bill')}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        inputMode === 'bill'
                          ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white'
                          : 'text-[#77748A] hover:text-[#17152D]'
                      }`}
                    >
                      Bill (₹)
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputMode('units')}
                      className={`rounded-full px-3 py-1 transition-colors ${
                        inputMode === 'units'
                          ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white'
                          : 'text-[#77748A] hover:text-[#17152D]'
                      }`}
                    >
                      Units (kWh)
                    </button>
                  </div>
                </div>

                {inputMode === 'bill' ? (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min={500}
                        step={100}
                        value={monthlyBill}
                        onChange={(e) => handleBillChange(Number(e.target.value))}
                        className="w-28 sm:w-36 rounded-2xl border border-[#7657F6]/20 bg-[#F7F4FF]/40 px-3 py-2 text-base font-extrabold text-[#5336C9] outline-none focus:border-[#7657F6] focus:bg-white"
                      />
                      <input
                        type="range"
                        min={1000}
                        max={propertyType === 'residential' ? 30000 : 250000}
                        step={500}
                        value={Math.min(
                          monthlyBill,
                          propertyType === 'residential' ? 30000 : 250000
                        )}
                        onChange={(e) => handleBillChange(Number(e.target.value))}
                        className="flex-1 min-w-0 accent-[#7657F6] cursor-pointer"
                      />
                    </div>
                    <p className="text-xs text-[#77748A]">
                      ≈ <span className="font-bold text-[#17152D]">{result.monthlyUnits}</span>{' '}
                      units/month at ₹{settings.tariff}/unit tariff
                    </p>
                  </div>
                ) : (
                  <div className="mt-2.5 space-y-2">
                    <div className="flex items-center gap-3">
                      <input
                        type="number"
                        min={50}
                        step={10}
                        value={monthlyUnitsInput}
                        onChange={(e) => handleUnitsChange(Number(e.target.value))}
                        className="w-28 sm:w-36 rounded-2xl border border-[#7657F6]/20 bg-[#F7F4FF]/40 px-3 py-2 text-base font-extrabold text-[#5336C9] outline-none focus:border-[#7657F6] focus:bg-white"
                      />
                      <input
                        type="range"
                        min={100}
                        max={propertyType === 'residential' ? 4000 : 30000}
                        step={25}
                        value={Math.min(
                          monthlyUnitsInput,
                          propertyType === 'residential' ? 4000 : 30000
                        )}
                        onChange={(e) => handleUnitsChange(Number(e.target.value))}
                        className="flex-1 min-w-0 accent-[#FF7D91] cursor-pointer"
                      />
                    </div>
                    <p className="text-xs text-[#77748A]">
                      ≈{' '}
                      <span className="font-bold text-[#17152D]">
                        {formatInr(effectiveMonthlyBill)}
                      </span>{' '}
                      monthly electricity bill
                    </p>
                  </div>
                )}
              </div>

              {/* Expandable Assumptions */}
              <div className="border-t border-[#EEE9FF] pt-3">
                <button
                  type="button"
                  onClick={() => setAssumptionsOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-xs font-bold text-[#5336C9]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#FF7D91]" />
                    Assumptions &amp; Calculation Parameters
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      assumptionsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {assumptionsOpen && (
                  <div className="mt-4 grid gap-3 rounded-2xl bg-[#F7F4FF] p-4 sm:grid-cols-2 text-xs">
                    <label className="block">
                      <span className="font-semibold text-[#77748A]">Grid Tariff (₹/unit)</span>
                      <input
                        type="number"
                        step={0.5}
                        min={1}
                        value={settings.tariff}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, tariff: Number(e.target.value) || 7 }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#7657F6]/15 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-[#77748A]">Export Rate (₹/unit)</span>
                      <input
                        type="number"
                        step={0.5}
                        min={0}
                        value={settings.exportRate}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, exportRate: Number(e.target.value) || 0 }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#7657F6]/15 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-[#77748A]">Yield (units/kW/day)</span>
                      <input
                        type="number"
                        step={0.2}
                        min={1}
                        value={settings.generationPerKwPerDay}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            generationPerKwPerDay: Number(e.target.value) || 4,
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#7657F6]/15 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-[#77748A]">Panel Wattage (W)</span>
                      <input
                        type="number"
                        step={10}
                        min={300}
                        value={settings.panelWatt}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, panelWatt: Number(e.target.value) || 540 }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#7657F6]/15 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-[#77748A]">Install Cost (₹/kW)</span>
                      <input
                        type="number"
                        step={1000}
                        min={30000}
                        value={settings.costPerKw}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, costPerKw: Number(e.target.value) || 55000 }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#7657F6]/15 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-[#77748A]">Panel Footprint (m²)</span>
                      <input
                        type="number"
                        step={0.1}
                        min={1.5}
                        value={settings.panelFootprintSqM}
                        onChange={(e) =>
                          setSettings((s) => ({
                            ...s,
                            panelFootprintSqM: Number(e.target.value) || 2.6,
                          }))
                        }
                        className="mt-1 w-full rounded-xl border border-[#7657F6]/15 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Roof Capacity Warning */}
            {result.roofExceedsCapacity && (
              <div className="rounded-[22px] border border-[#FFB454] bg-[#FFE0D2]/65 p-4 text-xs text-[#17152D] shadow-sm">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#FF7D91]" />
                  <div className="flex-1 space-y-2">
                    <p className="font-extrabold">Roof Space Constraint Detected</p>
                    <p className="leading-relaxed">
                      Your usable roof ({result.roofUsableSqM} m²) supports up to{' '}
                      <span className="font-bold">{result.maxPanels} panels</span> (
                      {((result.maxPanels * settings.panelWatt) / 1000).toFixed(2)} kW), while your
                      bill recommends <span className="font-bold">{result.panels} panels</span>.
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {result.maxPanels > 0 && (
                        <button
                          type="button"
                          onClick={handleFitToRoof}
                          className="btn-press rounded-full bg-[#17152D] px-3.5 py-1.5 font-bold text-white hover:bg-[#5336C9]"
                        >
                          Size to {result.maxPanels} Panels
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setRoofType('Elevated Pergola')}
                        className="btn-press rounded-full border border-[#17152D]/20 bg-white px-3.5 py-1.5 font-bold text-[#17152D] hover:bg-[#F7F4FF]"
                      >
                        Switch to Elevated Pergola
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* FINTECH RESULTS DASHBOARD */}
            <div className="rounded-[28px] border border-[#7657F6]/20 bg-white p-6 shadow-[0_24px_65px_-20px_rgba(83,54,201,0.22)] sm:p-7 space-y-5">
              {/* Top Gradient Summary Banner */}
              <div className="rounded-[22px] bg-gradient-to-r from-[#7657F6] via-[#5336C9] to-[#17152D] p-5 text-white">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-[#BFE8FF]">
                      Recommended Solar System
                    </p>
                    <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                      <span className="font-display text-4xl font-extrabold tracking-tight">
                        {result.requiredKw} kW
                      </span>
                      <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#FFE0D2]">
                        {result.panels} × {settings.panelWatt}W = {result.systemKw} kW DC
                      </span>
                    </div>
                  </div>

                  <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-right backdrop-blur">
                    <p className="text-[11px] text-[#EEE9FF]/80">Payback Period</p>
                    <p className="font-display text-xl font-extrabold text-[#BFE8FF]">
                      ~{result.paybackYears} Years
                    </p>
                  </div>
                </div>
              </div>

              {/* Colorful Metric Cards */}
              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-[#EEE9FF]/75 p-4">
                  <p className="text-[11px] font-bold uppercase text-[#77748A]">
                    Installation Cost
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#17152D]">
                    {formatInr(animSystemCost)}
                  </p>
                </div>
                <div className="rounded-2xl bg-[#FFE0D2]/75 p-4">
                  <p className="text-[11px] font-bold uppercase text-[#77748A]">
                    {propertyType === 'residential' ? 'Govt. Subsidy' : 'Residential Subsidy'}
                  </p>
                  <p className="mt-1 font-display text-lg font-extrabold text-[#FF7D91]">
                    {result.subsidyInr > 0
                      ? `- ${formatInr(result.subsidyInr)}`
                      : '₹0 (Commercial)'}
                  </p>
                </div>
                <div className="rounded-2xl border border-[#7657F6]/25 bg-[#BFE8FF]/45 p-4">
                  <p className="text-[11px] font-bold uppercase text-[#5336C9]">Final Net Cost</p>
                  <p className="mt-1 font-display text-xl font-extrabold text-[#5336C9]">
                    {formatInr(animNetCost)}
                  </p>
                </div>
              </div>

              {/* Visual Cost Breakdown Bar */}
              <div className="rounded-2xl bg-[#F7F4FF] p-4 space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-[#17152D]">Investment vs Subsidy Breakdown</span>
                  <span className="text-[#5336C9]">
                    {subsidySharePct > 0 ? `${subsidySharePct}% covered by subsidy` : '100% Capex'}
                  </span>
                </div>
                <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-white">
                  <div
                    className="h-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] transition-all duration-500"
                    style={{ width: `${netSharePct}%` }}
                  />
                  {subsidySharePct > 0 && (
                    <div
                      className="h-full bg-gradient-to-r from-[#FF7D91] to-[#FFB454] transition-all duration-500"
                      style={{ width: `${subsidySharePct}%` }}
                    />
                  )}
                </div>
                <div className="flex justify-between text-[11px] font-semibold text-[#77748A]">
                  <span>Net Customer Share ({netSharePct}%)</span>
                  {subsidySharePct > 0 && <span>Govt. DBT Subsidy ({subsidySharePct}%)</span>}
                </div>
              </div>

              {/* Savings & CO2 */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#32BFA0]/25 bg-[#32BFA0]/10 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#17152D]">
                    <Sun className="h-4 w-4 text-[#FFB454]" />
                    Monthly &amp; Yearly Savings
                  </div>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#32BFA0]">
                    {formatInr(animYearlySavings)}
                    <span className="text-xs font-semibold text-[#77748A]"> / yr</span>
                  </p>
                  <p className="text-xs text-[#77748A]">
                    {formatInr(result.monthlySavingsInr)}/mo •{' '}
                    {result.yearlyGenerationKwh.toLocaleString('en-IN')} units/yr
                  </p>
                </div>

                <div className="rounded-2xl border border-[#7657F6]/15 bg-[#F7F4FF] p-4">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-[#17152D]">
                    <Leaf className="h-4 w-4 text-[#32BFA0]" />
                    CO₂ Emissions Avoided
                  </div>
                  <p className="mt-1 font-display text-2xl font-extrabold text-[#5336C9]">
                    {result.co2AvoidedTonsPerYear} Tons
                    <span className="text-xs font-semibold text-[#77748A]"> / yr</span>
                  </p>
                  <p className="text-xs text-[#77748A]">
                    ≈ {Math.round(result.co2AvoidedTonsPerYear * 45)} trees planted/year
                  </p>
                </div>
              </div>

              {/* Payback Period Visualization */}
              <div className="rounded-2xl border border-[#7657F6]/12 bg-white p-4 space-y-2">
                <div className="flex items-center justify-between text-xs font-bold">
                  <span className="text-[#17152D]">25-Year Payback &amp; Free Power Horizon</span>
                  <span className="text-[#32BFA0]">
                    ~{Math.max(0, 25 - result.paybackYears).toFixed(1)} yrs pure profit
                  </span>
                </div>
                <div className="relative h-3 w-full overflow-hidden rounded-full bg-[#32BFA0]/25">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF7D91] to-[#7657F6] transition-all duration-500"
                    style={{ width: `${paybackBarPct}%` }}
                  />
                </div>
                <div className="flex justify-between text-[11px] text-[#77748A]">
                  <span>Yr 0</span>
                  <span className="font-bold text-[#5336C9]">
                    Payback (~Yr {result.paybackYears})
                  </span>
                  <span>Yr 25</span>
                </div>
              </div>

              {/* Energy Split */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#17152D] px-4 py-3 text-xs text-[#EEE9FF]">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#FFB454]" />
                  Self-Consumed: <strong>{result.selfConsumedKwh.toLocaleString('en-IN')}</strong> u/yr
                </span>
                <span>
                  Grid Export (@₹{settings.exportRate}/u):{' '}
                  <strong>{result.exportedKwh.toLocaleString('en-IN')}</strong> u/yr
                </span>
              </div>

              {/* CTAs */}
              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="btn-press flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_14px_30px_-10px_rgba(118,87,246,0.55)] hover:brightness-110"
                >
                  <Sparkles className="h-4 w-4 text-[#FFE0D2]" />
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-[#7657F6]/20 bg-[#F7F4FF] px-5 py-3.5 text-sm font-bold text-[#5336C9] hover:bg-[#EEE9FF]"
                >
                  <Download className="h-4 w-4" />
                  Download Report
                </button>
              </div>

              <p className="flex items-center justify-center gap-1.5 text-center text-[11px] font-medium text-[#77748A]">
                <ShieldCheck className="h-3.5 w-3.5 text-[#7657F6]" />
                Estimate — final values, structural design &amp; subsidy after physical site survey.
              </p>
            </div>

            <div className="lg:hidden">
              <SavingsChart25Yr
                netCostInr={result.netCostInr}
                yearlySavingsInr={result.yearlySavingsInr}
                yearlyGenerationKwh={result.yearlyGenerationKwh}
              />
            </div>

            <div className="flex items-center justify-between rounded-[22px] border border-[#7657F6]/15 bg-white px-5 py-3.5 text-xs text-[#77748A]">
              <span className="flex items-center gap-2 font-semibold">
                <FileCheck2 className="h-4 w-4 text-[#32BFA0]" />
                25-Year Cumulative Net Profit:{' '}
                <strong className="text-[#5336C9]">{formatInr(result.lifetimeSavingsInr)}</strong>
              </span>
              <span className="hidden sm:inline font-medium">
                Max Roof Fit: {result.maxPanels} panels
              </span>
            </div>
          </div>
        </div>
      </div>

      <ConsultationModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        defaultCity={effectiveCity}
        defaultPropertyType={propertyType}
        defaultRoofType={roofType}
        quoteSummary={quoteSummary}
      />
    </div>
  );
}
