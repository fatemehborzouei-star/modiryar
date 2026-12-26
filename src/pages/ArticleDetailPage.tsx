import { ArrowRight } from 'lucide-react';
import { CMS_ARTICLES, type PageId } from '../data/content';
import { SafeImage } from '../components/SafeImage';

interface ArticleDetailPageProps {
  slug?: string;
  onNavigate: (page: PageId, opts?: { slug?: string }) => void;
}

export function ArticleDetailPage({ slug, onNavigate }: ArticleDetailPageProps) {
  const article = CMS_ARTICLES.find((a) => a.slug === slug) ?? CMS_ARTICLES[0];
  const related = CMS_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <main id="top" className="flex-1">
      <article className="py-10 lg:py-16">
        <div className="max-w-3xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-petrol-blue hover:underline cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>بازگشت به فهرست مقالات</span>
            </button>
            <span className="text-xs font-semibold text-petrol-blue">{article.categoryLabel}</span>
          </div>

          <header className="flex flex-col gap-4">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-light-on-surface text-balance leading-snug">
              {article.title}
            </h1>

            <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-light-outline-variant/80">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-petrol-blue text-light-on-primary flex items-center justify-center text-base font-bold">
                  م
                </div>
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-light-on-surface">
                    تحریریه تخصصی مدیریار
                  </span>
                  <span className="text-xs text-light-on-surface-variant">
                    پژوهش و تحلیل داده‌های منابع انسانی
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-2 text-xs text-light-on-surface-variant tabular-nums">
                <span>{article.date}</span>
                <span aria-hidden="true">·</span>
                <span>{article.readTime}</span>
              </div>
            </div>
          </header>

          <figure className="rounded-2xl bg-light-surface-container-lowest p-2.5 border border-light-outline-variant saas-elevated-shadow">
            <SafeImage
              src={article.image}
              alt={article.title}
              className="w-full h-auto max-h-96 object-cover rounded-xl"
            />
          </figure>

          <div className="rounded-2xl bg-light-surface-container-lowest p-6 lg:p-8 border border-light-outline-variant saas-soft-shadow flex flex-col gap-5">
            <p className="text-base lg:text-lg text-light-on-surface leading-loose">
              {article.lead}
            </p>

            {article.sections.map((sec, idx) => (
              <div key={sec.heading} className="flex flex-col gap-3">
                <h2 className="text-xl lg:text-2xl font-bold text-light-on-surface pt-2">
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-base text-light-on-surface-variant leading-loose"
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && (
                  <ul className="flex flex-col gap-2 pr-5 list-disc text-base text-light-on-surface-variant leading-relaxed">
                    {sec.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                )}
                {idx === 0 && (
                  <blockquote className="my-2 rounded-xl bg-light-surface p-5 border border-light-outline-variant flex flex-col gap-1.5">
                    <span className="text-sm font-bold text-petrol-blue">نکته کلیدی مدیریتی</span>
                    <p className="text-sm text-light-on-surface leading-relaxed">
                      {article.callout}
                    </p>
                  </blockquote>
                )}
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold transition-colors cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
              <span>بازگشت به مقالات</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="px-5 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low text-sm font-semibold transition-colors cursor-pointer"
            >
              مشاهده نمونه گزارش‌های سامانه
            </button>
          </div>
        </div>
      </article>

      {/* Related Articles */}
      <section className="saas-section-base py-12 border-t border-light-outline-variant/70">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <h2 className="text-2xl font-bold text-light-on-surface">مقالات مرتبط</h2>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="text-sm font-semibold text-petrol-blue hover:underline cursor-pointer"
            >
              مشاهده همه مقالات
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {related.map((item) => (
              <article
                key={item.slug}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden saas-soft-shadow flex flex-col justify-between h-full"
              >
                <div className="flex flex-col">
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', { slug: item.slug })}
                    className="block w-full overflow-hidden cursor-pointer"
                  >
                    <SafeImage
                      src={item.image}
                      alt={item.title}
                      className="w-full h-44 object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>
                  <div className="p-5 flex flex-col gap-2">
                    <span className="text-xs font-semibold text-petrol-blue">
                      {item.categoryLabel}
                    </span>
                    <h3 className="text-base font-bold text-light-on-surface leading-snug">
                      <button
                        type="button"
                        onClick={() => onNavigate('article-detail', { slug: item.slug })}
                        className="text-right hover:text-petrol-blue transition-colors cursor-pointer"
                      >
                        {item.title}
                      </button>
                    </h3>
                  </div>
                </div>
                <div className="px-5 py-3 bg-light-surface border-t border-light-outline-variant/60 flex items-center justify-between text-xs text-light-on-surface-variant tabular-nums">
                  <span>{item.date}</span>
                  <span>{item.readTime}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
