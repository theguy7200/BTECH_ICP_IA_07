export type PropertyCategory = 'residential' | 'commercial' | 'industrial';

export type CrmStage =
  | 'NEW'
  | 'CONTACTED'
  | 'SITE_VISIT_SCHEDULED'
  | 'QUOTED'
  | 'WON'
  | 'LOST';

export type LeadStatus = CrmStage;

export interface LeadNote {
  id: string;
  text: string;
  author: string;
  createdAt: string;
}

export interface SolarProject {
  slug: string;
  title: string;
  category: PropertyCategory;
  city: string;
  state: string;
  capacityKw: number;
  annualGenerationKwh: number;
  monthlySavingsInr: number;
  paybackYears: number;
  co2OffsetTonsPerYear: number;
  panelSpec: string;
  inverterSpec: string;
  mountingType: string;
  completionDays: number;
  image: string;
  summary: string;
  challenge: string;
  solution: string;
  billBeforeInr: number;
  billAfterInr: number;
  subsidyClaimedInr?: number;
  highlights: string[];
  published?: boolean;
}

export interface SolarService {
  slug: PropertyCategory;
  name: string;
  tagline: string;
  headline: string;
  description: string;
  heroImage: string;
  capacityRange: string;
  avgPayback: string;
  warranty: string;
  subsidyNote: string;
  startingPricePerKw: number;
  idealFor: string[];
  deliverables: {
    title: string;
    detail: string;
  }[];
  tiers: {
    name: string;
    capacity: string;
    priceEstimate: string;
    features: string[];
    recommended?: boolean;
  }[];
}

export interface BlogArticle {
  slug: string;
  title: string;
  category: 'Policy & Subsidy' | 'Solar Engineering' | 'Savings Guide' | 'Commercial Solar';
  publishedAt: string;
  readTime: string;
  author: string;
  authorRole: string;
  image: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
  published?: boolean;
}

export interface TestimonialDemo {
  id: string;
  name: string;
  location: string;
  systemSize: string;
  category: PropertyCategory;
  monthlyBillBefore: number;
  monthlyBillAfter: number;
  quote: string;
  demoLabel: string;
  published?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  published?: boolean;
}

export interface SolarQuoteSummary {
  monthlyBillInr: number;
  city: string;
  propertyType: PropertyCategory;
  roofAreaSqFt: number;
  roofAreaSqM?: number;
  usableRoofSqM?: number;
  recommendedKw: number;
  actualSystemKw?: number;
  panelsCount?: number;
  estimatedCostInr: number;
  subsidyInr: number;
  netCostInr: number;
  monthlySavingsInr: number;
  annualSavingsInr: number;
  paybackYears: number;
  lifetimeSavingsInr: number;
  co2OffsetTonsPerYear: number;
}

export interface SurveyBooking {
  date: string;
  timeSlot: string;
  roofType: 'RCC Flat Roof' | 'Metal Tin Shed' | 'Elevated Pergola' | 'Sloped Tile Roof';
  visitMode: 'On-Site Engineer Visit' | 'Video + Drone Assessment';
  notes: string;
  bookedAt: string;
}

export interface SolarLead {
  id: string;
  name: string;
  phone: string;
  email: string;
  city: string;
  pincode?: string;
  propertyType: PropertyCategory;
  monthlyBillInr: number;
  source: 'calculator' | 'contact' | 'service' | 'quick_home';
  status: CrmStage;
  notes?: string;
  assignedTo?: string;
  followUpDate?: string;
  reminderText?: string;
  lostReason?: string;
  notesTimeline?: LeadNote[];
  createdAt: string;
  quote?: SolarQuoteSummary;
  booking?: SurveyBooking;
}

export type UserRole = 'Admin' | 'Sales';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  city: string;
  active: boolean;
  joinedAt: string;
}

export interface AdminSession {
  email: string;
  name: string;
  role: UserRole;
  loggedInAt: string;
}

export interface SolarSettingsHistoryItem {
  id: string;
  timestamp: string;
  actor: string;
  summary: string;
}

export interface SolarPlatformSettings {
  cityTariffs: {
    Mathura: number;
    Delhi: number;
    Agra: number;
    Lucknow: number;
    Other: number;
  };
  generationPerKwPerDay: number;
  costPerKw: number;
  subsidySlabs: {
    kw1: number;
    kw2: number;
    kw3Plus: number;
  };
  exportRate: number;
  panelWatt: number;
  panelFootprintSqM: number;
  usableFactor: number;
  degradationPct: number;
  tariffEscalationPct: number;
  lastUpdatedAt: string;
  lastUpdatedBy: string;
  history: SolarSettingsHistoryItem[];
}

export interface CalendarSlot {
  id: string;
  date: string; // YYYY-MM-DD
  timeSlot: string;
  salesperson: string;
  city: string;
  status: 'available' | 'booked';
  leadId?: string;
  customerName?: string;
  customerPhone?: string;
  notes?: string;
}
