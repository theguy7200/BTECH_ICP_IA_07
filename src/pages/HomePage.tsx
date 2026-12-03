import { useState } from 'react';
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
  Zap,
} from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import {
  BRAND,
  HOW_IT_WORKS_STEPS,
  SOLAR_SERVICES,
  TRUST_STATS,
} from '../data/solarData';
import {
  getCmsFaqs,
  getCmsProjects,
  getCmsTestimonials,
} from '../store/adminStore';
import { formatInr } from '../store/leadStore';

export function HomePage() {
  const featuredProjects = getCmsProjects().filter((p) => p.published !== false);
  const faqs = getCmsFaqs().filter((f) => f.published !== false);
  const testimonials = getCmsTestimonials().filter((t) => t.published !== false);
  const [openFaqId, setOpenFaqId] = useState<string>(faqs[0]?.id ?? '');

  const serviceIcons = {
    residential: Home,
    commercial: Building2,
    industrial: Factory,
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#E0F2FE]/60 via-white to-white pt-10 pb-16 sm:pt-14 sm:pb-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#0B3D2E]/15 bg-white px-4 py-1.5 text-xs font-bold text-[#0B3D2E] shadow-sm">
                <BadgeCheck className="h-4 w-4 text-[#16A34A]" />
                MNRE Empanelled Rooftop Solar EPC • PM Surya Ghar Ready
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-5xl lg:text-[3.35rem] lg:leading-[1.08]">
                Power Your Home With{' '}
                <span className="text-[#0B3D2E] underline decoration-[#F59E0B] decoration-4 underline-offset-8">
                  Clean Solar Energy.
                </span>
              </h1>

              <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Cut monthly electricity bills by up to 90% with cyclone-tested rooftop solar
                engineered for Indian weather. Enjoy ₹78,000 government subsidy assistance,
                72-hour installation, and a 25-year performance warranty.
              </p>

              <div className="flex flex-col gap-3.5 pt-2 sm:flex-row sm:items-center">
                <Link
                  to="/solar-calculator"
                  className="inline-flex items-center justify-center gap-2.5 rounded-2xl bg-[#F59E0B] px-6 py-4 text-sm font-extrabold text-[#0F172A] shadow-lg shadow-amber-500/25 transition-all hover:bg-amber-400 hover:-translate-y-0.5"
                >
                  <Calculator className="h-4 w-4" />
                  Calculate Your Solar Savings
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/projects"
                  className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-[#0F172A] shadow-sm transition-all hover:border-[#0B3D2E] hover:bg-slate-50"
                >
                  Explore Our Projects
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold text-slate-600">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                  Zero-Leakage Mounting
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                  0% Down EMI Options
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-[#16A34A]" />
                  End-to-End DISCOM Net Metering
                </span>
              </div>
            </div>

            {/* Hero Photography Card */}
            <div className="lg:col-span-6">
              <div className="relative">
                <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white p-2 shadow-2xl shadow-slate-900/10">
                  <img
                    src="/images/hero-solar.jpg"
                    alt="Modern Indian home rooftop with elevated monocrystalline solar pergola"
                    className="h-[320px] w-full rounded-2xl object-cover sm:h-[430px]"
                  />
                </div>

                {/* Floating Stat Card 1 */}
                <div className="mt-4 grid grid-cols-2 gap-3 sm:mt-0 sm:block">
                  <div className="sm:absolute sm:-bottom-5 sm:-left-5 rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-slate-900/10">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-100 text-[#16A34A]">
                        <IndianRupee className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">Avg. Bill Savings</p>
                        <p className="text-lg font-extrabold text-[#0F172A]">Up to 90% Off</p>
                      </div>
                    </div>
                  </div>

                  {/* Floating Stat Card 2 */}
                  <div className="sm:absolute sm:top-6 sm:-right-4 rounded-2xl border border-amber-200 bg-white/95 backdrop-blur p-4 shadow-xl shadow-slate-900/10">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-amber-100 text-amber-700">
                        <Sun className="h-5 w-5" />
                      </div>
                      <div>
                        <p className="text-xs font-semibold text-slate-500">Govt. Subsidy</p>
                        <p className="text-lg font-extrabold text-[#0B3D2E]">₹78,000 DBT</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. TRUST STATISTICS */}
      <section className="bg-[#0B3D2E] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_STATS.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm"
              >
                <p className="text-3xl font-extrabold tracking-tight text-[#F59E0B] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1.5 text-sm font-bold text-white">{stat.label}</p>
                <p className="mt-0.5 text-xs text-emerald-100/75">{stat.sublabel}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. RESIDENTIAL, COMMERCIAL & INDUSTRIAL SERVICES */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0B3D2E]">
                Tailored Solar Engineering
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Built for Every Indian Rooftop
              </h2>
              <p className="mt-2 max-w-2xl text-base text-slate-600">
                Whether powering an independent villa, a busy diagnostic centre, or a multi-bay
                manufacturing shed, every SuryaGrid plant is custom-designed for maximum yield.
              </p>
            </div>
            <Link
              to="/solar-calculator"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#0B3D2E] hover:text-[#14533F]"
            >
              Estimate your system size
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-3">
            {SOLAR_SERVICES.map((service) => {
              const Icon = serviceIcons[service.slug];
              return (
                <Link
                  key={service.slug}
                  to={`/services/${service.slug}`}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#0B3D2E]/30 hover:shadow-xl"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={service.heroImage}
                      alt={service.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3 py-1 text-xs font-bold text-[#0B3D2E] shadow">
                      <Icon className="h-3.5 w-3.5 text-[#F59E0B]" />
                      {service.capacityRange}
                    </div>
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-xs font-bold uppercase tracking-wider text-amber-600">
                      {service.tagline}
                    </p>
                    <h3 className="mt-1.5 text-xl font-bold text-[#0F172A] group-hover:text-[#0B3D2E]">
                      {service.name}
                    </h3>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">
                      {service.description}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 text-xs font-semibold text-slate-600">
                      <span>Payback: {service.avgPayback}</span>
                      <span className="inline-flex items-center gap-1 font-bold text-[#0B3D2E]">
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

      {/* 4. HOW SOLAR WORKS (4 STEPS) */}
      <section className="bg-[#E0F2FE]/35 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#0B3D2E] shadow-sm">
              <Zap className="h-3.5 w-3.5 text-[#F59E0B]" />
              Hassle-Free 4-Step Delivery
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              How Going Solar Works With SuryaGrid
            </h2>
            <p className="mt-2 text-base text-slate-600">
              From your initial roof survey to net-meter activation, one dedicated project engineer
              handles everything.
            </p>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HOW_IT_WORKS_STEPS.map((item) => (
              <div
                key={item.step}
                className="relative rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#0B3D2E] text-sm font-extrabold text-[#F59E0B]">
                    {item.step}
                  </span>
                  <span className="rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#0B3D2E]">
                    {item.duration}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-bold text-[#0F172A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. FEATURED INSTALLATION PROJECTS */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-[#0B3D2E]">
                Verified Engineering Portfolio
              </span>
              <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Featured Solar Installations
              </h2>
            </div>
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-bold text-[#0B3D2E] shadow-sm transition-colors hover:bg-slate-50"
            >
              View All {featuredProjects.length} Projects
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.slice(0, 3).map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-x-3 bottom-3 flex items-center justify-between">
                    <span className="rounded-full bg-[#0B3D2E]/90 px-3 py-1 text-xs font-bold text-white backdrop-blur capitalize">
                      {project.category}
                    </span>
                    <span className="rounded-full bg-white/95 px-3 py-1 text-xs font-extrabold text-[#0F172A] shadow">
                      {project.capacityKw} kW
                    </span>
                  </div>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                    {project.city}, {project.state}
                  </div>
                  <h3 className="mt-1.5 text-lg font-bold text-[#0F172A] group-hover:text-[#0B3D2E]">
                    {project.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm text-slate-600 line-clamp-2">
                    {project.summary}
                  </p>
                  <div className="mt-5 grid grid-cols-2 gap-3 rounded-2xl bg-slate-50 p-3 text-xs">
                    <div>
                      <p className="text-slate-500">Monthly Savings</p>
                      <p className="font-extrabold text-[#16A34A]">
                        {formatInr(project.monthlySavingsInr)}/mo
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Payback Period</p>
                      <p className="font-extrabold text-[#0F172A]">{project.paybackYears} yrs</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. GOVERNMENT SUBSIDY INFORMATION */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-3xl bg-[#0B3D2E] text-white shadow-2xl">
            <div className="grid items-center gap-8 p-8 sm:p-12 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F59E0B] px-3.5 py-1 text-xs font-extrabold text-[#0F172A]">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  PM Surya Ghar: Muft Bijli Yojana
                </span>
                <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
                  Claim Up to ₹78,000 Direct Bank Subsidy on Home Solar
                </h2>
                <p className="text-sm leading-relaxed text-emerald-100/85 sm:text-base">
                  Under the Government of India’s national rooftop solar scheme, eligible
                  households receive Direct Benefit Transfer (DBT) within 30 days of net-meter
                  commissioning. SuryaGrid handles your entire portal filing and ALMM compliance.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <Link
                    to="/subsidy"
                    className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#0B3D2E] transition-colors hover:bg-[#E0F2FE]"
                  >
                    Check Subsidy Eligibility
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    to="/solar-calculator"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-white/20"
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
                      <p className="text-xs text-emerald-100/75">{slab.note}</p>
                    </div>
                    <span className="rounded-xl bg-[#F59E0B] px-3 py-1.5 text-xs font-extrabold text-[#0F172A]">
                      {slab.amount}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. TESTIMONIALS (CLEARLY LABELLED DEMO CONTENT) */}
      <section className="bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-800">
                <Sparkles className="h-3.5 w-3.5" />
                Demo Testimonials — Illustrative Customer Stories
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Real Bill Reductions Across India
              </h2>
            </div>
            <p className="text-xs font-medium text-slate-500">
              Note: Profiles below use illustrative demo data for this frontend showcase.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {testimonials.map((t) => (
              <div
                key={t.id}
                className="flex flex-col justify-between rounded-3xl border border-slate-200 bg-white p-6 shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#E0F2FE] px-2.5 py-1 text-[11px] font-bold text-[#0B3D2E]">
                      {t.demoLabel}
                    </span>
                    <span className="text-xs font-bold text-slate-500 capitalize">
                      {t.category}
                    </span>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-slate-700">“{t.quote}”</p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between rounded-2xl bg-emerald-50/70 px-4 py-3 text-xs">
                    <div>
                      <p className="text-slate-500">Before Solar</p>
                      <p className="font-bold text-slate-700 line-through">
                        {formatInr(t.monthlyBillBefore)}/mo
                      </p>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#16A34A]" />
                    <div className="text-right">
                      <p className="text-slate-500">After Solar</p>
                      <p className="font-extrabold text-[#16A34A]">
                        {formatInr(t.monthlyBillAfter)}/mo
                      </p>
                    </div>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#0F172A]">{t.name}</p>
                    <p className="text-xs text-slate-500">
                      {t.systemSize} • {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8. FAQ ACCORDION */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-[#0B3D2E]">
              Questions Answered
            </span>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-10 space-y-3">
            {faqs.map((faq) => {
              const isOpen = openFaqId === faq.id;
              return (
                <div
                  key={faq.id}
                  className="overflow-hidden rounded-2xl border border-slate-200 bg-white transition-shadow hover:shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-amber-600">
                        {faq.category}
                      </span>
                      <p className="mt-0.5 text-base font-bold text-[#0F172A]">{faq.question}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#0B3D2E]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-slate-100 px-6 py-4 text-sm leading-relaxed text-slate-600 bg-slate-50/60">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 9. CONTACT SECTION */}
      <section id="contact" className="bg-[#E0F2FE]/45 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5 space-y-6">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold text-[#0B3D2E] shadow-sm">
                <Leaf className="h-3.5 w-3.5 text-[#16A34A]" />
                Speak With a Solar Engineer
              </span>
              <h2 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
                Ready to Lock In 25 Years of Clean Savings?
              </h2>
              <p className="text-base leading-relaxed text-slate-600">
                Share your average monthly electricity bill and city. We will generate a custom
                3D shadow layout, subsidy calculation, and payback schedule at zero cost.
              </p>

              <div className="space-y-4 rounded-3xl border border-slate-200/80 bg-white p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-[#0B3D2E]/10 p-2.5 text-[#0B3D2E]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-400">Solar Desk</p>
                    <p className="text-sm font-bold text-[#0F172A]">{BRAND.phone}</p>
                    <p className="text-xs text-slate-500">Mon–Sat, 9:00 AM – 7:00 PM IST</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="rounded-xl bg-amber-100 p-2.5 text-amber-700">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase text-slate-400">Headquarters</p>
                    <p className="text-sm font-semibold text-[#0F172A]">{BRAND.headquarters}</p>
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
