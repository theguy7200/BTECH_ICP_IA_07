import React, { useMemo, useState } from 'react';
import { Edit3, Eye, EyeOff, Plus, Search, Trash2, X } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getCmsFaqs, saveCmsFaqs } from '../store/adminStore';
import type { FaqItem } from '../types/solar';

export function AdminCmsFaqsPage() {
  const { showToast } = useToast();
  const [faqs, setFaqs] = useState<FaqItem[]>(() => getCmsFaqs());
  const [search, setSearch] = useState('');
  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [question, setQuestion] = useState('');
  const [answer, setAnswer] = useState('');
  const [category, setCategory] = useState('Subsidy & Cost');
  const [published, setPublished] = useState(true);
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return faqs.filter(
      (f) =>
        !q ||
        f.question.toLowerCase().includes(q) ||
        f.answer.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q)
    );
  }, [faqs, search]);

  const openCreate = () => {
    setEditingId(null);
    setQuestion('');
    setAnswer('');
    setCategory('Subsidy & Cost');
    setPublished(true);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (f: FaqItem) => {
    setEditingId(f.id);
    setQuestion(f.question);
    setAnswer(f.answer);
    setCategory(f.category);
    setPublished(f.published ?? true);
    setError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (question.trim().length < 6 || answer.trim().length < 10) {
      setError('Both question and detailed answer are required.');
      return;
    }

    let next: FaqItem[];
    if (editingId) {
      next = faqs.map((f) =>
        f.id === editingId
          ? {
              ...f,
              question: question.trim(),
              answer: answer.trim(),
              category: category.trim(),
              published,
            }
          : f
      );
      showToast({ type: 'success', title: 'FAQ updated' });
    } else {
      next = [
        {
          id: `faq-${Date.now()}`,
          question: question.trim(),
          answer: answer.trim(),
          category: category.trim(),
          published,
        },
        ...faqs,
      ];
      showToast({ type: 'success', title: 'FAQ added' });
    }

    setFaqs(next);
    saveCmsFaqs(next);
    setFormOpen(false);
  };

  const togglePublish = (id: string) => {
    const next = faqs.map((f) =>
      f.id === id ? { ...f, published: !(f.published ?? true) } : f
    );
    setFaqs(next);
    saveCmsFaqs(next);
    showToast({ type: 'info', title: 'FAQ visibility toggled' });
  };

  const handleDelete = (id: string) => {
    const next = faqs.filter((f) => f.id !== id);
    setFaqs(next);
    saveCmsFaqs(next);
    showToast({ type: 'info', title: 'FAQ deleted' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">CMS • FAQs</h1>
          <p className="text-xs text-slate-500">
            Manage frequently asked solar questions displayed on the home page.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14533F]"
        >
          <Plus className="h-4 w-4 text-[#F59E0B]" />
          Add FAQ
        </button>
      </div>

      <div className="relative max-w-sm">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search FAQs..."
          className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-3 py-2 text-xs outline-none"
        />
      </div>

      <div className="space-y-3">
        {filtered.map((faq) => (
          <div
            key={faq.id}
            className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-bold uppercase text-amber-600">
                    {faq.category}
                  </span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      faq.published !== false
                        ? 'bg-emerald-100 text-[#16A34A]'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {faq.published !== false ? 'Published' : 'Hidden'}
                  </span>
                </div>
                <h3 className="mt-1 text-sm font-bold text-[#0F172A]">{faq.question}</h3>
                <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{faq.answer}</p>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => togglePublish(faq.id)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  title="Toggle publish"
                >
                  {faq.published !== false ? (
                    <EyeOff className="h-4 w-4" />
                  ) : (
                    <Eye className="h-4 w-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(faq)}
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(faq.id)}
                  className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {formOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-md rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                {editingId ? 'Edit FAQ' : 'Add FAQ'}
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
                <label className="mb-1 block font-bold text-slate-600">Category</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-600">Question *</label>
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-600">Answer *</label>
                <textarea
                  rows={4}
                  value={answer}
                  onChange={(e) => setAnswer(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <label className="flex items-center gap-2 font-bold text-slate-700">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#0B3D2E]"
                />
                Published
              </label>
              {error && <p className="font-semibold text-red-600">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B3D2E] py-3 font-bold text-white hover:bg-[#14533F]"
              >
                Save FAQ
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
