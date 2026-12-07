import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Search, Sun, Zap } from 'lucide-react';
import { SkeletonCard } from '../components/SkeletonCard';
import { getCmsProjects } from '../store/adminStore';
import { formatInr } from '../store/leadStore';
import type { PropertyCategory } from '../types/solar';

export function ProjectsPage() {
  const [filter, setFilter] = useState<'all' | PropertyCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const allPublishedProjects = useMemo(
    () => getCmsProjects().filter((p) => p.published !== false),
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
    <div className="bg-[#FFF9F4] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#7657F6]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-4 py-1 text-xs font-bold text-[#5336C9]">
              <Sun className="h-3.5 w-3.5 text-[#FF7D91]" />
              Commissioned Installations Across India
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
              Our Rooftop Solar Projects
            </h1>
            <p className="mt-2 text-base text-[#77748A]">
              Explore live performance case studies from Bengaluru villas to Pune industrial sheds.
            </p>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search city or project..."
              className="w-full sm:w-68 rounded-full border border-[#7657F6]/20 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#7657F6]"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2">
          {(['all', 'residential', 'commercial', 'industrial'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setFilter(cat)}
              className={`btn-press rounded-full px-5 py-2 text-xs font-bold capitalize transition-all ${
                filter === cat
                  ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-md'
                  : 'border border-[#7657F6]/15 bg-white text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#17152D]'
              }`}
            >
              {cat === 'all' ? `All Projects (${allPublishedProjects.length})` : cat}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="mt-12 rounded-[28px] border border-dashed border-[#7657F6]/30 bg-white p-12 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EEE9FF] text-[#5336C9]">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="mt-4 text-lg font-extrabold text-[#17152D]">
              No matching projects found
            </h3>
            <p className="mt-1 text-sm text-[#77748A]">
              Try clearing your search filter or switching to All Projects.
            </p>
            <button
              type="button"
              onClick={() => {
                setFilter('all');
                setSearchQuery('');
              }}
              className="btn-press mt-5 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-2.5 text-xs font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <Link
                key={project.slug}
                to={`/projects/${project.slug}`}
                className="bubbly-card group flex flex-col overflow-hidden bg-white"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <span className="rounded-full bg-[#17152D]/85 px-3 py-1 text-xs font-bold text-white capitalize backdrop-blur">
                      {project.category}
                    </span>
                  </div>
                  <div className="absolute bottom-3 right-3 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-extrabold text-[#5336C9] shadow">
                    {project.capacityKw} kW Plant
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-[#77748A]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF7D91]" />
                    {project.city}, {project.state}
                  </div>
                  <h2 className="mt-1.5 font-display text-xl font-extrabold text-[#17152D] group-hover:text-[#5336C9]">
                    {project.title}
                  </h2>
                  <p className="mt-2 flex-1 text-sm text-[#77748A] leading-relaxed">
                    {project.summary}
                  </p>

                  <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#F7F4FF] p-3.5 text-center text-xs">
                    <div>
                      <p className="text-[#77748A]">Yield/Yr</p>
                      <p className="font-extrabold text-[#17152D]">
                        {(project.annualGenerationKwh / 1000).toFixed(1)}k kWh
                      </p>
                    </div>
                    <div>
                      <p className="text-[#77748A]">Savings/Mo</p>
                      <p className="font-extrabold text-[#32BFA0]">
                        {formatInr(project.monthlySavingsInr)}
                      </p>
                    </div>
                    <div>
                      <p className="text-[#77748A]">Payback</p>
                      <p className="font-extrabold text-[#5336C9]">{project.paybackYears} yrs</p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-end text-xs font-bold text-[#7657F6]">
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
