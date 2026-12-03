import React, { useMemo, useState } from 'react';
import { Edit3, Eye, EyeOff, Plus, Search, Trash2, X } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getCmsProjects, saveCmsProjects } from '../store/adminStore';
import { formatInr } from '../store/leadStore';
import type { PropertyCategory, SolarProject } from '../types/solar';

export function AdminCmsProjectsPage() {
  const { showToast } = useToast();
  const [projects, setProjects] = useState<SolarProject[]>(() => getCmsProjects());
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<'all' | PropertyCategory>('all');

  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [formOpen, setFormOpen] = useState(false);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<PropertyCategory>('residential');
  const [city, setCity] = useState('Mathura');
  const [stateName, setStateName] = useState('Uttar Pradesh');
  const [capacityKw, setCapacityKw] = useState('5');
  const [monthlySavingsInr, setMonthlySavingsInr] = useState('4200');
  const [image, setImage] = useState('/images/hero-solar.jpg');
  const [summary, setSummary] = useState('');
  const [published, setPublished] = useState(true);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const filtered = useMemo(() => {
    return projects.filter((p) => {
      if (categoryFilter !== 'all' && p.category !== categoryFilter) return false;
      const q = search.trim().toLowerCase();
      if (q && !p.title.toLowerCase().includes(q) && !p.city.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [projects, categoryFilter, search]);

  const openCreate = () => {
    setEditingSlug(null);
    setTitle('');
    setCategory('residential');
    setCity('Mathura');
    setStateName('Uttar Pradesh');
    setCapacityKw('5');
    setMonthlySavingsInr('4200');
    setImage('/images/hero-solar.jpg');
    setSummary('');
    setPublished(true);
    setErrors({});
    setFormOpen(true);
  };

  const openEdit = (p: SolarProject) => {
    setEditingSlug(p.slug);
    setTitle(p.title);
    setCategory(p.category);
    setCity(p.city);
    setStateName(p.state);
    setCapacityKw(String(p.capacityKw));
    setMonthlySavingsInr(String(p.monthlySavingsInr));
    setImage(p.image);
    setSummary(p.summary);
    setPublished(p.published ?? true);
    setErrors({});
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: Record<string, string> = {};
    if (title.trim().length < 3) nextErr.title = 'Project title is required (min 3 chars).';
    if (!city.trim()) nextErr.city = 'City is required.';
    if (!image.trim()) nextErr.image = 'Image URL is required.';
    if (summary.trim().length < 10) nextErr.summary = 'Summary must be at least 10 characters.';
    if (Number(capacityKw) <= 0) nextErr.capacityKw = 'Capacity must be > 0.';
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) return;

    const kw = Number(capacityKw);
    const sav = Number(monthlySavingsInr) || 4000;

    let nextList: SolarProject[];
    if (editingSlug) {
      nextList = projects.map((p) =>
        p.slug === editingSlug
          ? {
              ...p,
              title: title.trim(),
              category,
              city: city.trim(),
              state: stateName.trim(),
              capacityKw: kw,
              monthlySavingsInr: sav,
              image: image.trim(),
              summary: summary.trim(),
              published,
            }
          : p
      );
      showToast({ type: 'success', title: 'Project updated in CMS' });
    } else {
      const slug = `${title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
      const newProj: SolarProject = {
        slug,
        title: title.trim(),
        category,
        city: city.trim(),
        state: stateName.trim(),
        capacityKw: kw,
        annualGenerationKwh: Math.round(kw * 1460),
        monthlySavingsInr: sav,
        paybackYears: 3.6,
        co2OffsetTonsPerYear: Number((kw * 1.2).toFixed(1)),
        panelSpec: 'Tier-1 540Wp N-Type TOPCon',
        inverterSpec: 'Smart On-Grid String Inverter',
        mountingType: 'Anodized Aluminum Structure',
        completionDays: 5,
        image: image.trim(),
        summary: summary.trim(),
        challenge: 'High monthly utility tariff and limited shadow-free terrace footprint.',
        solution: 'Engineered custom solar layout with non-penetrating mounting and net-metering.',
        billBeforeInr: Math.round(sav * 1.15),
        billAfterInr: Math.round(sav * 0.15),
        highlights: ['Turnkey DISCOM net-metering completed', '25-year performance warranty'],
        published,
      };
      nextList = [newProj, ...projects];
      showToast({ type: 'success', title: 'New project published to CMS' });
    }

    setProjects(nextList);
    saveCmsProjects(nextList);
    setFormOpen(false);
  };

  const togglePublish = (slug: string) => {
    const next = projects.map((p) =>
      p.slug === slug ? { ...p, published: !(p.published ?? true) } : p
    );
    setProjects(next);
    saveCmsProjects(next);
    showToast({ type: 'info', title: 'Project visibility updated' });
  };

  const handleDelete = (slug: string) => {
    const next = projects.filter((p) => p.slug !== slug);
    setProjects(next);
    saveCmsProjects(next);
    showToast({ type: 'info', title: 'Project removed from CMS' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">CMS • Solar Projects</h1>
          <p className="text-xs text-slate-500">
            Manage case studies displayed on the public portfolio. Changes persist in localStorage.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14533F]"
        >
          <Plus className="h-4 w-4 text-[#F59E0B]" />
          New Project
        </button>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {(['all', 'residential', 'commercial', 'industrial'] as const).map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold capitalize ${
                categoryFilter === cat
                  ? 'bg-[#0B3D2E] text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search projects..."
            className="w-full sm:w-64 rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs outline-none focus:border-[#0B3D2E]"
          />
        </div>
      </div>

      {/* List */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((p) => (
          <div
            key={p.slug}
            className="flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs"
          >
            <div className="relative h-40">
              <img src={p.image} alt={p.title} className="h-full w-full object-cover" />
              <span
                className={`absolute top-2.5 right-2.5 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                  p.published !== false
                    ? 'bg-[#16A34A] text-white'
                    : 'bg-slate-800/80 text-white'
                }`}
              >
                {p.published !== false ? 'Published' : 'Draft'}
              </span>
            </div>
            <div className="flex flex-1 flex-col p-4">
              <p className="text-[11px] font-bold uppercase text-amber-600">
                {p.category} • {p.capacityKw} kW
              </p>
              <h3 className="mt-1 text-sm font-extrabold text-[#0F172A]">{p.title}</h3>
              <p className="mt-1 text-xs text-slate-500">
                {p.city}, {p.state} • Saves {formatInr(p.monthlySavingsInr)}/mo
              </p>
              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3">
                <button
                  type="button"
                  onClick={() => togglePublish(p.slug)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#0B3D2E]"
                >
                  {p.published !== false ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Publish
                    </>
                  )}
                </button>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-[#0B3D2E]"
                    title="Edit"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p.slug)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Create/Edit Modal */}
      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                {editingSlug ? 'Edit Solar Project' : 'Create Solar Project'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-lg p-1 text-slate-400 hover:bg-slate-100"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-bold text-slate-600">Title *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none focus:border-[#0B3D2E]"
                />
                {errors.title && <p className="mt-1 text-red-600">{errors.title}</p>}
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                    className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2"
                  >
                    <option value="residential">Residential</option>
                    <option value="commercial">Commercial</option>
                    <option value="industrial">Industrial</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">City *</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">State</label>
                  <input
                    type="text"
                    value={stateName}
                    onChange={(e) => setStateName(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-2.5 py-2"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Capacity (kW) *</label>
                  <input
                    type="number"
                    step="0.1"
                    value={capacityKw}
                    onChange={(e) => setCapacityKw(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Monthly Savings (₹)</label>
                  <input
                    type="number"
                    value={monthlySavingsInr}
                    onChange={(e) => setMonthlySavingsInr(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-600">Image URL *</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  placeholder="/images/hero-solar.jpg or https://..."
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
                {image && (
                  <img
                    src={image}
                    alt="Preview"
                    className="mt-2 h-28 w-full rounded-xl border border-slate-200 object-cover"
                  />
                )}
                {errors.image && <p className="mt-1 text-red-600">{errors.image}</p>}
              </div>

              <div>
                <label className="mb-1 block font-bold text-slate-600">Summary *</label>
                <textarea
                  rows={3}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
                {errors.summary && <p className="mt-1 text-red-600">{errors.summary}</p>}
              </div>

              <label className="flex items-center gap-2 font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#0B3D2E]"
                />
                Publish immediately to public website
              </label>

              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B3D2E] py-3 font-bold text-white hover:bg-[#14533F]"
              >
                Save Project
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
