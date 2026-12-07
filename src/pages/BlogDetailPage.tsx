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
        <h1 className="text-2xl font-extrabold text-[#17152D]">Article Not Found</h1>
        <Link
          to="/blog"
          className="mt-5 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#7657F6] to-[#5336C9] px-5 py-3 text-sm font-bold text-white"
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
      // Clipboard may be restricted
    }
    showToast({
      type: 'success',
      title: 'Article link copied!',
      description: 'Share this solar guide with family or colleagues.',
    });
  };

  const related = allPosts
    .filter((a) => a.slug !== article.slug && a.published !== false)
    .slice(0, 2);

  return (
    <div className="bg-[#FFF9F4] py-10 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#77748A] hover:text-[#5336C9]"
          >
            <ArrowLeft className="h-4 w-4" />
            All Articles
          </Link>
          <button
            type="button"
            onClick={handleCopyLink}
            className="btn-press inline-flex items-center gap-1.5 rounded-full border border-[#7657F6]/20 bg-white px-4 py-2 text-xs font-bold text-[#5336C9] hover:bg-[#F7F4FF]"
          >
            <Share2 className="h-3.5 w-3.5" />
            Share
          </button>
        </div>

        <header className="mt-6 space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-[#77748A]">
            <span className="rounded-full bg-[#EEE9FF] px-3.5 py-1 font-bold text-[#5336C9]">
              {article.category}
            </span>
            <span>{article.publishedAt}</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5 text-[#7657F6]" />
              {article.readTime}
            </span>
          </div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-[#17152D] sm:text-4xl">
            {article.title}
          </h1>
          <p className="text-sm font-bold text-[#17152D]">
            By {article.author} —{' '}
            <span className="font-normal text-[#77748A]">{article.authorRole}</span>
          </p>
        </header>

        <div className="mt-7 overflow-hidden rounded-[28px] border-4 border-white bg-white p-1.5 shadow-[0_20px_50px_-18px_rgba(83,54,201,0.2)]">
          <img
            src={article.image}
            alt={article.title}
            className="h-[300px] w-full rounded-[22px] object-cover sm:h-[380px]"
          />
        </div>

        {/* Key Takeaways */}
        <div className="mt-8 rounded-[26px] border border-[#7657F6]/15 bg-[#F7F4FF] p-6 sm:p-7">
          <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#5336C9]">
            Key Takeaways
          </h2>
          <ul className="mt-3 space-y-2.5">
            {article.keyTakeaways.map((point) => (
              <li key={point} className="flex items-start gap-2.5 text-sm text-[#17152D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#32BFA0]" />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Body */}
        <article className="mt-8 space-y-8 rounded-[26px] border border-[#7657F6]/10 bg-white p-6 sm:p-9 shadow-xs">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-3">
              <h2 className="font-display text-2xl font-extrabold text-[#17152D]">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#77748A]">
                  {p}
                </p>
              ))}
            </section>
          ))}
        </article>

        {/* CTA Banner */}
        <div className="mt-10 rounded-[26px] bg-gradient-to-r from-[#7657F6] to-[#5336C9] p-7 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xl">
          <div>
            <h3 className="font-display text-lg font-extrabold">
              Want exact numbers for your roof?
            </h3>
            <p className="text-sm text-[#EEE9FF]/85">
              Try our solar calculator for city-specific tariff &amp; subsidy estimates.
            </p>
          </div>
          <Link
            to="/solar-calculator"
            className="btn-press inline-flex shrink-0 items-center gap-2 rounded-full bg-white px-5 py-3 text-sm font-extrabold text-[#5336C9] hover:bg-[#EEE9FF]"
          >
            Calculate Savings
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Related */}
        <div className="mt-12 border-t border-[#7657F6]/15 pt-10">
          <h3 className="font-display text-lg font-extrabold text-[#17152D]">Continue Reading</h3>
          <div className="mt-5 grid gap-5 sm:grid-cols-2">
            {related.map((item) => (
              <Link
                key={item.slug}
                to={`/blog/${item.slug}`}
                className="bubbly-card bg-white p-5"
              >
                <span className="text-xs font-bold text-[#FF7D91]">{item.category}</span>
                <p className="mt-1 font-bold text-[#17152D]">{item.title}</p>
                <p className="mt-2 text-xs font-bold text-[#7657F6]">Read guide →</p>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
