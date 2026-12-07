import React, { useMemo, useState } from 'react';
import { Edit3, Eye, EyeOff, Plus, Search, Trash2, X } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getCmsTestimonials, saveCmsTestimonials } from '../store/adminStore';
import { formatInr } from '../store/leadStore';
import type { PropertyCategory, TestimonialDemo } from '../types/solar';

export function AdminCmsTestimonialsPage() {
  const { showToast } = useToast();
  const [items, setItems] = useState<TestimonialDemo[]>(() => getCmsTestimonials());
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [name, setName] = useState('');
  const [location, setLocation] = useState('');
  const [systemSize, setSystemSize] = useState('5 kW Elevated Pergola');
  const [category, setCategory] = useState<PropertyCategory>('residential');
  const [billBefore, setBillBefore] = useState('5500');
  const [billAfter, setBillAfter] = useState('450');
  const [quote, setQuote] = useState('');
  const [published, setPublished] = useState(true);
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return items.filter(
      (t) =>
        !q ||
        t.name.toLowerCase().includes(q) ||
        t.location.toLowerCase().includes(q) ||
        t.quote.toLowerCase().includes(q)
    );
  }, [items, search]);

  const openCreate = () => {
    setEditingId(null);
    setName('');
    setLocation('Mathura, UP');
    setSystemSize('4.32 kW Rooftop');
    setCategory('residential');
    setBillBefore('3000');
    setBillAfter('280');
    setQuote('');
    setPublished(true);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (t: TestimonialDemo) => {
    setEditingId(t.id);
    setName(t.name);
    setLocation(t.location);
    setSystemSize(t.systemSize);
    setCategory(t.category);
    setBillBefore(String(t.monthlyBillBefore));
    setBillAfter(String(t.monthlyBillAfter));
    setQuote(t.quote);
    setPublished(t.published ?? true);
    setError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || quote.trim().length < 10) {
      setError('Customer name and quote are required.');
      return;
    }

    let next: TestimonialDemo[];
    if (editingId) {
      next = items.map((t) =>
        t.id === editingId
          ? {
              ...t,
              name: name.trim(),
              location: location.trim(),
              systemSize: systemSize.trim(),
              category,
              monthlyBillBefore: Number(billBefore) || 3000,
              monthlyBillAfter: Number(billAfter) || 300,
              quote: quote.trim(),
              published,
            }
          : t
      );
      showToast({ type: 'success', title: 'Demo testimonial updated' });
    } else {
      next = [
        {
          id: `demo-${Date.now()}`,
          name: name.trim(),
          location: location.trim(),
          systemSize: systemSize.trim(),
          category,
          monthlyBillBefore: Number(billBefore) || 3000,
          monthlyBillAfter: Number(billAfter) || 300,
          quote: quote.trim(),
          demoLabel: 'Demo Profile • Illustrative Customer Story',
          published,
        },
        ...items,
      ];
      showToast({ type: 'success', title: 'Demo testimonial created' });
    }

    setItems(next);
    saveCmsTestimonials(next);
    setFormOpen(false);
  };

  const togglePublish = (id: string) => {
    const next = items.map((t) =>
      t.id === id ? { ...t, published: !(t.published ?? true) } : t
    );
    setItems(next);
    saveCmsTestimonials(next);
    showToast({ type: 'info', title: 'Testimonial status updated' });
  };

  const handleDelete = (id: string) => {
    const next = items.filter((t) => t.id !== id);
    setItems(next);
    saveCmsTestimonials(next);
    showToast({ type: 'info', title: 'Testimonial deleted' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="font-display text-2xl font-extrabold text-[#17152D]">
            CMS • Demo Testimonials
          </h1>
          <p className="text-xs text-[#77748A]">
            All stories remain clearly labelled as illustrative demo content on the public site.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="btn-press inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          Add Testimonial
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search testimonials..."
          className="w-full rounded-full border border-[#7657F6]/15 bg-white pl-9 pr-3 py-2 text-xs outline-none focus:border-[#7657F6]"
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map((t) => (
          <div
            key={t.id}
            className="bubbly-card flex flex-col justify-between bg-white p-5"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[#EEE9FF] px-2.5 py-0.5 text-[10px] font-bold text-[#5336C9]">
                  {t.demoLabel}
                </span>
                <span
                  className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                    t.published !== false
                      ? 'bg-[#32BFA0]/15 text-[#32BFA0]'
                      : 'bg-[#F7F4FF] text-[#77748A]'
                  }`}
                >
                  {t.published !== false ? 'Published' : 'Hidden'}
                </span>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[#17152D]/85">“{t.quote}”</p>
            </div>

            <div className="mt-4 space-y-3 border-t border-[#EEE9FF] pt-3">
              <div className="flex items-center justify-between text-xs">
                <div>
                  <p className="font-extrabold text-[#17152D]">{t.name}</p>
                  <p className="text-[11px] text-[#77748A]">
                    {t.systemSize} • {t.location}
                  </p>
                </div>
                <span className="font-extrabold text-[#32BFA0]">
                  {formatInr(t.monthlyBillBefore)} → {formatInr(t.monthlyBillAfter)}
                </span>
              </div>

              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => togglePublish(t.id)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#77748A] hover:text-[#5336C9]"
                >
                  {t.published !== false ? (
                    <>
                      <EyeOff className="h-3.5 w-3.5" /> Unpublish
                    </>
                  ) : (
                    <>
                      <Eye className="h-3.5 w-3.5" /> Publish
                    </>
                  )}
                </button>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => openEdit(t)}
                    className="rounded-full p-1.5 text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#5336C9]"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(t.id)}
                    className="rounded-full p-1.5 text-[#77748A] hover:bg-[#FFE0D2] hover:text-[#FF7D91]"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#17152D]/55 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-[28px] border border-[#7657F6]/20 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                {editingId ? 'Edit Demo Testimonial' : 'Add Demo Testimonial'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full p-1 text-[#77748A] hover:bg-[#F7F4FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-3 text-xs">
              <input
                type="text"
                placeholder="Customer Name *"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="text"
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="rounded-2xl border border-[#7657F6]/15 px-3.5 py-2"
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as PropertyCategory)}
                  className="rounded-2xl border border-[#7657F6]/15 bg-white px-2.5 py-2"
                >
                  <option value="residential">Residential</option>
                  <option value="commercial">Commercial</option>
                  <option value="industrial">Industrial</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="System Size (e.g. 5 kW Elevated)"
                value={systemSize}
                onChange={(e) => setSystemSize(e.target.value)}
                className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2"
              />
              <div className="grid grid-cols-2 gap-2.5">
                <input
                  type="number"
                  placeholder="Bill Before (₹)"
                  value={billBefore}
                  onChange={(e) => setBillBefore(e.target.value)}
                  className="rounded-2xl border border-[#7657F6]/15 px-3.5 py-2"
                />
                <input
                  type="number"
                  placeholder="Bill After (₹)"
                  value={billAfter}
                  onChange={(e) => setBillAfter(e.target.value)}
                  className="rounded-2xl border border-[#7657F6]/15 px-3.5 py-2"
                />
              </div>
              <textarea
                rows={3}
                placeholder="Customer quote *"
                value={quote}
                onChange={(e) => setQuote(e.target.value)}
                className="w-full rounded-2xl border border-[#7657F6]/15 px-3.5 py-2"
              />
              <label className="flex items-center gap-2 font-bold text-[#17152D]">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#7657F6]"
                />
                Published
              </label>
              {error && <p className="font-semibold text-[#FF7D91]">{error}</p>}
              <button
                type="submit"
                className="btn-press w-full rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] py-3 font-bold text-white hover:brightness-110"
              >
                Save Testimonial
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
