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
  const service = SOLAR_SERVICES.find((s) => s.slug === slug) ?? SOLAR_SERVICES[0];

  const icons = {
    residential: Home,
    commercial: Building2,
    industrial: Factory,
  };
  const ActiveIcon = icons[service.slug];

  return (
    <div className="bg-[#FFF9F4]">
      {/* Service Switcher Bar */}
      <div className="border-b border-[#7657F6]/10 bg-[#F7F4FF]/80">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-2 px-4 py-3 sm:px-6 lg:px-8">
          <span className="mr-2 text-xs font-bold uppercase tracking-wider text-[#77748A]">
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
                    ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-sm'
                    : 'border border-[#7657F6]/15 bg-white text-[#77748A] hover:text-[#17152D]'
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
      <section className="bg-gradient-to-br from-[#F7F4FF] via-[#FFF9F4] to-[#FFE0D2]/45 py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#7657F6]/20 bg-white px-4 py-1.5 text-xs font-bold text-[#5336C9] shadow-xs">
                <ActiveIcon className="h-4 w-4 text-[#FF7D91]" />
                {service.tagline}
              </div>
              <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                {service.headline}
              </h1>
              <p className="text-base leading-relaxed text-[#77748A]">{service.description}</p>

              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                  <p className="text-[11px] font-bold text-[#77748A]">Capacity</p>
                  <p className="mt-1 text-sm font-extrabold text-[#5336C9]">
                    {service.capacityRange}
                  </p>
                </div>
                <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                  <p className="text-[11px] font-bold text-[#77748A]">Avg. Payback</p>
                  <p className="mt-1 text-sm font-extrabold text-[#32BFA0]">
                    {service.avgPayback}
                  </p>
                </div>
                <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                  <p className="text-[11px] font-bold text-[#77748A]">Starts At</p>
                  <p className="mt-1 text-sm font-extrabold text-[#17152D]">
                    ₹{(service.startingPricePerKw / 1000).toFixed(1)}k / kW
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl border border-[#32BFA0]/30 bg-[#32BFA0]/10 px-4 py-3 text-xs font-semibold text-[#17152D]">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#32BFA0]" />
                {service.subsidyNote}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-[28px] border-4 border-white bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(83,54,201,0.22)]">
                <img
                  src={service.heroImage}
                  alt={service.name}
                  className="h-[320px] w-full rounded-[22px] object-cover sm:h-[400px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deliverables & Ideal For */}
      <section className="py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4 space-y-4">
              <span className="text-xs font-bold uppercase tracking-widest text-[#7657F6]">
                Who This Is Built For
              </span>
              <h2 className="font-display text-2xl font-extrabold text-[#17152D]">
                Ideal Applications
              </h2>
              <ul className="space-y-3 pt-2">
                {service.idealFor.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#17152D]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32BFA0]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="pt-4">
                <Link
                  to="/solar-calculator"
                  className="btn-press inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-6 py-3 text-sm font-bold text-white shadow-md hover:brightness-110"
                >
                  Open ROI Calculator
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-8 grid gap-5 sm:grid-cols-2">
              {service.deliverables.map((d) => (
                <div key={d.title} className="bubbly-card bg-white p-6">
                  <h3 className="font-display text-base font-extrabold text-[#17152D]">
                    {d.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#77748A]">{d.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Package Tiers */}
      <section className="bg-[#F7F4FF] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold text-[#17152D]">
              Popular{' '}
              {service.slug === 'residential'
                ? 'Home'
                : service.slug === 'commercial'
                  ? 'Commercial'
                  : 'Industrial'}{' '}
              Configurations
            </h2>
            <p className="mt-2 text-sm text-[#77748A]">
              Every system includes structural engineering, DC/AC protection, and DISCOM paperwork.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {service.tiers.map((tier) => (
              <div
                key={tier.name}
                className={`flex flex-col justify-between rounded-[26px] p-7 transition-all ${
                  tier.recommended
                    ? 'border-2 border-[#7657F6] bg-white shadow-[0_24px_60px_-20px_rgba(118,87,246,0.28)]'
                    : 'border border-[#7657F6]/12 bg-white shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold uppercase tracking-wider text-[#FF7D91]">
                      {tier.capacity}
                    </span>
                    {tier.recommended && (
                      <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-3 py-1 text-[11px] font-bold text-white">
                        <Sparkles className="h-3 w-3 text-[#FFE0D2]" />
                        Most Popular
                      </span>
                    )}
                  </div>
                  <h3 className="mt-2 font-display text-xl font-extrabold text-[#17152D]">
                    {tier.name}
                  </h3>
                  <p className="mt-2 text-base font-extrabold text-[#5336C9]">
                    {tier.priceEstimate}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#EEE9FF] pt-5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-[#17152D]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32BFA0]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="#service-quote"
                  className={`btn-press mt-6 inline-flex items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition-all ${
                    tier.recommended
                      ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white hover:brightness-110'
                      : 'bg-[#F7F4FF] text-[#5336C9] hover:bg-[#EEE9FF]'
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
      <section id="service-quote" className="py-16">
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
