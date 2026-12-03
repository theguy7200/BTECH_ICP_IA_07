import { Link, useParams } from 'react-router-dom';
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Factory,
  Home,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import { LeadCaptureForm } from '../components/LeadCaptureForm';
import { SOLAR_SERVICES } from '../data/solarData';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const service =
    SOLAR_SERVICES.find((s) => s.slug === slug) ?? SOLAR_SERVICES[0];

  const icons = {
    residential: Home,
    commercial: Building2,
    industrial: Factory,
  };
  const ActiveIcon = icons[service.slug];

  return (
    <div className="bg-white">
      {/* Service Switcher Bar */}
      <div className="border-b border-slate-200 bg-slate-50/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-slate-400">
            Solutions:
          </span>
          {SOLAR_SERVICES.map((item) => {
            const Icon = icons[item.slug];
            const active = item.slug === service.slug;
            return (
              <Link
                key={item.slug}
                to={`/services/${item.slug}`}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs font-bold transition-all ${
                  active
                    ? 'bg-[#0B3D2E] text-white shadow-sm'
                    : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0B3D2E]/30'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {item.name}
              </Link>
            );
          })}
        </div>
      </div>

      {/* Hero */}
      <section className="bg-gradient-to-b from-[#E0F2FE]/50 to-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-[#0B3D2E] border border-slate-200 shadow-sm">
                <ActiveIcon className="h-4 w-4 text-[#F59E0B]" />
                {service.tagline}
              </div>
              <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
                {service.headline}
              </h1>
              <p className="text-base leading-relaxed text-slate-600">{service.description}</p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] font-semibold text-slate-400">Capacity</p>
                  <p className="mt-1 text-sm font-extrabold text-[#0B3D2E]">
                    {service.capacityRange}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] font-semibold text-slate-400">Avg. Payback</p>
                  <p className="mt-1 text-sm font-extrabold text-[#16A34A]">
                    {service.avgPayback}
                  </p>
                </div>
                <div className="rounded-2xl border border-slate-200 bg-white p-3.5">
                  <p className="text-[11px] font-semibold text-slate-400">Starts At</p>
                  <p className="mt-1 text-sm font-extrabold text-[#0F172A]">
                    ₹{(service.startingPricePerKw / 1000).toFixed(1)}k / kW
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-semibold text-[#0B3D2E]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#16A34A]" />
                {service.subsidyNote}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-2 shadow-xl">
                <img
                  src={service.heroImage}
                  alt={service.name}
                  className="h-[320px] w-full rounded-2xl object-cover sm:h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Ideal For */}
      <section className="py-14 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#0B3D2E]">
                Who This Is Built For
              </span>
              <h2 className="text-2xl font-extrabold text-[#0F172A]">
                Ideal Applications
              </h2>
              <ul className="space-y-3 pt-2">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link
                  to="/solar-calculator"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-bold text-[#0F172A] hover:bg-amber-400"
                >
                  Open ROI Calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
              {service.deliverables.map((d) => (
                <div
                  key={d.title}
                  className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6 transition-all hover:bg-white hover:shadow-md"
                >
                  <h3 className="text-base font-bold text-[#0F172A]">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{d.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Package Tiers */}
      <section className="bg-slate-50 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-extrabold text-[#0F172A]">
              Popular {service.slug === 'residential' ? 'Home' : service.slug === 'commercial' ? 'Commercial' : 'Industrial'} Configurations
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Every system includes structural engineering, DC/AC protection, and DISCOM paperwork.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {service.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-3xl p-7 transition-all ${
                  tier.recommended
                    ? 'border-2 border-[#0B3D2E] bg-white shadow-xl'
                    : 'border border-slate-200 bg-white shadow-sm'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
                      {tier.capacity}
                    </span>
                    {tier.recommended && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#0B3D2E] px-2.5 py-1 text-[11px] font-bold text-white">
                        <Sparkles className="h-3 w-3 text-[#F59E0B]" />
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 text-xl font-extrabold text-[#0F172A]">{tier.name}</h3>
                  <p className="mt-2 text-base font-extrabold text-[#0B3D2E]">
                    {tier.priceEstimate}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#service-quote"
                  className={`mt-6 inline-flex items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-bold transition-colors ${
                    tier.recommended
                      ? 'bg-[#F59E0B] text-[#0F172A] hover:bg-amber-400'
                      : 'bg-slate-100 text-[#0F172A] hover:bg-slate-200'
                  }`}
                >
                  Request Custom Proposal
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Embedded Lead Form */}
      <section id="service-quote" className="py-16 bg-white">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <LeadCaptureForm
            defaultPropertyType={service.slug}
            source="service"
            title={`Request a Custom ${service.name} Proposal`}
          />
        </div>
      </section>
    </div>
  );
}
