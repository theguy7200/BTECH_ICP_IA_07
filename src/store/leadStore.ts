import { INDIAN_CITIES, INITIAL_DEMO_LEADS } from '../data/solarData';
import type {
  CrmStage,
  LeadNote,
  PropertyCategory,
  SolarLead,
  SolarQuoteSummary,
  SurveyBooking,
} from '../types/solar';

const LEADS_STORAGE_KEY = 'suryagrid_leads_v2';
const ADMIN_AUTH_KEY = 'suryagrid_admin_session_v1';

export type CalculatorCity = 'Mathura' | 'Delhi' | 'Agra' | 'Lucknow' | 'Other';

export interface CalculatorSettings {
  tariff: number; // ₹ per unit
  generationPerKwPerDay: number; // units per kW per day
  panelWatt: number; // W
  panelFootprintSqM: number; // m²
  usableFactor: number; // 0.75
  costPerKw: number; // ₹ per kW
  exportRate: number; // ₹ per unit
  residentialMaxSubsidy: number; // ₹78,000
  subsidyKw1?: number;
  subsidyKw2?: number;
  degradationPct?: number;
  tariffEscalationPct?: number;
}

export const DEFAULT_CALCULATOR_SETTINGS: CalculatorSettings = {
  tariff: 7,
  generationPerKwPerDay: 4,
  panelWatt: 540,
  panelFootprintSqM: 2.6,
  usableFactor: 0.75,
  costPerKw: 55000,
  exportRate: 3,
  residentialMaxSubsidy: 78000,
  subsidyKw1: 30000,
  subsidyKw2: 60000,
  degradationPct: 0.5,
  tariffEscalationPct: 3.0,
};

export interface DetailedSolarResult {
  monthlyBillInr: number;
  monthlyUnits: number;
  requiredKw: number;
  panels: number;
  systemKw: number;
  roofAreaSqM: number;
  roofAreaSqFt: number;
  roofUsableSqM: number;
  roofUsableSqFt: number;
  maxPanels: number;
  roofExceedsCapacity: boolean;
  systemCostInr: number;
  subsidyInr: number;
  netCostInr: number;
  yearlyGenerationKwh: number;
  monthlyGenerationKwh: number;
  selfConsumedKwh: number;
  exportedKwh: number;
  yearlySavingsInr: number;
  monthlySavingsInr: number;
  paybackYears: number;
  lifetimeSavingsInr: number;
  co2AvoidedTonsPerYear: number;
}

export function formatInr(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Math.round(amount));
}

export function normalizeStage(rawStatus: string): CrmStage {
  switch (rawStatus) {
    case 'new':
    case 'NEW':
      return 'NEW';
    case 'contacted':
    case 'CONTACTED':
      return 'CONTACTED';
    case 'survey_booked':
    case 'SITE_VISIT_SCHEDULED':
      return 'SITE_VISIT_SCHEDULED';
    case 'proposal_sent':
    case 'QUOTED':
      return 'QUOTED';
    case 'installed':
    case 'WON':
      return 'WON';
    case 'LOST':
      return 'LOST';
    default:
      return 'NEW';
  }
}

export function calculateDetailedSolarPlan(params: {
  monthlyBillInr: number;
  propertyType: PropertyCategory;
  roofAreaSqM: number;
  settings?: CalculatorSettings;
}): DetailedSolarResult {
  const s = params.settings ?? DEFAULT_CALCULATOR_SETTINGS;
  const safeBill = Math.max(0, params.monthlyBillInr);
  const safeRoof = Math.max(0, params.roofAreaSqM);

  const monthlyUnits = safeBill / Math.max(0.5, s.tariff);
  const yearlyDemand = monthlyUnits * 12;

  const rawRequiredKw = yearlyDemand / Math.max(1, s.generationPerKwPerDay * 365);
  const requiredKw = Math.max(0.5, Math.ceil(rawRequiredKw * 2) / 2);

  const panels = Math.max(1, Math.ceil((requiredKw * 1000) / Math.max(100, s.panelWatt)));
  const systemKw = Number(((panels * s.panelWatt) / 1000).toFixed(2));

  const roofUsableSqM = Number((safeRoof * s.usableFactor).toFixed(1));
  const roofAreaSqFt = Math.round(safeRoof * 10.7639);
  const roofUsableSqFt = Math.round(roofUsableSqM * 10.7639);
  const maxPanels = Math.max(0, Math.floor(roofUsableSqM / Math.max(0.5, s.panelFootprintSqM)));
  const roofExceedsCapacity = safeRoof > 0 && panels > maxPanels;

  const systemCostInr = Math.round(systemKw * s.costPerKw);

  let subsidyInr = 0;
  if (params.propertyType === 'residential') {
    const kw1 = s.subsidyKw1 ?? 30000;
    const kw2 = s.subsidyKw2 ?? 60000;
    if (systemKw < 1.5) subsidyInr = Math.min(kw1, s.residentialMaxSubsidy);
    else if (systemKw < 2.8) subsidyInr = Math.min(kw2, s.residentialMaxSubsidy);
    else subsidyInr = s.residentialMaxSubsidy;
  }

  const netCostInr = Math.max(0, systemCostInr - subsidyInr);

  const exactYearlyGen = systemKw * s.generationPerKwPerDay * 365;
  const yearlyGenerationKwh = Math.round(exactYearlyGen);
  const monthlyGenerationKwh = Math.round(exactYearlyGen / 12);

  const selfConsumedKwh = Math.min(yearlyDemand, exactYearlyGen);
  const exportedKwh = Math.max(0, exactYearlyGen - yearlyDemand);
  const yearlySavingsInr = Math.round(
    selfConsumedKwh * s.tariff + exportedKwh * s.exportRate
  );
  const monthlySavingsInr = Math.round(yearlySavingsInr / 12);

  const paybackYears = Number(
    (netCostInr / Math.max(1, yearlySavingsInr)).toFixed(1)
  );

  const degRate = 1 - (s.degradationPct ?? 0.5) / 100;
  const escRate = 1 + (s.tariffEscalationPct ?? 3.0) / 100;
  let cumulative25 = 0;
  for (let y = 1; y <= 25; y++) {
    cumulative25 += yearlySavingsInr * Math.pow(degRate, y - 1) * Math.pow(escRate, y - 1);
  }
  const lifetimeSavingsInr = Math.round(cumulative25 - netCostInr);

  const co2AvoidedTonsPerYear = Number(((exactYearlyGen * 0.82) / 1000).toFixed(2));

  return {
    monthlyBillInr: Math.round(safeBill),
    monthlyUnits: Math.round(monthlyUnits),
    requiredKw,
    panels,
    systemKw,
    roofAreaSqM: Number(safeRoof.toFixed(1)),
    roofAreaSqFt,
    roofUsableSqM,
    roofUsableSqFt,
    maxPanels,
    roofExceedsCapacity,
    systemCostInr,
    subsidyInr,
    netCostInr,
    yearlyGenerationKwh,
    monthlyGenerationKwh,
    selfConsumedKwh: Math.round(selfConsumedKwh),
    exportedKwh: Math.round(exportedKwh),
    yearlySavingsInr,
    monthlySavingsInr,
    paybackYears,
    lifetimeSavingsInr,
    co2AvoidedTonsPerYear,
  };
}

export function calculateSolarEstimate(params: {
  monthlyBillInr: number;
  cityName: string;
  propertyType: PropertyCategory;
  roofAreaSqFt: number;
}): SolarQuoteSummary {
  const cityInfo =
    INDIAN_CITIES.find((c) => c.name === params.cityName) ?? INDIAN_CITIES[0];

  const tariff =
    params.propertyType === 'residential'
      ? cityInfo.tariff
      : params.propertyType === 'commercial'
        ? cityInfo.tariff + 2.2
        : cityInfo.tariff + 1.4;

  const monthlyUnitsPerKw = cityInfo.irradiance * 24.5;
  const currentMonthlyUnits = Math.max(100, params.monthlyBillInr / tariff);

  const idealKwByBill = Math.max(1, Math.round((currentMonthlyUnits * 0.92) / monthlyUnitsPerKw));
  const maxKwByRoof = Math.max(1, Math.floor(params.roofAreaSqFt / 85));
  const recommendedKw = Math.min(idealKwByBill, maxKwByRoof);

  const pricePerKw =
    params.propertyType === 'residential'
      ? recommendedKw <= 3
        ? 60000
        : 57500
      : params.propertyType === 'commercial'
        ? 48500
        : 44500;

  const estimatedCostInr = recommendedKw * pricePerKw;

  let subsidyInr = 0;
  if (params.propertyType === 'residential') {
    if (recommendedKw === 1) subsidyInr = 30000;
    else if (recommendedKw === 2) subsidyInr = 60000;
    else subsidyInr = 78000;
  }

  const netCostInr = Math.max(0, estimatedCostInr - subsidyInr);
  const generatedMonthlyUnits = recommendedKw * monthlyUnitsPerKw;
  const monthlySavingsInr = Math.min(
    params.monthlyBillInr * 0.93,
    Math.round(generatedMonthlyUnits * tariff)
  );
  const annualSavingsInr = monthlySavingsInr * 12;
  const paybackYears = Number((netCostInr / Math.max(1, annualSavingsInr)).toFixed(1));
  const lifetimeSavingsInr = Math.round(annualSavingsInr * 23.5 - netCostInr);
  const co2OffsetTonsPerYear = Number(((generatedMonthlyUnits * 12 * 0.82) / 1000).toFixed(1));

  return {
    monthlyBillInr: params.monthlyBillInr,
    city: cityInfo.name,
    propertyType: params.propertyType,
    roofAreaSqFt: params.roofAreaSqFt,
    recommendedKw,
    estimatedCostInr,
    subsidyInr,
    netCostInr,
    monthlySavingsInr,
    annualSavingsInr,
    paybackYears,
    lifetimeSavingsInr: Math.max(annualSavingsInr * 10, lifetimeSavingsInr),
    co2OffsetTonsPerYear,
  };
}

export function getLeads(): SolarLead[] {
  try {
    const raw = localStorage.getItem(LEADS_STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(INITIAL_DEMO_LEADS));
      return INITIAL_DEMO_LEADS;
    }
    const parsed = JSON.parse(raw) as SolarLead[];
    if (!Array.isArray(parsed)) return INITIAL_DEMO_LEADS;
    return parsed.map((lead) => ({
      ...lead,
      status: normalizeStage(lead.status),
    }));
  } catch {
    return INITIAL_DEMO_LEADS;
  }
}

export function saveLeads(leads: SolarLead[]): void {
  try {
    localStorage.setItem(LEADS_STORAGE_KEY, JSON.stringify(leads));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function createLead(
  input: Omit<SolarLead, 'id' | 'createdAt' | 'status'> & { status?: CrmStage }
): SolarLead {
  const leads = getLeads();
  const id = `SG-2026-${Math.floor(1050 + Math.random() * 8900)}`;
  const newLead: SolarLead = {
    ...input,
    id,
    status: normalizeStage(input.status ?? 'NEW'),
    assignedTo: input.assignedTo ?? 'Rohan Kulkarni',
    notesTimeline: input.notesTimeline ?? [
      {
        id: `n-${Date.now()}`,
        text: `Lead captured via ${input.source}.`,
        author: 'System',
        createdAt: new Date().toISOString(),
      },
    ],
    createdAt: new Date().toISOString(),
  };
  saveLeads([newLead, ...leads]);
  return newLead;
}

export function getLeadById(leadId: string): SolarLead | undefined {
  return getLeads().find((lead) => lead.id === leadId);
}

export function updateLeadStatus(leadId: string, status: CrmStage): SolarLead[] {
  const updated = getLeads().map((lead) =>
    lead.id === leadId ? { ...lead, status: normalizeStage(status) } : lead
  );
  saveLeads(updated);
  return updated;
}

export function updateLead(
  leadId: string,
  patch: Partial<SolarLead>
): SolarLead[] {
  const updated = getLeads().map((lead) =>
    lead.id === leadId ? { ...lead, ...patch } : lead
  );
  saveLeads(updated);
  return updated;
}

export function addLeadNote(
  leadId: string,
  text: string,
  author: string
): SolarLead[] {
  const note: LeadNote = {
    id: `note-${Date.now()}`,
    text: text.trim(),
    author,
    createdAt: new Date().toISOString(),
  };
  const updated = getLeads().map((lead) =>
    lead.id === leadId
      ? {
          ...lead,
          notesTimeline: [note, ...(lead.notesTimeline ?? [])],
        }
      : lead
  );
  saveLeads(updated);
  return updated;
}

export function saveSurveyBooking(leadId: string, booking: SurveyBooking): SolarLead | undefined {
  const leads = getLeads();
  const exists = leads.some((l) => l.id === leadId);

  if (!exists) {
    const syntheticLead: SolarLead = {
      id: leadId,
      name: 'Walk-in Solar Customer',
      phone: '+91 98000 00000',
      email: 'customer@example.in',
      city: 'Mathura',
      propertyType: 'residential',
      monthlyBillInr: 3000,
      source: 'calculator',
      status: 'SITE_VISIT_SCHEDULED',
      assignedTo: 'Rohan Kulkarni',
      createdAt: new Date().toISOString(),
      booking,
    };
    saveLeads([syntheticLead, ...leads]);
    return syntheticLead;
  }

  let updatedLead: SolarLead | undefined;
  const updated = leads.map((lead) => {
    if (lead.id === leadId) {
      updatedLead = {
        ...lead,
        status: 'SITE_VISIT_SCHEDULED',
        booking,
      };
      return updatedLead;
    }
    return lead;
  });
  saveLeads(updated);
  return updatedLead;
}

export function deleteLead(leadId: string): SolarLead[] {
  const updated = getLeads().filter((lead) => lead.id !== leadId);
  saveLeads(updated);
  return updated;
}

export function resetDemoLeads(): SolarLead[] {
  saveLeads(INITIAL_DEMO_LEADS);
  return INITIAL_DEMO_LEADS;
}

export function isAdminLoggedIn(): boolean {
  try {
    return localStorage.getItem(ADMIN_AUTH_KEY) === 'authenticated';
  } catch {
    return false;
  }
}

export function setAdminLoggedIn(value: boolean): void {
  try {
    if (value) localStorage.setItem(ADMIN_AUTH_KEY, 'authenticated');
    else localStorage.removeItem(ADMIN_AUTH_KEY);
  } catch {
    // Ignore storage error
  }
}
