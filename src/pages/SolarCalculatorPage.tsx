import { useMemo, useState } from 'react';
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
  DEFAULT_CALCULATOR_SETTINGS,
  formatInr,
  type CalculatorCity,
  type CalculatorSettings,
} from '../store/leadStore';
import type { PropertyCategory, SolarQuoteSummary, SurveyBooking } from '../types/solar';

const CITY_OPTIONS: CalculatorCity[] = ['Mathura', 'Delhi', 'Agra', 'Lucknow', 'Other'];

export function SolarCalculatorPage() {
  const { showToast } = useToast();
  const [platformSettings] = useState(() => getPlatformSettings());

  // Primary inputs initialized to the sample exam scenario & saved Admin Settings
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

  // Expandable assumptions initialized from saved Admin Settings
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

  // Consultation + Booking Modal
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
    setMonthlyUnitsInput(Math.round(3000 / DEFAULT_CALCULATOR_SETTINGS.tariff));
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
  body { font-family: system-ui, -apple-system, sans-serif; color: #0F172A; max-width: 780px; margin: 40px auto; padding: 0 20px; line-height: 1.5; }
  .header { background: #0B3D2E; color: #fff; padding: 28px; border-radius: 16px; }
  .badge { display: inline-block; background: #F59E0B; color: #0F172A; font-weight: 700; font-size: 12px; padding: 4px 10px; border-radius: 999px; }
  .grid { display: grid; grid-template-columns: repeat(2, 1fr); gap: 14px; margin: 24px 0; }
  .card { border: 1px solid #E2E8F0; border-radius: 12px; padding: 14px; }
  .label { font-size: 12px; color: #64748B; text-transform: uppercase; font-weight: 700; }
  .val { font-size: 20px; font-weight: 800; color: #0B3D2E; margin-top: 4px; }
  .disclaimer { background: #E0F2FE; padding: 14px; border-radius: 10px; font-size: 12px; color: #0B3D2E; }
</style>
</head>
<body>
  <div class="header">
    <span class="badge">SuryaGrid Solar Savings Report</span>
    <h1 style="margin:10px 0 4px;">${result.requiredKw} kW Recommended (${result.systemKw} kW Actual)</h1>
    <p style="margin:0;opacity:0.85;">${effectiveCity} • ${propertyType.toUpperCase()} • ${roofType}</p>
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

  return (
    <div className="bg-slate-50/70 py-10 sm:py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Page Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold text-[#0B3D2E]">
              <Calculator className="h-3.5 w-3.5 text-[#F59E0B]" />
              Roof Mapper &amp; Solar Savings Engine
            </span>
            <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Map Your Roof &amp; Calculate Solar Savings
            </h1>
            <p className="mt-1.5 text-sm text-slate-600 sm:text-base">
              Draw your rooftop polygon on the left and tune your monthly electricity bill on the
              right for instant capacity, subsidy, and 25-year ROI projections.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetDefaults}
            className="inline-flex items-center self-start gap-1.5 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm hover:bg-slate-50"
          >
            <RotateCcw className="h-3.5 w-3.5 text-[#0B3D2E]" />
            Reset Demo Defaults
          </button>
        </div>

        {/* TWO MAIN PANELS */}
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          {/* LEFT SIDE — ROOF MAPPER */}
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

            {/* 25-Year Savings Interactive Chart (Desktop stays cleanly visible below map) */}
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
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-5">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-[#0B3D2E]">
                    Step 2 • Consumption &amp; System Inputs
                  </span>
                  <h2 className="text-lg font-extrabold text-[#0F172A]">
                    Electricity &amp; Property Details
                  </h2>
                </div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-[#16A34A]">
                  Live Updates
                </span>
              </div>

              {/* Property Type */}
              <div>
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Property Type
                </label>
                <div className="mt-2 grid grid-cols-3 gap-2">
                  {(['residential', 'commercial', 'industrial'] as PropertyCategory[]).map(
                    (type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPropertyType(type)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold capitalize transition-all ${
                          propertyType === type
                            ? 'border-[#0B3D2E] bg-[#0B3D2E] text-white shadow-sm'
                            : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {type}
                      </button>
                    )
                  )}
                </div>
              </div>

              {/* City + Roof Area Manual Override */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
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
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm font-semibold outline-none focus:border-[#0B3D2E]"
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
                      className="mt-2 w-full rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold outline-none focus:border-[#0B3D2E]"
                    />
                  )}
                </div>

                <div>
                  <label className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-500">
                    Roof Area (m²)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={50000}
                    value={roofAreaSqM}
                    onChange={(e) => setRoofAreaSqM(Math.max(0, Number(e.target.value)))}
                    className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-bold text-[#0F172A] outline-none focus:border-[#0B3D2E]"
                  />
                  <p className="mt-1 text-[11px] text-slate-500">
                    Synced with Roof Mapper ({result.roofAreaSqFt.toLocaleString('en-IN')} sq ft)
                  </p>
                </div>
              </div>

              {/* Monthly Bill OR Monthly Units */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    {inputMode === 'bill'
                      ? 'Monthly Electricity Bill (₹)'
                      : 'Monthly Consumption (Units / kWh)'}
                  </label>
                  <div className="inline-flex rounded-lg border border-slate-200 bg-slate-50 p-0.5 text-[11px] font-bold">
                    <button
                      type="button"
                      onClick={() => setInputMode('bill')}
                      className={`rounded-md px-2.5 py-1 ${
                        inputMode === 'bill'
                          ? 'bg-[#0B3D2E] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
                      }`}
                    >
                      Bill (₹)
                    </button>
                    <button
                      type="button"
                      onClick={() => setInputMode('units')}
                      className={`rounded-md px-2.5 py-1 ${
                        inputMode === 'units'
                          ? 'bg-[#0B3D2E] text-white'
                          : 'text-slate-600 hover:text-[#0F172A]'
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
                        className="w-28 sm:w-36 rounded-xl border border-slate-200 px-3 py-2 text-base font-extrabold text-[#0B3D2E] outline-none focus:border-[#0B3D2E]"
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
                        className="flex-1 min-w-0 accent-[#0B3D2E] cursor-pointer"
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      ≈ <span className="font-bold text-[#0F172A]">{result.monthlyUnits}</span>{' '}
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
                        className="w-36 rounded-xl border border-slate-200 px-3.5 py-2 text-base font-extrabold text-[#0B3D2E] outline-none focus:border-[#0B3D2E]"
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
                        className="flex-1 accent-[#F59E0B] cursor-pointer"
                      />
                    </div>
                    <p className="text-xs text-slate-500">
                      ≈ <span className="font-bold text-[#0F172A]">{formatInr(effectiveMonthlyBill)}</span>{' '}
                      monthly electricity bill
                    </p>
                  </div>
                )}
              </div>

              {/* Expandable Assumptions Accordion */}
              <div className="border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => setAssumptionsOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between text-xs font-bold text-[#0B3D2E]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-[#F59E0B]" />
                    Assumptions &amp; Calculation Parameters
                  </span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      assumptionsOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {assumptionsOpen && (
                  <div className="mt-4 grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2 text-xs">
                    <label className="block">
                      <span className="font-semibold text-slate-500">Grid Tariff (₹/unit)</span>
                      <input
                        type="number"
                        step={0.5}
                        min={1}
                        value={settings.tariff}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, tariff: Number(e.target.value) || 7 }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-slate-500">Export Rate (₹/unit)</span>
                      <input
                        type="number"
                        step={0.5}
                        min={0}
                        value={settings.exportRate}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, exportRate: Number(e.target.value) || 0 }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-slate-500">Yield (units/kW/day)</span>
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
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-slate-500">Panel Wattage (W)</span>
                      <input
                        type="number"
                        step={10}
                        min={300}
                        value={settings.panelWatt}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, panelWatt: Number(e.target.value) || 540 }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-slate-500">Install Cost (₹/kW)</span>
                      <input
                        type="number"
                        step={1000}
                        min={30000}
                        value={settings.costPerKw}
                        onChange={(e) =>
                          setSettings((s) => ({ ...s, costPerKw: Number(e.target.value) || 55000 }))
                        }
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                    <label className="block">
                      <span className="font-semibold text-slate-500">Panel Footprint (m²)</span>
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
                        className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 font-bold"
                      />
                    </label>
                  </div>
                )}
              </div>
            </div>

            {/* Roof Capacity Warning Banner */}
            {result.roofExceedsCapacity && (
              <div className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-xs text-amber-950 shadow-sm">
                <div className="flex items-start gap-3">
                  <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#F59E0B]" />
                  <div className="flex-1 space-y-2">
                    <p className="font-extrabold">
                      Roof Space Constraint Detected
                    </p>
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
                          className="rounded-lg bg-[#0B3D2E] px-3 py-1.5 font-bold text-white hover:bg-[#14533F]"
                        >
                          Size to {result.maxPanels} Panels
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setRoofType('Elevated Pergola')}
                        className="rounded-lg border border-amber-400 bg-white px-3 py-1.5 font-bold text-amber-900 hover:bg-amber-100"
                      >
                        Switch to Elevated Pergola
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* RESULTS SUMMARY CARD */}
            <div className="rounded-3xl bg-[#0B3D2E] p-6 text-white shadow-xl sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                    Recommended Solar System
                  </p>
                  <div className="mt-1 flex flex-wrap items-baseline gap-2.5">
                    <span className="text-4xl font-extrabold tracking-tight text-white">
                      {result.requiredKw} kW
                    </span>
                    <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-bold text-[#F59E0B]">
                      {result.panels} × {settings.panelWatt}W = {result.systemKw} kW DC
                    </span>
                  </div>
                </div>

                <div className="rounded-2xl border border-white/15 bg-white/10 px-4 py-2.5 text-right">
                  <p className="text-[11px] text-emerald-100/80">Payback Period</p>
                  <p className="text-xl font-extrabold text-[#F59E0B]">
                    ~{result.paybackYears} Years
                  </p>
                </div>
              </div>

              {/* Cost & Subsidy Grid */}
              <div className="mt-6 grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-emerald-100/80">Installation Cost</p>
                  <p className="mt-1 text-lg font-extrabold">
                    {formatInr(result.systemCostInr)}
                  </p>
                </div>
                <div className="rounded-2xl bg-white/10 p-4">
                  <p className="text-xs text-emerald-100/80">
                    {propertyType === 'residential' ? 'Govt. Subsidy' : 'Residential Subsidy'}
                  </p>
                  <p className="mt-1 text-lg font-extrabold text-[#F59E0B]">
                    {result.subsidyInr > 0 ? `- ${formatInr(result.subsidyInr)}` : '₹0 (Commercial)'}
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4 text-[#0F172A]">
                  <p className="text-xs font-semibold text-slate-500">Final Net Cost</p>
                  <p className="mt-1 text-xl font-extrabold text-[#0B3D2E]">
                    {formatInr(result.netCostInr)}
                  </p>
                </div>
              </div>

              {/* Savings & Environmental Impact */}
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-200">
                    <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
                    Monthly &amp; Yearly Savings
                  </div>
                  <p className="mt-1 text-xl font-extrabold text-white">
                    {formatInr(result.yearlySavingsInr)}
                    <span className="text-xs font-normal text-emerald-100/80"> / yr</span>
                  </p>
                  <p className="text-xs text-emerald-200/80">
                    ({formatInr(result.monthlySavingsInr)}/mo • {result.yearlyGenerationKwh.toLocaleString('en-IN')} units/yr)
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                  <div className="flex items-center gap-1.5 text-xs text-emerald-200">
                    <Leaf className="h-3.5 w-3.5 text-[#16A34A]" />
                    CO₂ Emissions Avoided
                  </div>
                  <p className="mt-1 text-xl font-extrabold text-white">
                    {result.co2AvoidedTonsPerYear} Tons
                    <span className="text-xs font-normal text-emerald-100/80"> / yr</span>
                  </p>
                  <p className="text-xs text-emerald-200/80">
                    ≈ {Math.round(result.co2AvoidedTonsPerYear * 25)} tons over 25 years
                  </p>
                </div>
              </div>

              {/* Energy Split */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-black/20 px-4 py-3 text-xs text-emerald-100">
                <span className="inline-flex items-center gap-1.5">
                  <Zap className="h-3.5 w-3.5 text-[#F59E0B]" />
                  Self-Consumed: <strong>{result.selfConsumedKwh.toLocaleString('en-IN')}</strong> units/yr
                </span>
                <span>
                  Grid Export (@₹{settings.exportRate}/u):{' '}
                  <strong>{result.exportedKwh.toLocaleString('en-IN')}</strong> units/yr
                </span>
              </div>

              {/* CTAs */}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => setModalOpen(true)}
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3.5 text-sm font-extrabold text-[#0F172A] shadow-lg shadow-amber-500/20 transition-all hover:bg-amber-400"
                >
                  <Sparkles className="h-4 w-4" />
                  Get Free Consultation
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={handleDownloadReport}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3.5 text-sm font-bold text-white transition-colors hover:bg-white/20"
                >
                  <Download className="h-4 w-4" />
                  Download Savings Report
                </button>
              </div>

              <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[11px] text-emerald-100/80">
                <ShieldCheck className="h-3.5 w-3.5 text-[#F59E0B]" />
                Estimate — final values, structural design &amp; subsidy after physical site survey.
              </p>
            </div>

            {/* Mobile 25-year chart */}
            <div className="lg:hidden">
              <SavingsChart25Yr
                netCostInr={result.netCostInr}
                yearlySavingsInr={result.yearlySavingsInr}
                yearlyGenerationKwh={result.yearlyGenerationKwh}
              />
            </div>

            {/* Quick Verification Strip */}
            <div className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-5 py-3.5 text-xs text-slate-600">
              <span className="flex items-center gap-2 font-semibold">
                <FileCheck2 className="h-4 w-4 text-[#16A34A]" />
                25-Year Cumulative Net Profit:{' '}
                <strong className="text-[#0B3D2E]">{formatInr(result.lifetimeSavingsInr)}</strong>
              </span>
              <span className="hidden sm:inline font-medium text-slate-400">
                Max Roof Fit: {result.maxPanels} panels
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Lead Capture + Booking Modal */}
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
