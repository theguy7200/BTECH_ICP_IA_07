# SuryaGrid — Solar Company Website & Lead Engine

A responsive, frontend-only Indian rooftop solar brand website, interactive Roof Mapper & Solar ROI Calculator, and Sales CRM / Admin CMS portal built with React, TypeScript, Vite, Tailwind CSS, and Leaflet.

## Technology Stack
- **Framework:** React 19 + TypeScript + Vite 6
- **Styling:** Tailwind CSS v4 + `Plus Jakarta Sans`
- **Routing:** React Router v7
- **Mapping:** Leaflet (satellite imagery with automatic SVG Aerial Grid fallback)
- **Icons:** Lucide React
- **Persistence:** Browser `localStorage` (no backend server or database required)

## Installation Instructions

```bash
npm install
```

## Run Instructions

Start the local development server:

```bash
npm run dev
```

Build for production and run TypeScript checks:

```bash
npm run build
```

## Implemented Frontend Features

### 1. Public Website
- **Home (`/`)**: Hero section, trust statistics, Residential / Commercial / Industrial services, 4-step solar process, featured installations, PM Surya Ghar subsidy breakdown, clearly labelled demo testimonials, FAQ accordion, validated contact form, and footer (`Designed & developed by The Angaar Labs`).
- **Services (`/services/:slug`)**: Dedicated pages for `residential`, `commercial`, and `industrial` rooftop solar.
- **Projects (`/projects`, `/projects/:slug`)**: Searchable/filterable installation portfolio with loading skeletons, empty states, and case studies.
- **Subsidy (`/subsidy`)**: Interactive PM Surya Ghar eligibility & slab checker, document checklist, and DISCOM workflow.
- **Blog (`/blog`, `/blog/:slug`)**: Searchable clean-energy guides with share link toast.
- **Contact & Survey Booking (`/contact`, `/book/:leadId`)**: Validated lead capture and site-survey slot scheduler.

### 2. Roof Mapper & Solar Calculator (`/solar-calculator`)
- **Left Panel (Roof Mapper)**: Address search with Indian city presets, Leaflet satellite tiles + interactive Aerial Grid fallback, polygon drawing/editing/undo/delete, m² & sq ft area, usable roof area, roof type selector, and visual solar panel grid overlay.
- **Right Panel (Solar Calculator)**: City presets (`Mathura`, `Delhi`, `Agra`, `Lucknow`, `Other`), Bill (₹) or Units (kWh) input, property type, expandable engineering assumptions, roof-capacity warnings, interactive 25-year savings chart, downloadable HTML savings report, and consultation + survey booking modal.

### 3. Admin Panel & Sales CRM
- **Login (`/admin/login`)**: Simulated frontend-only login with role selector (`Admin` / `Sales`) and password visibility toggle.
- **Overview & Analytics (`/admin`)**: Pipeline KPIs, date range filters, CSV export, recent activity feed, and interactive charts with hover tooltips.
- **CRM Leads (`/admin/leads`)**: 6-stage drag-and-drop Kanban (`NEW`, `CONTACTED`, `SITE_VISIT_SCHEDULED`, `QUOTED`, `WON`, `LOST`), Table view, search/filters, and Lead Detail Side Drawer (notes timeline, follow-up reminders, salesperson assignment, Won/Lost reasons).
- **CMS (`/admin/content/projects`, `blog`, `faqs`, `testimonials`)**: Create, edit, delete, search, image preview, and publish/unpublish toggles synced with public pages.
- **Settings (`/admin/settings`)**: Editable city tariffs, cost/kW, generation yield, panel specs, subsidy slabs, degradation/escalation rates, and change history—synced immediately with `/solar-calculator`.
- **Calendar (`/admin/calendar`)**: Monthly site-visit schedule with available/booked slot management and booking detail popups.
- **Team (`/admin/users`)**: Demo user directory with Admin & Sales roles and active/inactive toggles.

## Demo Login Credentials (Frontend-Only)
- **Admin Role:** `admin@suryagrid.in` / `solar2026`
- **Sales Role:** `sales@suryagrid.in` / `sales2026`

## Known Frontend-Only Limitations
- Authentication is simulated client-side via `localStorage` and is intended strictly for demonstration purposes.
- All leads, CMS edits, calendar bookings, settings, and user changes persist only in the local browser's `localStorage` (no remote API or database).
- Satellite map tiles rely on public Esri World Imagery; when offline or blocked, the Roof Mapper automatically switches to the built-in Aerial Grid fallback.
- Address search uses curated Indian city presets and demo placement rather than a paid geocoding API.
