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
import { getCmsProjects } from '../store/adminStore';
import { formatInr } from '../store/leadStore';

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const project = getCmsProjects().find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#17152D]">Project Not Found</h1>
        <p className="mt-2 text-sm text-[#77748A]">
          The installation case study you requested is unavailable.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3 text-sm font-bold text-white"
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
    <div className="bg-[#FFF9F4] py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          to="/projects"
          className="inline-flex items-center gap-2 text-sm font-bold text-[#77748A] hover:text-[#5336C9]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Projects
        </Link>

        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-[#17152D] px-3.5 py-1 text-xs font-bold text-white capitalize">
                {project.category} Solar
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-[#EEE9FF] px-3.5 py-1 text-xs font-bold text-[#5336C9]">
                <MapPin className="h-3.5 w-3.5 text-[#FF7D91]" />
                {project.city}, {project.state}
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
              {project.title}
            </h1>
            <p className="text-base leading-relaxed text-[#77748A]">{project.summary}</p>

            <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-4">
              <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase text-[#77748A]">Capacity</p>
                <p className="mt-1 text-lg font-extrabold text-[#5336C9]">{project.capacityKw} kW</p>
              </div>
              <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase text-[#77748A]">Savings/Mo</p>
                <p className="mt-1 text-lg font-extrabold text-[#32BFA0]">
                  {formatInr(project.monthlySavingsInr)}
                </p>
              </div>
              <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase text-[#77748A]">Payback</p>
                <p className="mt-1 text-lg font-extrabold text-[#17152D]">
                  {project.paybackYears} Yrs
                </p>
              </div>
              <div className="rounded-[20px] border border-[#7657F6]/15 bg-white p-3.5">
                <p className="text-[11px] font-bold uppercase text-[#77748A]">CO₂ Offset</p>
                <p className="mt-1 text-lg font-extrabold text-[#17152D]">
                  {project.co2OffsetTonsPerYear} t/yr
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-[28px] border-4 border-white bg-white p-1.5 shadow-[0_24px_60px_-20px_rgba(83,54,201,0.22)]">
              <img
                src={project.image}
                alt={project.title}
                className="h-[320px] w-full rounded-[22px] object-cover sm:h-[380px]"
              />
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-[26px] border border-[#7657F6]/12 bg-[#F7F4FF] p-6 sm:p-8 space-y-5">
              <div>
                <h2 className="font-display text-lg font-extrabold text-[#17152D]">Site Challenge</h2>
                <p className="mt-2 text-sm leading-relaxed text-[#77748A]">{project.challenge}</p>
              </div>
              <div className="border-t border-[#7657F6]/15 pt-5">
                <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                  SuryaGrid Engineering Solution
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#77748A]">{project.solution}</p>
              </div>
            </div>

            <div className="rounded-[26px] border border-[#7657F6]/12 bg-white p-6 sm:p-8 shadow-xs">
              <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                Key Outcomes &amp; Highlights
              </h2>
              <ul className="mt-4 space-y-3">
                {project.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-3 text-sm text-[#17152D]">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#32BFA0]" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-[26px] border border-[#7657F6]/12 bg-white p-6 shadow-xs">
              <h3 className="font-display text-base font-extrabold text-[#17152D]">
                Hardware &amp; Execution Specs
              </h3>
              <dl className="mt-4 space-y-3.5 text-sm">
                <div className="flex items-start gap-3">
                  <Sun className="mt-0.5 h-4 w-4 text-[#FF7D91]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#77748A]">Solar Modules</dt>
                    <dd className="font-bold text-[#17152D]">{project.panelSpec}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Cpu className="mt-0.5 h-4 w-4 text-[#7657F6]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#77748A]">Inverter Architecture</dt>
                    <dd className="font-bold text-[#17152D]">{project.inverterSpec}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Wrench className="mt-0.5 h-4 w-4 text-[#5336C9]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#77748A]">Mounting Structure</dt>
                    <dd className="font-bold text-[#17152D]">{project.mountingType}</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <CalendarClock className="mt-0.5 h-4 w-4 text-[#32BFA0]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#77748A]">Execution Time</dt>
                    <dd className="font-bold text-[#17152D]">{project.completionDays} Days</dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Leaf className="mt-0.5 h-4 w-4 text-[#32BFA0]" />
                  <div>
                    <dt className="text-xs font-semibold text-[#77748A]">Annual Clean Output</dt>
                    <dd className="font-bold text-[#17152D]">
                      {project.annualGenerationKwh.toLocaleString('en-IN')} kWh/year
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="rounded-[26px] bg-gradient-to-br from-[#7657F6] to-[#5336C9] p-6 text-white shadow-xl">
              <p className="text-xs font-bold uppercase tracking-wider text-[#BFE8FF]">
                Verified Monthly Bill Impact ({savingsPct}% Drop)
              </p>
              <div className="mt-4 flex items-center justify-between border-b border-white/15 pb-3">
                <span className="text-sm text-[#EEE9FF]">Before Solar</span>
                <span className="text-lg font-bold line-through text-[#FFE0D2]">
                  {formatInr(project.billBeforeInr)}
                </span>
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-sm font-semibold text-white">After Solar</span>
                <span className="text-2xl font-extrabold text-[#BFE8FF]">
                  {formatInr(project.billAfterInr)}
                </span>
              </div>

              <Link
                to="/solar-calculator"
                className="btn-press mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#5336C9] hover:bg-[#EEE9FF]"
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
