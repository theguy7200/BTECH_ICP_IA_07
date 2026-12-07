import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BadgeCheck,
  Building2,
  Calculator,
  CheckCircle2,
  ChevronDown,
  Factory,
  Home,
  IndianRupee,
  Leaf,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Sun,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import {
  BRAND,
  SOLAR_SERVICES,
  TRUST_STATS,
} from '../data/solarData';
import { getCmsFaqs, getCmsProjects, getCmsTestimonials } from '../store/adminStore';
import { calculateDetailedSolarPlan, formatInr } from '../store/leadStore';

const THREE_STEPS = [
  {
    step: '01',
    title: 'Map Your Roof in 60 Seconds',
    description:
      'Search your address, outline your terrace on satellite view, and preview solar panels instantly.',
    tag: 'Interactive Roof Mapper',
    cardBg: 'bg-[#EEE9FF]/70 border-[#7657F6]/20',
    badgeBg: 'bg-gradient-to-br from-[#7657F6] to-[#5336C9] text-white',
  },
  {
    step: '02',
    title: 'Claim ₹78,000 Subsidy & Design',
    description:
      'Our engineers verify your 3D shadow layout and file your PM Surya Ghar & DISCOM paperwork.',
    tag: 'Zero Paperwork Stress',
    cardBg: 'bg-[#FFE0D2]/65 border-[#FF7D91]/25',
    badgeBg: 'bg-gradient-to-br from-[#FF7D91] to-[#FFB454] text-white',
  },
  {
    step: '03',
    title: 'Install in 72 Hours & Save Daily',
    description:
      'Weatherproof mounting goes live fast—watch your monthly electricity bill drop by up to 90%.',
    tag: '25-Year Warranty',
    cardBg: 'bg-[#BFE8FF]/55 border-[#7657F6]/15',
    badgeBg: 'bg-[#17152D] text-[#BFE8FF]',
  },
];

const SOLAR_BENEFITS = [
  {
    title: 'Up to 90% Lower Bills',
    desc: 'Generate your own clean daytime electricity and export surplus units via net metering.',
    icon: IndianRupee,
    pill: 'bg-[#EEE9FF] text-[#5336C9]',
  },
  {
    title: '₹78,000 Direct Govt. Subsidy',
    desc: 'PM Surya Ghar DBT credited straight to your bank account within 30 days of commissioning.',
    icon: ShieldCheck,
    pill: 'bg-[#FFE0D2] text-[#FF7D91]',
  },
  {
    title: '4-Year Payback, 25-Yr Output',
    desc: 'Enjoy over two decades of virtually free power after your system pays for itself.',
    icon: TrendingUp,
    pill: 'bg-[#BFE8FF] text-[#17152D]',
  },
  {
    title: 'Zero-Leakage Roof Safety',
    desc: 'Elevated pergolas & non-penetrating clamps keep terraces shaded, cool, and 100% waterproof.',
    icon: Leaf,
    pill: 'bg-[#32BFA0]/15 text-[#32BFA0]',
  },
];

export function HomePage() {
  const featuredProjects = getCmsProjects().filter((p) => p.published !== false);
  const faqs = getCmsFaqs().filter((f) => f.published !== false);
  const testimonials = getCmsTestimonials().filter((t) => t.published !== false);
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? '');

  // Interactive Calculator Preview state
  const [previewBill, setPreviewBill] = useState<number>(3000);
  const [previewRoof, setPreviewRoof] = useState<number>(60);
  const previewResult = useMemo(
    () =>
      calculateDetailedSolarPlan({
        monthlyBillInr: previewBill,
        propertyType: 'residential',
        roofAreaSqM: previewRoof,
      }),
    [previewBill, previewRoof]
  );

  const serviceIcons = {
    residential: Home,
    commercial: Building2,
    industrial: Factory,
  };

  return (
    <div className="bg-[#FFF9F4]">
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#F7F4FF] via-[#FFF9F4] to-[#FFE0D2]/55 pt-10 pb-20 sm:pt-16 sm:pb-28">
        {/* Decorative floating gradient blobs */}
        <div className="pointer-events-none absolute -top-28 -left-20 h-96 w-96 rounded-full bg-[#EEE9FF] opacity-80 blur-3xl animate-float-slow" />
        <div className="pointer-events-none absolute top-20 right-[-5rem] h-80 w-80 rounded-full bg-[#BFE8FF]/70 blur-3xl animate-float-delayed" />
        <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-[#FFE0D2]/70 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7657F6]/20 bg-white/90 px-4 py-1.5 text-xs font-bold text-[#5336C9] shadow-sm backdrop-blur">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7D91]" />
                Next-Gen Indian Rooftop Solar • PM Surya Ghar Ready
              </div>

              <h1 className="font-display text-4xl font-extrabold tracking-tight text-[#17152D] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                Your Roof Has More{' '}
                <span className="bg-gradient-to-r from-[#7657F6] via-[#5336C9] to-[#FF7D91] bg-clip-text text-transparent">
                  Potential
                </span>{' '}
                Than You Think.
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-[#77748A] sm:text-lg">
                Discover your solar potential, calculate your savings and take the first step
                towards smarter energy.
              </p>

              <div className="flex flex-col gap-3.5 pt-1 sm:flex-row sm:items-center">
                <Link
                  to="/solar-calculator"
                  className="btn-press inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-7 py-4 text-sm font-bold text-white shadow-[0_18px_36px_-12px_rgba(118,87,246,0.55)] hover:brightness-110 hover:-translate-y-0.5"
                >
                  <Calculator className="h-4 w-4 text-[#FFE0D2]" />
                  Calculate My Solar Savings
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/projects"
                  className="btn-press inline-flex items-center justify-center gap-2 rounded-full border border-[#7657F6]/20 bg-white/90 px-7 py-4 text-sm font-bold text-[#17152D] shadow-sm backdrop-blur transition-all hover:border-[#7657F6]/45 hover:bg-[#EEE9FF]/50"
                >
                  Explore Our Projects
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2 text-xs font-semibold text-[#77748A]">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 border border-[#7657F6]/10">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#32BFA0]" />
                  ₹78,000 Govt. Subsidy
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 border border-[#7657F6]/10">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#32BFA0]" />
                  Satellite Roof Mapping
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1.5 border border-[#7657F6]/10">
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#32BFA0]" />
                  25-Yr Output Warranty
                </span>
              </div>
            </div>

            {/* Hero Visual + Floating Stat Cards */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-[28px] border-4 border-white bg-white p-2 shadow-[0_28px_70px_-20px_rgba(83,54,201,0.28)]">
                  <img
                    src="/images/hero-solar.jpg"
                    alt="Modern Indian home rooftop with elevated monocrystalline solar pergola"
                    className="h-[310px] w-full rounded-[22px] object-cover sm:h-[430px]"
                  />
                </div>

                {/* Floating Stat Cards */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-0 sm:block">
                  {/* Estimated Savings Card */}
                  <div className="animate-float-slow sm:absolute sm:-bottom-6 sm:-left-6 rounded-[22px] border border-[#7657F6]/15 bg-white/95 p-4 shadow-[0_20px_45px_-15px_rgba(23,21,45,0.2)] backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#32BFA0]/15 text-[#32BFA0]">
                        <IndianRupee className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#77748A]">
                          Est. Savings
                        </p>
                        <p className="font-display text-lg font-extrabold text-[#17152D]">
                          ₹39,493 / yr
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Solar Capacity Card */}
                  <div className="animate-float-delayed sm:absolute sm:top-5 sm:-right-5 rounded-[22px] border border-[#FF7D91]/25 bg-white/95 p-4 shadow-[0_20px_45px_-15px_rgba(255,125,145,0.25)] backdrop-blur-md">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#FF7D91] to-[#FFB454] text-white">
                        <Sun className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wide text-[#77748A]">
                          Solar Capacity
                        </p>
                        <p className="font-display text-lg font-extrabold text-[#5336C9]">
                          4.32 kW • 8 Panels
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Clean Energy Card */}
                  <div className="hidden sm:flex animate-float-slow sm:absolute sm:-bottom-5 sm:right-6 items-center gap-2.5 rounded-full border border-[#BFE8FF] bg-[#17152D] px-4 py-2.5 text-white shadow-xl">
                    <Leaf className="h-4 w-4 text-[#32BFA0]" />
                    <span className="text-xs font-bold">5.17 Tons CO₂ Avoided / yr</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST INDICATORS & STATISTICS */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STATS.map((stat, idx) => {
              const cardStyles = [
                'bg-[#EEE9FF]/80 border-[#7657F6]/15 text-[#5336C9]',
                'bg-[#FFE0D2]/75 border-[#FF7D91]/20 text-[#17152D]',
                'bg-[#BFE8FF]/60 border-[#7657F6]/15 text-[#17152D]',
                'bg-white border-[#7657F6]/15 text-[#5336C9]',
              ];
              return (
                <div
                  key={stat.label}
                  className={`bubbly-card p-6 ${cardStyles[idx % cardStyles.length]}`}
                >
                  <p className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-sm font-bold text-[#17152D]">{stat.label}</p>
                  <p className="mt-0.5 text-xs text-[#77748A]">{stat.sublabel}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. HOW SOLAR WORKS IN THREE STEPS */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-4 py-1.5 text-xs font-bold text-[#5336C9]">
              <Zap className="h-3.5 w-3.5 text-[#7657F6]" />
              Simple 3-Step Journey
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
              From Sunlight to Savings in 3 Easy Steps
            </h2>
            <p className="mt-2.5 text-base text-[#77748A]">
              No confusing jargon or government queues—just a crisp, guided solar upgrade.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {THREE_STEPS.map((item) => (
              <div
                key={item.step}
                className={`bubbly-card p-7 border ${item.cardBg}`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl font-display text-base font-extrabold shadow-sm ${item.badgeBg}`}
                  >
                    {item.step}
                  </span>
                  <span className="rounded-full bg-white/90 px-3.5 py-1 text-xs font-bold text-[#17152D]">
                    {item.tag}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-extrabold text-[#17152D]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#77748A]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INTERACTIVE SOLAR CALCULATOR PREVIEW */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[28px] border border-[#7657F6]/15 bg-gradient-to-br from-[#17152D] via-[#221E44] to-[#5336C9] p-7 text-white shadow-[0_28px_70px_-20px_rgba(83,54,201,0.45)] sm:p-11">
            <div className="grid items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-6 space-y-5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1 text-xs font-bold text-[#BFE8FF]">
                  <Calculator className="h-3.5 w-3.5 text-[#FF7D91]" />
                  Live Interactive Preview
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Test Your Monthly Savings Before You Map Your Roof
                </h2>
                <p className="text-sm leading-relaxed text-[#EEE9FF]/80">
                  Slide your monthly electricity bill and terrace size below to preview instant
                  sizing, PM Surya Ghar subsidy, and yearly returns.
                </p>

                <div className="space-y-4 rounded-[22px] bg-white/10 p-5 backdrop-blur-md border border-white/10">
                  <div>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[#EEE9FF]">Monthly Electricity Bill</span>
                      <span className="rounded-full bg-[#FF7D91] px-2.5 py-0.5 text-[#17152D]">
                        {formatInr(previewBill)} / mo
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1500}
                      max={15000}
                      step={500}
                      value={previewBill}
                      onChange={(e) => setPreviewBill(Number(e.target.value))}
                      className="mt-2.5 w-full accent-[#FF7D91] cursor-pointer"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-xs font-bold">
                      <span className="text-[#EEE9FF]">Approx. Terrace Area</span>
                      <span className="rounded-full bg-[#BFE8FF] px-2.5 py-0.5 text-[#17152D]">
                        {previewRoof} m² ({Math.round(previewRoof * 10.76)} sq ft)
                      </span>
                    </div>
                    <input
                      type="range"
                      min={25}
                      max={200}
                      step={5}
                      value={previewRoof}
                      onChange={(e) => setPreviewRoof(Number(e.target.value))}
                      className="mt-2.5 w-full accent-[#BFE8FF] cursor-pointer"
                    />
                  </div>
                </div>
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-[24px] bg-white p-6 text-[#17152D] shadow-2xl sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#EEE9FF] pb-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#77748A]">
                        Recommended Plant
                      </p>
                      <p className="font-display text-3xl font-extrabold text-[#5336C9]">
                        {previewResult.requiredKw} kW{' '}
                        <span className="text-sm font-bold text-[#77748A]">
                          ({previewResult.panels} panels)
                        </span>
                      </p>
                    </div>
                    <span className="rounded-full bg-[#32BFA0]/15 px-3.5 py-1.5 text-xs font-extrabold text-[#32BFA0]">
                      ~{previewResult.paybackYears} Yrs Payback
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-3 gap-3">
                    <div className="rounded-2xl bg-[#F7F4FF] p-3.5">
                      <p className="text-[11px] font-semibold text-[#77748A]">Gross Cost</p>
                      <p className="mt-1 text-sm font-extrabold text-[#17152D] sm:text-base">
                        {formatInr(previewResult.systemCostInr)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#FFE0D2]/60 p-3.5">
                      <p className="text-[11px] font-semibold text-[#77748A]">Govt. Subsidy</p>
                      <p className="mt-1 text-sm font-extrabold text-[#FF7D91] sm:text-base">
                        - {formatInr(previewResult.subsidyInr)}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-[#BFE8FF]/55 p-3.5">
                      <p className="text-[11px] font-semibold text-[#77748A]">Net Cost</p>
                      <p className="mt-1 text-sm font-extrabold text-[#5336C9] sm:text-base">
                        {formatInr(previewResult.netCostInr)}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between rounded-2xl bg-[#FFF9F4] border border-[#7657F6]/10 px-4 py-3 text-xs">
                    <span className="font-semibold text-[#77748A]">Est. Yearly Savings</span>
                    <span className="font-display text-lg font-extrabold text-[#32BFA0]">
                      {formatInr(previewResult.yearlySavingsInr)} / yr
                    </span>
                  </div>

                  <Link
                    to="/solar-calculator"
                    className="btn-press mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-3.5 text-sm font-bold text-white shadow-lg hover:brightness-110"
                  >
                    Launch Full Roof Mapper &amp; Calculator
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SERVICES (RESIDENTIAL, COMMERCIAL, INDUSTRIAL) */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex rounded-full bg-[#FFE0D2] px-3.5 py-1 text-xs font-bold text-[#17152D]">
                Tailored Solar Solutions
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
                Built for Homes, Offices &amp; Factories
              </h2>
            </div>
            <Link
              to="/solar-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#7657F6] hover:text-[#5336C9]"
            >
              Estimate your system size
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 lg:grid-cols-3">
            {SOLAR_SERVICES.map((service) => {
              const Icon = serviceIcons[service.slug];
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="bubbly-card group flex flex-col overflow-hidden bg-white"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.heroImage}
                      alt={service.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-bold text-[#5336C9] shadow-md backdrop-blur">
                      <Icon className="h-3.5 w-3.5 text-[#FF7D91]" />
                      {service.capacityRange}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#7657F6]">
                      {service.tagline}
                    </p>
                    <h3 className="mt-1.5 font-display text-xl font-extrabold text-[#17152D] group-hover:text-[#5336C9]">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#77748A]">
                      {service.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-[#EEE9FF] pt-4 text-xs font-semibold text-[#77748A]">
                      <span>Payback: {service.avgPayback}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#7657F6]">
                        Explore Details
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. BENEFITS OF SWITCHING TO SOLAR */}
      <section className="py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-[28px] bg-gradient-to-br from-[#EEE9FF]/80 via-[#F7F4FF] to-[#BFE8FF]/50 p-7 sm:p-11 border border-[#7657F6]/15">
            <div className="max-w-2xl">
              <span className="inline-flex rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#5336C9]">
                Why Switch Now
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold text-[#17152D] sm:text-4xl">
                Smart Financial &amp; Clean Energy Benefits
              </h2>
            </div>

            <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {SOLAR_BENEFITS.map((b) => {
                const Icon = b.icon;
                return (
                  <div key={b.title} className="bubbly-card bg-white p-6">
                    <div className={`inline-flex h-11 w-11 items-center justify-center rounded-2xl ${b.pill}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-4 font-display text-base font-extrabold text-[#17152D]">
                      {b.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#77748A]">{b.desc}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. FEATURED INSTALLATION PROJECTS */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex rounded-full bg-[#BFE8FF]/70 px-3.5 py-1 text-xs font-bold text-[#17152D]">
                Verified Portfolio
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
                Featured Solar Installations
              </h2>
            </div>
            <Link
              to="/projects"
              className="btn-press inline-flex items-center gap-2 rounded-full border border-[#7657F6]/20 bg-white px-5 py-2.5 text-sm font-bold text-[#5336C9] shadow-xs hover:bg-[#F7F4FF]"
            >
              View All {featuredProjects.length} Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.slice(0, 3).map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="bubbly-card group flex flex-col overflow-hidden bg-white"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <span className="rounded-full bg-[#17152D]/85 px-3 py-1 text-xs font-bold text-white backdrop-blur capitalize">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-[#5336C9] shadow">
                      {project.capacityKw} kW
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#77748A]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF7D91]" />
                    {project.city}, {project.state}
                  </div>
                  <h3 className="mt-1.5 font-display text-lg font-extrabold text-[#17152D] group-hover:text-[#5336C9]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-[#77748A] line-clamp-2">
                    {project.summary}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-[#F7F4FF] p-3.5 text-xs">
                    <div>
                      <p className="text-[#77748A]">Monthly Savings</p>
                      <p className="font-extrabold text-[#32BFA0]">
                        {formatInr(project.monthlySavingsInr)}/mo
                      </p>
                    </div>
                    <div>
                      <p className="text-[#77748A]">Payback Period</p>
                      <p className="font-extrabold text-[#17152D]">{project.paybackYears} yrs</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. GOVERNMENT SUBSIDY SPOTLIGHT */}
      <section className="py-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-[28px] bg-gradient-to-br from-[#7657F6] via-[#5336C9] to-[#17152D] text-white shadow-[0_28px_70px_-20px_rgba(83,54,201,0.45)]">
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#FF7D91] to-[#FFB454] px-4 py-1 text-xs font-extrabold text-[#17152D]">
                  <BadgeCheck className="h-3.5 w-3.5" />
                  PM Surya Ghar: Muft Bijli Yojana
                </span>
                <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Claim Up to ₹78,000 Direct Bank Subsidy on Home Solar
                </h2>
                <p className="text-sm leading-relaxed text-[#EEE9FF]/85 sm:text-base">
                  Receive Direct Benefit Transfer (DBT) within 30 days of net-meter commissioning.
                  SuryaGrid manages your entire portal registration and ALMM/DCR compliance.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/subsidy"
                    className="btn-press inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#5336C9] shadow-md hover:bg-[#EEE9FF]"
                  >
                    Check Subsidy Eligibility
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/solar-calculator"
                    className="btn-press inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-bold text-white hover:bg-white/20"
                  >
                    Calculate Net Cost
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-5 grid gap-3">
                {[
                  { size: '1 kW Rooftop System', amount: '₹30,000 Subsidy', note: 'Generates ~120 units/mo' },
                  { size: '2 kW Rooftop System', amount: '₹60,000 Subsidy', note: 'Generates ~240 units/mo' },
                  { size: '3 kW & Above System', amount: '₹78,000 Subsidy', note: 'Maximum flat residential DBT' },
                ].map((slab) => (
                  <div
                    key={slab.size}
                    className="flex items-center justify-between rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur"
                  >
                    <div>
                      <p className="text-sm font-bold text-white">{slab.size}</p>
                      <p className="text-xs text-[#EEE9FF]/75">{slab.note}</p>
                    </div>
                    <span className="rounded-full bg-[#FFE0D2] px-3.5 py-1.5 text-xs font-extrabold text-[#17152D]">
                      {slab.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. TESTIMONIALS (CLEARLY LABELLED DEMO CONTENT) */}
      <section className="py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE0D2] px-3.5 py-1 text-xs font-bold text-[#17152D]">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7D91]" />
                Demo Testimonials — Illustrative Customer Stories
              </span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
                Loved by Modern Homeowners &amp; Businesses
              </h2>
            </div>
            <p className="text-xs font-medium text-[#77748A]">
              Note: Profiles below use illustrative demo data for this frontend showcase.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="bubbly-card flex flex-col justify-between bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#EEE9FF] px-3 py-1 text-[11px] font-bold text-[#5336C9]">
                      {t.demoLabel}
                    </span>
                    <span className="text-xs font-bold text-[#77748A] capitalize">
                      {t.category}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#17152D]/85">“{t.quote}”</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between rounded-2xl bg-gradient-to-r from-[#F7F4FF] to-[#BFE8FF]/35 px-4 py-3 text-xs">
                    <div>
                      <p className="text-[#77748A]">Before Solar</p>
                      <p className="font-bold text-[#77748A] line-through">
                        {formatInr(t.monthlyBillBefore)}/mo
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#7657F6]" />
                    <div className="text-right">
                      <p className="text-[#77748A]">After Solar</p>
                      <p className="font-extrabold text-[#32BFA0]">
                        {formatInr(t.monthlyBillAfter)}/mo
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-extrabold text-[#17152D]">{t.name}</p>
                    <p className="text-xs text-[#77748A]">
                      {t.systemSize} • {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. FAQ ACCORDION */}
      <section className="py-14">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="inline-flex rounded-full bg-[#EEE9FF] px-3.5 py-1 text-xs font-bold text-[#5336C9]">
              Got Questions?
            </span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3.5">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-[22px] border border-[#7657F6]/12 bg-white shadow-xs transition-all hover:border-[#7657F6]/30"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FF7D91]">
                        {faq.category}
                      </span>
                      <p className="mt-0.5 text-base font-bold text-[#17152D]">{faq.question}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#77748A] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#7657F6]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-[#EEE9FF] bg-[#F7F4FF]/60 px-6 py-4 text-sm leading-relaxed text-[#77748A]">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 11. FINAL CTA + CONTACT SECTION */}
      <section id="contact" className="bg-gradient-to-b from-[#FFF9F4] via-[#F7F4FF] to-[#EEE9FF]/70 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-1.5 text-xs font-bold text-[#5336C9] shadow-xs">
                <Sparkles className="h-3.5 w-3.5 text-[#FF7D91]" />
                Speak With a Solar Engineer
              </span>
              <h2 className="font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
                Ready to Turn Sunlight Into Smart Monthly Savings?
              </h2>
              <p className="text-base leading-relaxed text-[#77748A]">
                Share your average monthly electricity bill and city. We will generate a custom
                3D shadow layout, subsidy calculation, and payback roadmap at zero cost.
              </p>

              <div className="space-y-4 rounded-[26px] border border-[#7657F6]/15 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-[#EEE9FF] p-3 text-[#5336C9]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-[#77748A]">Solar Desk</p>
                    <p className="text-sm font-extrabold text-[#17152D]">{BRAND.phone}</p>
                    <p className="text-xs text-[#77748A]">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-2xl bg-[#FFE0D2] p-3 text-[#FF7D91]">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-[#77748A]">Headquarters</p>
                    <p className="text-sm font-semibold text-[#17152D]">{BRAND.headquarters}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <LeadCaptureForm source="quick_home" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
