import { Link, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Cpu,
  Leaf,
  MapPin,
  Sun,
  Wrench,
} from 'lucide-react';
import { FEATURED_PROJECTS } from '../data/solarData';
import { formatInr } from '../store/leadStore';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = FEATURED_PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#0F172A]">Project Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The installation case study you requested is unavailable.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Projects
        </Link>
      </div>
    );
  }

  const savingsPct = Math.round(
    ((project.billBeforeInr - project.billAfterInr) / project.billBeforeInr) * 100
  );

  return (
    <div className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0B3D2E]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        {/* Title & Hero */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#0B3D2E] px-3 py-1 text-xs font-bold text-white capitalize">
                {project.category} Solar
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#E0F2FE] px-3 py-1 text-xs font-bold text-[#0B3D2E]">
                <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                {project.city}, {project.state}
              </span>
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-slate-600">{project.summary}</p>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-200 p-3.5">
                <p className="text-[11px] font-semibold uppercase text-slate-400">Capacity</p>
                <p className="mt-1 text-lg font-extrabold text-[#0B3D2E]">{project.capacityKw} kW</p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-3.5">
                <p className="text-[11px] font-semibold uppercase text-slate-400">Savings/Mo</p>
                <p className="mt-1 text-lg font-extrabold text-[#16A34A]">
                  {formatInr(project.monthlySavingsInr)}
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-3.5">
                <p className="text-[11px] font-semibold uppercase text-slate-400">Payback</p>
                <p className="mt-1 text-lg font-extrabold text-[#0F172A]">
                  {project.paybackYears} Yrs
                </p>
              </div>
              <div className="rounded-2xl border border-slate-200 p-3.5">
                <p className="text-[11px] font-semibold uppercase text-slate-400">CO₂ Offset</p>
                <p className="mt-1 text-lg font-extrabold text-[#0F172A]">
                  {project.co2OffsetTonsPerYear} t/yr
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <img
              src={project.image}
              alt={project.title}
              className="h-[320px] w-full rounded-3xl object-cover shadow-xl sm:h-[380px]"
            />
          </div>
        </div>

        {/* Technical Specs + Bill Impact */}
        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="text-lg font-bold text-[#0F172A]">Site Challenge</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.challenge}</p>
              </div>
              <div className="border-t border-slate-200 pt-5">
                <h2 className="text-lg font-bold text-[#0F172A]">SuryaGrid Engineering Solution</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{project.solution}</p>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 sm:p-8">
              <h2 className="text-lg font-bold text-[#0F172A]">Key Outcomes &amp; Highlights</h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#16A34A]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
              <h3 className="text-base font-bold text-[#0F172A]">Hardware &amp; Execution Specs</h3>
              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <Sun className="mt-0.5 h-4 w-4 text-[#F59E0B]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">Solar Modules</dt>
                    <dd className="font-bold text-[#0F172A]">{project.panelSpec}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-4 w-4 text-[#0B3D2E]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">Inverter Architecture</dt>
                    <dd className="font-bold text-[#0F172A]">{project.inverterSpec}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Wrench className="mt-0.5 h-4 w-4 text-[#0B3D2E]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">Mounting Structure</dt>
                    <dd className="font-bold text-[#0F172A]">{project.mountingType}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarClock className="mt-0.5 h-4 w-4 text-[#16A34A]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">Execution Time</dt>
                    <dd className="font-bold text-[#0F172A]">{project.completionDays} Days</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Leaf className="mt-0.5 h-4 w-4 text-[#16A34A]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-400">Annual Clean Output</dt>
                    <dd className="font-bold text-[#0F172A]">
                      {project.annualGenerationKwh.toLocaleString('en-IN')} kWh/year
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-3xl bg-[#0B3D2E] p-6 text-white">
              <p className="text-xs font-bold uppercase tracking-wider text-emerald-200">
                Verified Monthly Bill Impact ({savingsPct}% Drop)
              </p>
              <div className="mt-4 flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-sm text-emerald-100">Before Solar</span>
                <span className="text-lg font-bold line-through text-emerald-200">
                  {formatInr(project.billBeforeInr)}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">After Solar</span>
                <span className="text-2xl font-extrabold text-[#F59E0B]">
                  {formatInr(project.billAfterInr)}
                </span>
              </div>

              <Link
                to="/solar-calculator"
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-extrabold text-[#0F172A] hover:bg-amber-400"
              >
                Calculate Similar Savings
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
