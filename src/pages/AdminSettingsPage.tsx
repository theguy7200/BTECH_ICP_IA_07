import React, { useState } from 'react';
import { Clock, History, RotateCcw, Save, ShieldCheck } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import {
  DEFAULT_PLATFORM_SETTINGS,
  getAdminSession,
  getPlatformSettings,
  savePlatformSettings,
} from '../store/adminStore';
import type { SolarPlatformSettings } from '../types/solar';

export function AdminSettingsPage() {
  const { showToast } = useToast();
  const session = getAdminSession();

  const [settings, setSettings] = useState<SolarPlatformSettings>(() =>
    getPlatformSettings()
  );
  const [changeNote, setChangeNote] = useState('');

  const handleCityTariff = (
    city: keyof SolarPlatformSettings['cityTariffs'],
    value: number
  ) => {
    setSettings((prev) => ({
      ...prev,
      cityTariffs: {
        ...prev.cityTariffs,
        [city]: Math.max(1, value),
      },
    }));
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const summary =
      changeNote.trim() ||
      `Updated tariff/EPC parameters (Cost ₹${settings.costPerKw.toLocaleString('en-IN')}/kW, ${settings.panelWatt}W panel, ${settings.generationPerKwPerDay} u/kW/day).`;

    const saved = savePlatformSettings(
      settings,
      `${session?.name ?? 'Admin'} (${session?.role ?? 'Admin'})`,
      summary
    );
    setSettings(saved);
    setChangeNote('');
    showToast({
      type: 'success',
      title: 'Solar Settings Saved!',
      description: 'Calculator & 25-year projections now use the updated parameters.',
    });
  };

  const handleReset = () => {
    const saved = savePlatformSettings(
      { ...DEFAULT_PLATFORM_SETTINGS, history: settings.history },
      `${session?.name ?? 'Admin'} (${session?.role ?? 'Admin'})`,
      'Restored default exam scenario calculation settings.'
    );
    setSettings(saved);
    showToast({
      type: 'info',
      title: 'Restored default settings',
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">
            Solar Calculation &amp; Pricing Settings
          </h1>
          <p className="text-xs text-slate-500">
            Changes saved here apply immediately to the public <code className="font-mono">/solar-calculator</code>.
          </p>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock className="h-3.5 w-3.5 text-[#0B3D2E]" />
          <span>
            Last updated:{' '}
            <strong className="text-[#0F172A]">
              {new Date(settings.lastUpdatedAt).toLocaleString('en-IN')}
            </strong>{' '}
            by {settings.lastUpdatedBy}
          </span>
        </div>
      </div>

      <form onSubmit={handleSave} className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-8 space-y-6">
          {/* City Tariffs */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-[#0F172A]">
              Electricity Tariff by City (₹ / kWh)
            </h2>
            <p className="text-xs text-slate-500">
              Used as the default utility tariff when a customer selects a city in the calculator.
            </p>
            <div className="mt-4 grid gap-4 sm:grid-cols-5">
              {(Object.keys(settings.cityTariffs) as (keyof SolarPlatformSettings['cityTariffs'])[]).map(
                (city) => (
                  <label key={city} className="block text-xs">
                    <span className="font-bold text-slate-600">{city}</span>
                    <input
                      type="number"
                      step="0.1"
                      min="1"
                      value={settings.cityTariffs[city]}
                      onChange={(e) => handleCityTariff(city, Number(e.target.value))}
                      className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold text-[#0F172A] outline-none focus:border-[#0B3D2E]"
                    />
                  </label>
                )
              )}
            </div>
          </div>

          {/* Technical & Cost Parameters */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-[#0F172A]">
              Engineering, Cost &amp; Yield Defaults
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 text-xs">
              <label className="block">
                <span className="font-bold text-slate-600">Generation (units/kW/day)</span>
                <input
                  type="number"
                  step="0.1"
                  min="1"
                  value={settings.generationPerKwPerDay}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      generationPerKwPerDay: Number(e.target.value) || 4,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Install Cost (₹ / kW)</span>
                <input
                  type="number"
                  step="500"
                  min="25000"
                  value={settings.costPerKw}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      costPerKw: Number(e.target.value) || 55000,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Grid Export Rate (₹/unit)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  value={settings.exportRate}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      exportRate: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Panel Wattage (W)</span>
                <input
                  type="number"
                  step="5"
                  min="300"
                  value={settings.panelWatt}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      panelWatt: Number(e.target.value) || 540,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Panel Area (m²)</span>
                <input
                  type="number"
                  step="0.1"
                  min="1.5"
                  value={settings.panelFootprintSqM}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      panelFootprintSqM: Number(e.target.value) || 2.6,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Usable Roof Factor (0.1–1)</span>
                <input
                  type="number"
                  step="0.05"
                  min="0.2"
                  max="1"
                  value={settings.usableFactor}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      usableFactor: Math.min(1, Math.max(0.2, Number(e.target.value) || 0.75)),
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Annual Degradation (%)</span>
                <input
                  type="number"
                  step="0.1"
                  min="0"
                  max="3"
                  value={settings.degradationPct}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      degradationPct: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>

              <label className="block">
                <span className="font-bold text-slate-600">Tariff Escalation (%/yr)</span>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max="12"
                  value={settings.tariffEscalationPct}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      tariffEscalationPct: Number(e.target.value) || 0,
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>
            </div>
          </div>

          {/* Subsidy Slabs */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h2 className="text-base font-bold text-[#0F172A]">
              PM Surya Ghar Residential Subsidy Slabs (₹)
            </h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-3 text-xs">
              <label className="block">
                <span className="font-bold text-slate-600">1 kW Subsidy (₹)</span>
                <input
                  type="number"
                  step="1000"
                  value={settings.subsidySlabs.kw1}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      subsidySlabs: { ...s.subsidySlabs, kw1: Number(e.target.value) || 0 },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>
              <label className="block">
                <span className="font-bold text-slate-600">2 kW Subsidy (₹)</span>
                <input
                  type="number"
                  step="1000"
                  value={settings.subsidySlabs.kw2}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      subsidySlabs: { ...s.subsidySlabs, kw2: Number(e.target.value) || 0 },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>
              <label className="block">
                <span className="font-bold text-slate-600">3 kW &amp; Above Cap (₹)</span>
                <input
                  type="number"
                  step="1000"
                  value={settings.subsidySlabs.kw3Plus}
                  onChange={(e) =>
                    setSettings((s) => ({
                      ...s,
                      subsidySlabs: { ...s.subsidySlabs, kw3Plus: Number(e.target.value) || 0 },
                    }))
                  }
                  className="mt-1.5 w-full rounded-xl border border-slate-200 px-3 py-2 font-bold"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Right Save & Change History */}
        <div className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs space-y-4">
            <div className="flex items-center gap-2 text-xs font-bold text-[#0B3D2E]">
              <ShieldCheck className="h-4 w-4 text-[#16A34A]" />
              Publish Configuration
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold text-slate-500">
                Change Reason (Optional)
              </label>
              <input
                type="text"
                value={changeNote}
                onChange={(e) => setChangeNote(e.target.value)}
                placeholder="e.g. Updated Q4 Mathura tariff"
                className="w-full rounded-xl border border-slate-200 px-3 py-2 text-xs outline-none focus:border-[#0B3D2E]"
              />
            </div>

            <button
              type="submit"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#0B3D2E] px-4 py-3 text-xs font-bold text-white hover:bg-[#14533F]"
            >
              <Save className="h-4 w-4 text-[#F59E0B]" />
              Save Settings
            </button>

            <button
              type="button"
              onClick={handleReset}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Restore Exam Defaults
            </button>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
            <h3 className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
              <History className="h-4 w-4 text-[#F59E0B]" />
              Change History
            </h3>
            <div className="mt-4 space-y-3 max-h-80 overflow-y-auto">
              {settings.history.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-100 bg-slate-50 p-3 text-xs"
                >
                  <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                    <span className="text-[#0B3D2E]">{item.actor}</span>
                    <span>{new Date(item.timestamp).toLocaleString('en-IN')}</span>
                  </div>
                  <p className="mt-1 text-slate-700">{item.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
