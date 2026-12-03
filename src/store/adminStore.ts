import {
  BLOG_ARTICLES,
  FAQ_ITEMS,
  FEATURED_PROJECTS,
  TESTIMONIALS_DEMO,
} from '../data/solarData';
import type {
  AdminSession,
  AdminUser,
  BlogArticle,
  CalendarSlot,
  FaqItem,
  SolarPlatformSettings,
  SolarProject,
  TestimonialDemo,
} from '../types/solar';

const SESSION_KEY = 'suryagrid_admin_session_v2';
const LEGACY_AUTH_KEY = 'suryagrid_admin_session_v1';
const USERS_KEY = 'suryagrid_admin_users_v1';
const SETTINGS_KEY = 'suryagrid_platform_settings_v1';
const CMS_PROJECTS_KEY = 'suryagrid_cms_projects_v1';
const CMS_BLOG_KEY = 'suryagrid_cms_blog_v1';
const CMS_FAQS_KEY = 'suryagrid_cms_faqs_v1';
const CMS_TESTIMONIALS_KEY = 'suryagrid_cms_testimonials_v1';
const CALENDAR_SLOTS_KEY = 'suryagrid_calendar_slots_v1';

export const DEFAULT_PLATFORM_SETTINGS: SolarPlatformSettings = {
  cityTariffs: {
    Mathura: 7,
    Delhi: 8.5,
    Agra: 7.2,
    Lucknow: 7.5,
    Other: 7,
  },
  generationPerKwPerDay: 4,
  costPerKw: 55000,
  subsidySlabs: {
    kw1: 30000,
    kw2: 60000,
    kw3Plus: 78000,
  },
  exportRate: 3,
  panelWatt: 540,
  panelFootprintSqM: 2.6,
  usableFactor: 0.75,
  degradationPct: 0.5,
  tariffEscalationPct: 3.0,
  lastUpdatedAt: '2026-12-01T09:00:00.000Z',
  lastUpdatedBy: 'Ananya Deshmukh (Admin)',
  history: [
    {
      id: 'hist-1',
      timestamp: '2026-12-01T09:00:00.000Z',
      actor: 'Ananya Deshmukh',
      summary: 'Initialized 2026 PM Surya Ghar subsidy slabs (₹30k / ₹60k / ₹78k) & ₹55,000/kW EPC rate.',
    },
  ],
};

export const INITIAL_DEMO_USERS: AdminUser[] = [
  {
    id: 'usr-1',
    name: 'Ananya Deshmukh',
    email: 'admin@suryagrid.in',
    phone: '+91 98450 11001',
    role: 'Admin',
    city: 'Bengaluru',
    active: true,
    joinedAt: '2025-04-10',
  },
  {
    id: 'usr-2',
    name: 'Vikramaditya Nair',
    email: 'vikram@suryagrid.in',
    phone: '+91 98450 11002',
    role: 'Admin',
    city: 'Delhi',
    active: true,
    joinedAt: '2025-05-14',
  },
  {
    id: 'usr-3',
    name: 'Rohan Kulkarni',
    email: 'sales@suryagrid.in',
    phone: '+91 98204 22003',
    role: 'Sales',
    city: 'Mathura',
    active: true,
    joinedAt: '2025-07-02',
  },
  {
    id: 'usr-4',
    name: 'Meera Krishnan',
    email: 'meera.k@suryagrid.in',
    phone: '+91 98112 22004',
    role: 'Sales',
    city: 'Agra',
    active: true,
    joinedAt: '2025-08-19',
  },
  {
    id: 'usr-5',
    name: 'Kabir Verma',
    email: 'kabir.v@suryagrid.in',
    phone: '+91 97930 22005',
    role: 'Sales',
    city: 'Lucknow',
    active: true,
    joinedAt: '2026-01-11',
  },
];

export const INITIAL_CALENDAR_SLOTS: CalendarSlot[] = [
  {
    id: 'slot-1',
    date: '2026-12-05',
    timeSlot: '10:30 AM – 12:00 PM',
    salesperson: 'Rohan Kulkarni',
    city: 'Mathura',
    status: 'booked',
    leadId: 'SG-2026-1041',
    customerName: 'Aarav Sharma',
    customerPhone: '+91 98204 51120',
    notes: 'Elevated pergola LiDAR measurement (Krishna Nagar).',
  },
  {
    id: 'slot-2',
    date: '2026-12-05',
    timeSlot: '03:00 PM – 04:30 PM',
    salesperson: 'Kabir Verma',
    city: 'Delhi',
    status: 'available',
    notes: 'South Delhi / Vasant Kunj window',
  },
  {
    id: 'slot-3',
    date: '2026-12-08',
    timeSlot: '11:30 AM – 01:00 PM',
    salesperson: 'Rohan Kulkarni',
    city: 'Lucknow',
    status: 'booked',
    leadId: 'SG-2026-1045',
    customerName: 'Sandeep Agarwal',
    customerPhone: '+91 94122 61093',
    notes: 'Pre-installation roof marking (Gomti Nagar).',
  },
  {
    id: 'slot-4',
    date: '2026-12-10',
    timeSlot: '09:30 AM – 11:00 AM',
    salesperson: 'Meera Krishnan',
    city: 'Agra',
    status: 'available',
    notes: 'Commercial / industrial assessment window',
  },
  {
    id: 'slot-5',
    date: '2026-12-12',
    timeSlot: '02:30 PM – 04:00 PM',
    salesperson: 'Meera Krishnan',
    city: 'Mathura',
    status: 'booked',
    leadId: 'SG-2026-1048',
    customerName: 'Girdhar Sweets & Bakers',
    customerPhone: '+91 98370 99812',
    notes: '20 kW commercial cold counter roof audit.',
  },
  {
    id: 'slot-6',
    date: '2026-12-15',
    timeSlot: '10:30 AM – 12:00 PM',
    salesperson: 'Kabir Verma',
    city: 'Delhi',
    status: 'available',
  },
];

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      localStorage.setItem(key, JSON.stringify(fallback));
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage error
  }
}

// --- Session Auth (Frontend Demo Only) ---
export function getAdminSession(): AdminSession | null {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (raw) return JSON.parse(raw) as AdminSession;
    if (localStorage.getItem(LEGACY_AUTH_KEY) === 'authenticated') {
      const legacySession: AdminSession = {
        email: 'admin@suryagrid.in',
        name: 'Ananya Deshmukh',
        role: 'Admin',
        loggedInAt: new Date().toISOString(),
      };
      writeJson(SESSION_KEY, legacySession);
      return legacySession;
    }
    return null;
  } catch {
    return null;
  }
}

export function setAdminSession(session: AdminSession | null): void {
  try {
    if (session) {
      localStorage.setItem(SESSION_KEY, JSON.stringify(session));
      localStorage.setItem(LEGACY_AUTH_KEY, 'authenticated');
    } else {
      localStorage.removeItem(SESSION_KEY);
      localStorage.removeItem(LEGACY_AUTH_KEY);
    }
  } catch {
    // Ignore storage error
  }
}

// --- Users ---
export function getAdminUsers(): AdminUser[] {
  return readJson<AdminUser[]>(USERS_KEY, INITIAL_DEMO_USERS);
}

export function saveAdminUsers(users: AdminUser[]): void {
  writeJson(USERS_KEY, users);
}

// --- Platform Settings (Synced to Calculator) ---
export function getPlatformSettings(): SolarPlatformSettings {
  return readJson<SolarPlatformSettings>(SETTINGS_KEY, DEFAULT_PLATFORM_SETTINGS);
}

export function savePlatformSettings(
  next: SolarPlatformSettings,
  actorName: string,
  summary: string
): SolarPlatformSettings {
  const updated: SolarPlatformSettings = {
    ...next,
    lastUpdatedAt: new Date().toISOString(),
    lastUpdatedBy: actorName,
    history: [
      {
        id: `hist-${Date.now()}`,
        timestamp: new Date().toISOString(),
        actor: actorName,
        summary,
      },
      ...next.history.slice(0, 14),
    ],
  };
  writeJson(SETTINGS_KEY, updated);
  return updated;
}

// --- CMS Content (Projects, Blog, FAQs, Testimonials) ---
export function getCmsProjects(): SolarProject[] {
  const list = readJson<SolarProject[]>(
    CMS_PROJECTS_KEY,
    FEATURED_PROJECTS.map((p) => ({ ...p, published: p.published ?? true }))
  );
  return list.map((p) => ({ ...p, published: p.published ?? true }));
}

export function saveCmsProjects(projects: SolarProject[]): void {
  writeJson(CMS_PROJECTS_KEY, projects);
}

export function getCmsBlogPosts(): BlogArticle[] {
  const list = readJson<BlogArticle[]>(
    CMS_BLOG_KEY,
    BLOG_ARTICLES.map((b) => ({ ...b, published: b.published ?? true }))
  );
  return list.map((b) => ({ ...b, published: b.published ?? true }));
}

export function saveCmsBlogPosts(posts: BlogArticle[]): void {
  writeJson(CMS_BLOG_KEY, posts);
}

export function getCmsFaqs(): FaqItem[] {
  const list = readJson<FaqItem[]>(
    CMS_FAQS_KEY,
    FAQ_ITEMS.map((f) => ({ ...f, published: f.published ?? true }))
  );
  return list.map((f) => ({ ...f, published: f.published ?? true }));
}

export function saveCmsFaqs(faqs: FaqItem[]): void {
  writeJson(CMS_FAQS_KEY, faqs);
}

export function getCmsTestimonials(): TestimonialDemo[] {
  const list = readJson<TestimonialDemo[]>(
    CMS_TESTIMONIALS_KEY,
    TESTIMONIALS_DEMO.map((t) => ({ ...t, published: t.published ?? true }))
  );
  return list.map((t) => ({ ...t, published: t.published ?? true }));
}

export function saveCmsTestimonials(items: TestimonialDemo[]): void {
  writeJson(CMS_TESTIMONIALS_KEY, items);
}

// --- Calendar Slots ---
export function getCalendarSlots(): CalendarSlot[] {
  return readJson<CalendarSlot[]>(CALENDAR_SLOTS_KEY, INITIAL_CALENDAR_SLOTS);
}

export function saveCalendarSlots(slots: CalendarSlot[]): void {
  writeJson(CALENDAR_SLOTS_KEY, slots);
}
