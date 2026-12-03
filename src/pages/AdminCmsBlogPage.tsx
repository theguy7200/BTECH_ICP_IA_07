import React, { useMemo, useState } from 'react';
import { Edit3, Eye, EyeOff, Plus, Search, Trash2, X } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getCmsBlogPosts, saveCmsBlogPosts } from '../store/adminStore';
import type { BlogArticle } from '../types/solar';

const CATEGORIES: BlogArticle['category'][] = [
  'Policy & Subsidy',
  'Solar Engineering',
  'Savings Guide',
  'Commercial Solar',
];

export function AdminCmsBlogPage() {
  const { showToast } = useToast();
  const [posts, setPosts] = useState<BlogArticle[]>(() => getCmsBlogPosts());
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('All');

  const [formOpen, setFormOpen] = useState(false);
  const [editingSlug, setEditingSlug] = useState<string | null>(null);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<BlogArticle['category']>('Policy & Subsidy');
  const [author, setAuthor] = useState('Ananya Deshmukh');
  const [image, setImage] = useState('/images/hero-solar.jpg');
  const [excerpt, setExcerpt] = useState('');
  const [bodyText, setBodyText] = useState('');
  const [published, setPublished] = useState(true);
  const [error, setError] = useState('');

  const filtered = useMemo(() => {
    return posts.filter((p) => {
      if (categoryFilter !== 'All' && p.category !== categoryFilter) return false;
      const q = search.trim().toLowerCase();
      if (q && !p.title.toLowerCase().includes(q) && !p.author.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [posts, categoryFilter, search]);

  const openCreate = () => {
    setEditingSlug(null);
    setTitle('');
    setCategory('Policy & Subsidy');
    setAuthor('Ananya Deshmukh');
    setImage('/images/engineer-inspection.jpg');
    setExcerpt('');
    setBodyText('');
    setPublished(true);
    setError('');
    setFormOpen(true);
  };

  const openEdit = (post: BlogArticle) => {
    setEditingSlug(post.slug);
    setTitle(post.title);
    setCategory(post.category);
    setAuthor(post.author);
    setImage(post.image);
    setExcerpt(post.excerpt);
    setBodyText(post.sections.map((s) => s.paragraphs.join('\n')).join('\n\n'));
    setPublished(post.published ?? true);
    setError('');
    setFormOpen(true);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim().length < 5 || excerpt.trim().length < 10 || !image.trim()) {
      setError('Title, image URL, and excerpt are required.');
      return;
    }

    const paragraphs = bodyText
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);

    let next: BlogArticle[];
    if (editingSlug) {
      next = posts.map((p) =>
        p.slug === editingSlug
          ? {
              ...p,
              title: title.trim(),
              category,
              author: author.trim() || 'SuryaGrid Editorial',
              image: image.trim(),
              excerpt: excerpt.trim(),
              published,
              sections:
                paragraphs.length > 0
                  ? [{ heading: 'Overview', paragraphs }]
                  : p.sections,
            }
          : p
      );
      showToast({ type: 'success', title: 'Blog post updated' });
    } else {
      const slug = `${title
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;
      const newPost: BlogArticle = {
        slug,
        title: title.trim(),
        category,
        publishedAt: new Date().toLocaleDateString('en-US', {
          month: 'long',
          day: 'numeric',
          year: 'numeric',
        }),
        readTime: '4 min read',
        author: author.trim() || 'SuryaGrid Editorial',
        authorRole: 'Solar Advisory Team',
        image: image.trim(),
        excerpt: excerpt.trim(),
        keyTakeaways: [excerpt.trim()],
        sections: [
          {
            heading: 'Key Insights',
            paragraphs: paragraphs.length > 0 ? paragraphs : [excerpt.trim()],
          },
        ],
        published,
      };
      next = [newPost, ...posts];
      showToast({ type: 'success', title: 'Blog post created' });
    }

    setPosts(next);
    saveCmsBlogPosts(next);
    setFormOpen(false);
  };

  const togglePublish = (slug: string) => {
    const next = posts.map((p) =>
      p.slug === slug ? { ...p, published: !(p.published ?? true) } : p
    );
    setPosts(next);
    saveCmsBlogPosts(next);
    showToast({ type: 'info', title: 'Post status updated' });
  };

  const handleDelete = (slug: string) => {
    const next = posts.filter((p) => p.slug !== slug);
    setPosts(next);
    saveCmsBlogPosts(next);
    showToast({ type: 'info', title: 'Blog post deleted' });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-extrabold text-[#0F172A]">CMS • Blog Posts</h1>
          <p className="text-xs text-slate-500">
            Create, edit, publish, or unpublish articles in the Solar Knowledge Hub.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-1.5 rounded-xl bg-[#0B3D2E] px-4 py-2.5 text-xs font-bold text-white hover:bg-[#14533F]"
        >
          <Plus className="h-4 w-4 text-[#F59E0B]" />
          New Article
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold ${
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
            placeholder="Search posts..."
            className="w-full sm:w-60 rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-xs outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((post) => (
          <div
            key={post.slug}
            className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-24 w-24 shrink-0 rounded-xl object-cover"
            />
            <div className="flex flex-1 flex-col justify-between min-w-0">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-amber-600">{post.category}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                      post.published !== false
                        ? 'bg-emerald-100 text-[#16A34A]'
                        : 'bg-slate-200 text-slate-600'
                    }`}
                  >
                    {post.published !== false ? 'Published' : 'Draft'}
                  </span>
                </div>
                <h3 className="mt-1 text-sm font-bold text-[#0F172A] line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {post.author} • {post.publishedAt}
                </p>
              </div>
              <div className="mt-2 flex items-center justify-between pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => togglePublish(post.slug)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-[#0B3D2E]"
                >
                  {post.published !== false ? (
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
                    onClick={() => openEdit(post)}
                    className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.slug)}
                    className="rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600"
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
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-xs">
          <div className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-extrabold text-[#0F172A]">
                {editingSlug ? 'Edit Article' : 'Create Article'}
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
                <label className="mb-1 block font-bold text-slate-600">Headline *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogArticle['category'])}
                    className="w-full rounded-xl border border-slate-200 bg-white px-2.5 py-2"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-slate-600">Author</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-600">Cover Image URL *</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
                {image && (
                  <img
                    src={image}
                    alt="Preview"
                    className="mt-2 h-24 w-full rounded-xl border border-slate-200 object-cover"
                  />
                )}
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-600">Excerpt *</label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-slate-600">Article Body</label>
                <textarea
                  rows={4}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Write paragraphs separated by newlines..."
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
                Published on website
              </label>
              {error && <p className="font-semibold text-red-600">{error}</p>}
              <button
                type="submit"
                className="w-full rounded-xl bg-[#0B3D2E] py-3 font-bold text-white hover:bg-[#14533F]"
              >
                Save Article
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
