import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Share2 } from 'lucide-react';
import { useToast } from '../components/ToastContext';
import { getCmsBlogPosts } from '../store/adminStore';

export function BlogDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const { showToast } = useToast();
  const allPosts = getCmsBlogPosts();
  const article = allPosts.find((a) => a.slug === slug);

  if (!article) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-extrabold text-[#0F172A]">Article Not Found</h1>
        <Link
          to="/blog"
          className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#0B3D2E] px-5 py-3 text-sm font-bold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Knowledge Hub
        </Link>
      </div>
    );
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
    } catch {
      // Clipboard may be restricted in some preview contexts
    }
    showToast({
      type: 'success',
      title: 'Article link copied!',
      description: 'Share this solar guide with family or colleagues.',
    });
  };

  const related = allPosts.filter((a) => a.slug !== article.slug && a.published !== false).slice(0, 2);

  return (
    <div className="bg-white py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-600 hover:text-[#0B3D2E]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Articles
          </Link>
          <button
            type="button"
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-bold text-slate-700 hover:bg-slate-50"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
        </div>

        <header className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-slate-500">
            <span className="rounded-full bg-[#E0F2FE] px-3 py-1 font-bold text-[#0B3D2E]">
              {article.category}
            </span>
            <span>{article.publishedAt}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" />
              {article.readTime}
            </span>
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#0F172A] sm:text-4xl">
            {article.title}
          </h1>
          <p className="text-sm font-semibold text-slate-600">
            By {article.author} — <span className="font-normal">{article.authorRole}</span>
          </p>
        </header>

        <img
          src={article.image}
          alt={article.title}
          className="mt-7 h-[300px] w-full rounded-3xl object-cover shadow-lg sm:h-[380px]"
        />

        {/* Key Takeaways */}
        <div className="mt-8 rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-7">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-[#0B3D2E]">
            Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2.5">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-slate-800">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#16A34A]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Body */}
        <article className="mt-8 space-y-8">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="text-2xl font-bold text-[#0F172A]">{section.heading}</h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-700">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>

        {/* CTA Banner */}
        <div className="mt-12 rounded-3xl bg-[#0B3D2E] p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-lg font-extrabold">Want exact numbers for your roof?</h3>
            <p className="text-sm text-emerald-100/80">
              Try our solar calculator for city-specific tariff &amp; subsidy estimates.
            </p>
          </div>
          <Link
            to="/solar-calculator"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F59E0B] px-5 py-3 text-sm font-extrabold text-[#0F172A] hover:bg-amber-400"
          >
            Calculate Savings
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Related */}
        <div className="mt-12 border-t border-slate-200 pt-10">
          <h3 className="text-lg font-bold text-[#0F172A]">Continue Reading</h3>
          <div className="mt-5 grid gap-6 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="rounded-2xl border border-slate-200 p-5 transition-colors hover:border-[#0B3D2E]/40 hover:bg-slate-50"
              >
                <span className="text-xs font-bold text-amber-600">{item.category}</span>
                <p className="mt-1 font-bold text-[#0F172A]">{item.title}</p>
                <p className="mt-2 text-xs font-semibold text-[#0B3D2E]">Read guide →</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
