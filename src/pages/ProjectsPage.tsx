import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search, Sun, Zap } from 'lucide-react';
import { SkeletonCard } from '../components/SkeletonCard';
import { FEATURED_PROJECTS } from '../data/solarData';
import { formatInr } from '../store/leadStore';
import type { PropertyCategory } from '../types/solar';

export function ProjectsPage() {
  const [filter, setFilter] = useState<'all' | PropertyCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const allPublishedProjects = useMemo(
    () => FEATURED_PROJECTS.filter((p) => p.published !== false),
    []
  );

  useEffect(() => {
    const timer = window.setTimeout(() => setIsLoading(false), 320);
    return () => window.clearTimeout(timer);
  }, []);

  const filteredProjects = useMemo(() => {
    return allPublishedProjects.filter((project) => {
      const matchesCategory = filter === 'all' || project.category === filter;
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.city.toLowerCase().includes(q) ||
        project.state.toLowerCase().includes(q) ||
        project.panelSpec.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [allPublishedProjects, filter, searchQuery]);

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-200 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E0F2FE] px-3.5 py-1 text-xs font-bold text-[#0B3D2E]">
              <Sun className="h-3.5 w-3.5 text-[#F59E0B]" />
              Commissioned Installations Across India
            </span>
            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
              Our Rooftop Solar Projects
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Explore live performance case studies from Bengaluru villas to Pune industrial sheds.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search city or project..."
                className="w-full sm:w-64 rounded-xl border border-slate-200 pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#0B3D2E]"
              />
            </div>
          </div>
        </div>

        {/* Filter Chips */}
        <div className="mt-6 flex flex-wrap items-center gap-2">
          {(['all', 'residential', 'commercial', 'industrial'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`rounded-full px-4 py-2 text-xs font-bold capitalize transition-all ${
                filter === cat
                  ? 'bg-[#0B3D2E] text-white shadow-sm'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {cat === 'all' ? `All Projects (${allPublishedProjects.length})` : cat}
            </button>
          ))}
        </div>

        {/* Loading Skeletons */}
        {isLoading ? (
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filteredProjects.length === 0 ? (
          /* Empty State */
          <div className="mt-12 rounded-3xl border border-dashed border-slate-300 bg-slate-50/70 p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E0F2FE] text-[#0B3D2E]">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0F172A]">No matching projects found</h3>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search filter or switching to All Projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="mt-5 rounded-xl bg-[#0B3D2E] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#14533F]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          /* Project Cards */
          <div className="mt-8 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-full bg-[#0B3D2E]/90 px-3 py-1 text-xs font-bold text-white capitalize backdrop-blur">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 rounded-xl bg-white/95 px-3 py-1.5 text-xs font-extrabold text-[#0F172A] shadow">
                    {project.capacityKw} kW Plant
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <MapPin className="h-3.5 w-3.5 text-[#F59E0B]" />
                    {project.city}, {project.state}
                  </div>
                  <h2 className="mt-1.5 text-xl font-bold text-[#0F172A] group-hover:text-[#0B3D2E]">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-slate-50 p-3 text-center text-xs">
                    <div>
                      <p className="text-slate-500">Annual Yield</p>
                      <p className="font-extrabold text-[#0F172A]">
                        {(project.annualGenerationKwh / 1000).toFixed(1)}k kWh
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Savings/Mo</p>
                      <p className="font-extrabold text-[#16A34A]">
                        {formatInr(project.monthlySavingsInr)}
                      </p>
                    </div>
                    <div>
                      <p className="text-slate-500">Payback</p>
                      <p className="font-extrabold text-[#0B3D2E]">{project.paybackYears} yrs</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end text-xs font-bold text-[#0B3D2E]">
                    Read Case Study
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
