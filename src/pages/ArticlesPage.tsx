import { useState } from 'react';
import { ArrowLeft, BookOpen, FileText, Search } from 'lucide-react';
import {
  ARTICLE_CATEGORIES,
  CMS_ARTICLES,
  toPersianDigits,
  type ArticleCategoryKey,
  type PageId,
} from '../data/content';
import { SafeImage } from '../components/SafeImage';

interface ArticlesPageProps {
  onNavigate: (page: PageId, opts?: { slug?: string }) => void;
}

export function ArticlesPage({ onNavigate }: ArticlesPageProps) {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<ArticleCategoryKey>('all');

  const leadArticle = CMS_ARTICLES[0];
  const normalizedQuery = query.trim().toLowerCase();

  const filtered = CMS_ARTICLES.filter((a) => {
    const matchCat = activeCategory === 'all' || a.category === activeCategory;
    const matchQuery =
      !normalizedQuery ||
      a.title.toLowerCase().includes(normalizedQuery) ||
      a.excerpt.toLowerCase().includes(normalizedQuery) ||
      a.categoryLabel.toLowerCase().includes(normalizedQuery);
    return matchCat && matchQuery;
  });

  return (
    <main id="top" className="flex-1">
      {/* Magazine Hero & Featured Lead Article */}
      <section className="relative overflow-hidden saas-hero-bg text-light-on-surface py-12 lg:py-20 border-b border-light-outline-variant/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-soft-accent/25 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-2 max-w-3xl border-b border-light-outline-variant/70 pb-6">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-petrol-blue">
              <BookOpen className="w-4 h-4" />
              <span>مجله تخصصی مدیریار</span>
            </span>
            <h1 className="text-3xl lg:text-5xl font-extrabold text-light-on-surface text-balance leading-tight">
              دانش تحلیلی مدیریت منابع انسانی و هوش مصنوعی سازمانی
            </h1>
            <p className="text-base lg:text-lg text-light-on-surface-variant leading-relaxed">
              مقالات پژوهشی، راهنمای پیاده‌سازی شاخص‌های KPI، تحلیل داده پرسنلی و تازه‌ترین اخبار و به‌روزرسانی‌های سامانه مدیریار.
            </p>
          </div>

          <article className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 lg:p-6 saas-elevated-shadow grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            <button
              type="button"
              onClick={() => onNavigate('article-detail', { slug: leadArticle.slug })}
              className="lg:col-span-6 overflow-hidden rounded-xl border border-light-outline-variant/60 cursor-pointer block"
            >
              <SafeImage
                src={leadArticle.image}
                alt={leadArticle.title}
                className="w-full h-64 lg:h-80 object-cover hover:scale-[1.02] transition-transform duration-300"
              />
            </button>
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2 text-xs text-light-on-surface-variant">
                <span className="text-petrol-blue font-semibold">
                  مقاله برگزیده · {leadArticle.categoryLabel}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{leadArticle.date}</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{leadArticle.readTime}</span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold text-light-on-surface text-balance leading-snug">
                {leadArticle.title}
              </h2>
              <p className="text-sm lg:text-base text-light-on-surface-variant leading-relaxed">
                در سازمان‌های رو به رشد، اتکا به ارزیابی‌های سنتی و فایل‌های پراکنده اکسل باعث فرسودگی مدیران و کاهش اعتماد کارکنان می‌شود. در این مقاله بررسی می‌کنیم چگونه مدل‌های تحلیلی و دستیارهای پرسش و پاسخ زبان طبیعی، دقت ارزیابی و برنامه‌ریزی توسعه فردی را متحول می‌کنند.
              </p>
              <div className="pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('article-detail', { slug: leadArticle.slug })}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>مطالعه مقاله کامل</span>
                  <ArrowLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Search + Category Filter + Grid */}
      <section id="articles-directory" className="saas-section-base py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="rounded-2xl bg-light-surface-container-lowest p-4 lg:p-6 border border-light-outline-variant saas-soft-shadow flex flex-col gap-4">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
              <div className="lg:col-span-5 relative">
                <Search
                  className="w-4 h-4 text-light-on-surface-variant absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  aria-label="جست‌وجوی عنوان مقاله"
                  placeholder="جست‌وجوی عنوان مقاله یا موضوع..."
                  className="w-full pr-10 pl-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-petrol-blue"
                />
              </div>
              <div className="lg:col-span-7 flex items-center justify-between lg:justify-end gap-4 text-xs text-light-on-surface-variant">
                <span>آرشیو دانش تخصصی منابع انسانی</span>
                <span className="font-semibold text-petrol-blue tabular-nums whitespace-nowrap">
                  {toPersianDigits(filtered.length)} مقاله
                </span>
              </div>
            </div>

            <div
              role="tablist"
              aria-label="فیلتر دسته‌بندی مقالات"
              className="flex flex-wrap items-center gap-2 pt-3 border-t border-light-outline-variant/60"
            >
              {ARTICLE_CATEGORIES.map((cat) => (
                <button
                  key={cat.key}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === cat.key}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeCategory === cat.key
                      ? 'bg-petrol-blue text-light-on-primary'
                      : 'bg-light-surface text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {filtered.length === 0 ? (
            <div className="rounded-2xl bg-light-surface-container-lowest p-12 border border-light-outline-variant text-center flex flex-col items-center gap-3">
              <FileText className="w-10 h-10 text-light-on-surface-variant" />
              <h3 className="text-lg font-bold text-light-on-surface">
                مقاله‌ای با این عنوان یا دسته‌بندی یافت نشد
              </h3>
              <p className="text-sm text-light-on-surface-variant">
                عبارت جست‌وجو را تغییر دهید یا فیلتر دسته‌بندی را روی «همه دسته‌ها» قرار دهید.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setActiveCategory('all');
                }}
                className="mt-2 px-4 py-2 rounded-lg bg-blue-gray-primary text-light-on-primary text-sm font-semibold cursor-pointer"
              >
                نمایش همه مقالات
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
              {filtered.map((a) => (
                <article
                  key={a.slug}
                  className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden saas-soft-shadow flex flex-col justify-between h-full"
                >
                  <div className="flex flex-col">
                    <button
                      type="button"
                      onClick={() => onNavigate('article-detail', { slug: a.slug })}
                      className="block w-full overflow-hidden cursor-pointer"
                    >
                      <SafeImage
                        src={a.image}
                        alt={a.title}
                        className="w-full h-52 object-cover hover:scale-[1.02] transition-transform duration-300"
                      />
                    </button>
                    <div className="p-5 flex flex-col gap-2.5">
                      <span className="text-xs font-semibold text-petrol-blue">
                        {a.categoryLabel}
                      </span>
                      <h3 className="text-base font-bold text-light-on-surface leading-snug">
                        <button
                          type="button"
                          onClick={() => onNavigate('article-detail', { slug: a.slug })}
                          className="text-right hover:text-petrol-blue transition-colors cursor-pointer"
                        >
                          {a.title}
                        </button>
                      </h3>
                      <p className="text-sm text-light-on-surface-variant leading-relaxed">
                        {a.excerpt}
                      </p>
                    </div>
                  </div>
                  <div className="px-5 py-3.5 bg-light-surface border-t border-light-outline-variant/60 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs text-light-on-surface-variant tabular-nums">
                      <span>{a.date}</span>
                      <span aria-hidden="true">·</span>
                      <span>{a.readTime}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onNavigate('article-detail', { slug: a.slug })}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-petrol-blue hover:underline cursor-pointer whitespace-nowrap"
                    >
                      <span>ادامه مطلب</span>
                      <ArrowLeft className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
