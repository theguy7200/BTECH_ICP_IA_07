import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search } from 'lucide-react';
import { SkeletonCard } from '../components/SkeletonCard';
import { getCmsBlogPosts } from '../store/adminStore';

export function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [loading, setLoading] = useState(true);
  const publishedPosts = useMemo(
    () => getCmsBlogPosts().filter((b) => b.published !== false),
    []
  );

  useEffect(() => {
    const t = window.setTimeout(() => setLoading(false), 280);
    return () => window.clearTimeout(t);
  }, []);

  const categories = [
    'All',
    'Policy & Subsidy',
    'Solar Engineering',
    'Savings Guide',
    'Commercial Solar',
  ];

  const filtered = useMemo(() => {
    return publishedPosts.filter((article) => {
      const catMatch = selectedCategory === 'All' || article.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const qMatch =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [publishedPosts, selectedCategory, searchQuery]);

  return (
    <div className="bg-[#FFF9F4] py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-[#7657F6]/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EEE9FF] px-4 py-1 text-xs font-bold text-[#5336C9]">
              <BookOpen className="h-3.5 w-3.5 text-[#FF7D91]" />
              SuryaGrid Knowledge Hub
            </span>
            <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
              Solar Insights, Policy Updates &amp; Engineering Guides
            </h1>
            <p className="mt-2 text-base text-[#77748A]">
              Practical guides written by our solar architects and DISCOM policy specialists.
            </p>
          </div>

          <div className="relative">
            <Search className="pointer-events-none absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#77748A]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles..."
              className="w-full sm:w-64 rounded-full border border-[#7657F6]/20 bg-white pl-10 pr-4 py-2.5 text-sm outline-none focus:border-[#7657F6]"
            />
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`btn-press rounded-full px-4 py-2 text-xs font-bold transition-all ${
                selectedCategory === cat
                  ? 'bg-gradient-to-r from-[#7657F6] to-[#5336C9] text-white shadow-sm'
                  : 'border border-[#7657F6]/15 bg-white text-[#77748A] hover:bg-[#F7F4FF] hover:text-[#17152D]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="mt-8 grid gap-7 md:grid-cols-2">
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filtered.length === 0 ? (
          <div className="mt-12 rounded-[28px] border border-dashed border-[#7657F6]/30 bg-white p-12 text-center">
            <h3 className="text-lg font-extrabold text-[#17152D]">No matching articles found</h3>
            <p className="mt-1 text-sm text-[#77748A]">
              Try a different keyword or select All categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
              }}
              className="btn-press mt-4 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-2 text-xs font-bold text-white"
            >
              Show All Articles
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-7 md:grid-cols-2">
            {filtered.map((article) => (
              <Link
                key={article.slug}
                to={`/blog/${article.slug}`}
                className="bubbly-card group flex flex-col overflow-hidden bg-white"
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3.5 py-1 text-xs font-bold text-[#5336C9] shadow">
                    {article.category}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-3 text-xs text-[#77748A]">
                    <span>{article.publishedAt}</span>
                    <span>•</span>
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5 text-[#7657F6]" />
                      {article.readTime}
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-xl font-extrabold text-[#17152D] group-hover:text-[#5336C9]">
                    {article.title}
                  </h2>
                  <p className="mt-2.5 flex-1 text-sm leading-relaxed text-[#77748A]">
                    {article.excerpt}
                  </p>
                  <div className="mt-5 flex items-center justify-between border-t border-[#EEE9FF] pt-4 text-xs">
                    <span className="font-bold text-[#17152D]">{article.author}</span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#7657F6]">
                      Read Article
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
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
