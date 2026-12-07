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
          <h1 className="font-display text-2xl font-extrabold text-[#17152D]">
            CMS • Blog Posts
          </h1>
          <p className="text-xs text-[#77748A]">
            Create, edit, publish, or unpublish articles in the Solar Knowledge Hub.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="btn-press inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-4 py-2.5 text-xs font-bold text-white shadow-md hover:brightness-110"
        >
          <Plus className="h-4 w-4" />
          New Article
        </button>
      </div>

      <div className="flex flex-col gap-3 rounded-[22px] border border-[#7657F6]/12 bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-1.5">
          {['All', ...CATEGORIES].map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategoryFilter(cat)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                categoryFilter === cat
                  ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white'
                  : 'bg-[#F7F4FF] text-[#77748A] hover:bg-[#EEE9FF]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
        <div className="relative">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search posts..."
            className="w-full sm:w-60 rounded-full border border-[#7657F6]/15 bg-[#F7F4FF]/40 pl-9 pr-3 py-2 text-xs outline-none"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {filtered.map((post) => (
          <div
            key={post.slug}
            className="bubbly-card flex gap-4 bg-white p-4"
          >
            <img
              src={post.image}
              alt={post.title}
              className="h-24 w-24 shrink-0 rounded-2xl object-cover"
            />
            <div className="flex flex-1 flex-col justify-between min-w-0">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-bold text-[#FF7D91]">{post.category}</span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-[10px] font-bold ${
                      post.published !== false
                        ? 'bg-[#32BFA0]/15 text-[#32BFA0]'
                        : 'bg-[#F7F4FF] text-[#77748A]'
                    }`}
                  >
                    {post.published !== false ? 'Published' : 'Draft'}
                  </span>
                </div>
                <h3 className="mt-1 font-display text-sm font-extrabold text-[#17152D] line-clamp-2">
                  {post.title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#77748A]">
                  {post.author} • {post.publishedAt}
                </p>
              </div>
              <div className="mt-2 flex items-center justify-between pt-2 border-t border-[#EEE9FF]">
                <button
                  type="button"
                  onClick={() => togglePublish(post.slug)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#77748A] hover:text-[#5336C9]"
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
                    className="rounded-full p-1.5 text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#5336C9]"
                  >
                    <Edit3 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.slug)}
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
          <div className="w-full max-w-lg rounded-[28px] border border-[#7657F6]/20 bg-white p-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-extrabold text-[#17152D]">
                {editingSlug ? 'Edit Article' : 'Create Article'}
              </h2>
              <button
                type="button"
                onClick={() => setFormOpen(false)}
                className="rounded-full p-1 text-[#77748A] hover:bg-[#F7F4FF]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <form onSubmit={handleSave} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="mb-1 block font-bold text-[#77748A]">Headline *</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3 py-2 outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block font-bold text-[#77748A]">Category</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogArticle['category'])}
                    className="w-full rounded-2xl border border-[#7657F6]/15 bg-white px-2.5 py-2"
                  >
                    {CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block font-bold text-[#77748A]">Author</label>
                  <input
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="w-full rounded-2xl border border-[#7657F6]/15 px-3 py-2"
                  />
                </div>
              </div>
              <div>
                <label className="mb-1 block font-bold text-[#77748A]">Cover Image URL *</label>
                <input
                  type="text"
                  value={image}
                  onChange={(e) => setImage(e.target.value)}
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3 py-2"
                />
                {image && (
                  <img
                    src={image}
                    alt="Preview"
                    className="mt-2 h-24 w-full rounded-2xl border border-[#EEE9FF] object-cover"
                  />
                )}
              </div>
              <div>
                <label className="mb-1 block font-bold text-[#77748A]">Excerpt *</label>
                <textarea
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3 py-2"
                />
              </div>
              <div>
                <label className="mb-1 block font-bold text-[#77748A]">Article Body</label>
                <textarea
                  rows={4}
                  value={bodyText}
                  onChange={(e) => setBodyText(e.target.value)}
                  placeholder="Write paragraphs separated by newlines..."
                  className="w-full rounded-2xl border border-[#7657F6]/15 px-3 py-2"
                />
              </div>
              <label className="flex items-center gap-2 font-bold text-[#17152D]">
                <input
                  type="checkbox"
                  checked={published}
                  onChange={(e) => setPublished(e.target.checked)}
                  className="h-4 w-4 accent-[#7657F6]"
                />
                Published on website
              </label>
              {error && <p className="font-semibold text-[#FF7D91]">{error}</p>}
              <button
                type="submit"
                className="btn-press w-full rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] py-3 font-bold text-white hover:brightness-110"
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
