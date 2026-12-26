import { useState } from 'react';
import { Eye, FileEdit, FileText, ZoomIn } from 'lucide-react';
import {
  IMAGES,
  SAMPLE_REPORTS,
  toPersianDigits,
  type PageId,
  type ReportCategoryKey,
  type SampleReport,
} from '../data/content';
import { SafeImage } from '../components/SafeImage';

interface SampleReportsPageProps {
  onNavigate: (page: PageId) => void;
  onOpenLightbox: (src: string, title: string) => void;
  onOpenSampleReport: (report: SampleReport) => void;
  onOpenCustomReport: (reportType: string) => void;
}

const FILTER_OPTIONS: { key: ReportCategoryKey; label: string }[] = [
  { key: 'all', label: 'همه گزارش‌ها' },
  { key: 'org', label: 'گزارش جامع عملکرد سازمان' },
  { key: 'dept', label: 'گزارش تحلیلی دپارتمان' },
  { key: 'team', label: 'گزارش عملکرد تیم' },
  { key: 'indiv', label: 'گزارش ارزیابی فردی کارکنان' },
  { key: 'trend', label: 'گزارش روند شاخص‌های عملکرد' },
  { key: 'attendance', label: 'گزارش شاخص‌های حضور و غیاب' },
  { key: 'strengths', label: 'گزارش نقاط قوت و زمینه‌های بهبود' },
  { key: 'idp', label: 'گزارش پیشنهادهای توسعه فردی' },
];

export function SampleReportsPage({
  onNavigate,
  onOpenLightbox,
  onOpenSampleReport,
  onOpenCustomReport,
}: SampleReportsPageProps) {
  const [filter, setFilter] = useState<ReportCategoryKey>('all');

  const filtered =
    filter === 'all' ? SAMPLE_REPORTS : SAMPLE_REPORTS.filter((r) => r.id === filter);

  return (
    <main id="top" className="flex-1">
      {/* Hero Section */}
      <section className="relative overflow-hidden saas-hero-bg text-light-on-surface py-12 lg:py-20 border-b border-light-outline-variant/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-soft-accent/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-gray-primary/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-petrol-blue">
              <FileText className="w-4 h-4" />
              <span>کتابخانه خروجی‌های واقعی سامانه مدیریار</span>
            </span>

            <h1 className="text-3xl lg:text-5xl font-extrabold text-light-on-surface text-balance leading-tight">
              قدرت تحلیل مدیریار را در گزارش‌های واقعی ببینید.
            </h1>

            <p className="text-base lg:text-lg text-light-on-surface-variant leading-relaxed">
              هر گزارش در مدیریار ترکیبی از خلاصه مدیریتی ساختاریافته (قالب Word) و نمودارهای تحلیلی داشبورد است تا تصمیم‌گیری مدیران منابع انسانی و هیئت‌مدیره بدون ابهام انجام شود.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenSampleReport(SAMPLE_REPORTS[0])}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold saas-soft-shadow cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>مشاهده نمونه کامل گزارش</span>
              </button>
              <button
                type="button"
                onClick={() => onOpenCustomReport('گزارش اختصاصی سازمانی')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low text-sm font-semibold cursor-pointer"
              >
                <FileEdit className="w-4 h-4" />
                <span>درخواست گزارش اختصاصی</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-2xl bg-light-surface-container-lowest p-4 border border-light-outline-variant saas-elevated-shadow flex flex-col gap-3">
              <div className="rounded-xl bg-light-surface p-4 border border-light-outline-variant/80 flex flex-col gap-2">
                <div className="flex items-center justify-between border-b border-light-outline-variant/60 pb-2">
                  <div className="flex items-center gap-2 text-sm font-semibold text-light-on-surface">
                    <FileText className="w-4 h-4 text-petrol-blue" />
                    <span>سند خلاصه مدیریتی — دوره ۱۲ ماهه</span>
                  </div>
                  <span className="font-mono text-xs text-light-on-surface-variant">DOC-1405-ORG</span>
                </div>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  «در بازه ۱۲ ماهه، میانگین نمره عملکرد کل سازمان ۷۵.۰ از ۱۰۰ ثبت شده و ۶۵ نفر در وضعیت آماده ترفیع قرار دارند. دپارتمان فروش با امتیاز ۷۶.۸ در رتبه اول است.»
                </p>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(IMAGES.dashboardOrg, 'پیش‌نمایش گزارش جامع عملکرد سازمان')
                }
                className="group relative block w-full overflow-hidden rounded-xl border border-light-outline-variant/70 cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.dashboardOrg}
                  alt="نمونه گزارش جامع عملکرد سازمان در سامانه مدیریار"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی سند</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Reports Library */}
      <section id="reports-library" className="saas-section-base py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex flex-col gap-1">
                <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
                  دسته‌بندی نمونه گزارش‌های مدیریتی
                </h2>
                <p className="text-sm text-light-on-surface-variant">
                  نوع گزارش مورد نیاز خود را انتخاب کنید تا پیش‌نمایش سند، شاخص‌های کلیدی و نمونه کامل آن را بررسی نمایید.
                </p>
              </div>
              <span className="text-sm font-semibold text-petrol-blue tabular-nums whitespace-nowrap">
                نمایش {toPersianDigits(filtered.length)} گزارش
              </span>
            </div>

            <div
              role="tablist"
              aria-label="فیلتر دسته‌بندی گزارش‌ها"
              className="flex flex-wrap items-center gap-2"
            >
              {FILTER_OPTIONS.map((opt) => (
                <button
                  key={opt.key}
                  type="button"
                  role="tab"
                  aria-selected={filter === opt.key}
                  onClick={() => setFilter(opt.key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    filter === opt.key
                      ? 'bg-petrol-blue text-light-on-primary'
                      : 'bg-light-surface-container-lowest text-light-on-surface-variant border border-light-outline-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {filtered.map((rep) => (
              <article
                key={rep.id}
                className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant p-4 lg:p-6 saas-elevated-shadow flex flex-col justify-between gap-4"
              >
                <div className="flex flex-col gap-4">
                  <div className="rounded-xl bg-light-surface p-3 border border-light-outline-variant/80 flex flex-col gap-2.5">
                    <div className="flex items-center justify-between text-xs gap-2">
                      <span className="font-semibold text-petrol-blue truncate">
                        {rep.categoryLabel}
                      </span>
                      <span className="font-mono text-light-on-surface-variant shrink-0">
                        {rep.formatLabel}
                      </span>
                    </div>

                    {rep.isWordPreviewCard ? (
                      <div className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 h-56 p-4 flex flex-col justify-between">
                        <div className="flex flex-col gap-2">
                          <div className="flex items-center justify-between border-b border-light-outline-variant/60 pb-2">
                            <span className="text-sm font-bold text-petrol-blue">
                              برنامه پیشنهادی توسعه فردی (IDP)
                            </span>
                            <span className="font-mono text-xs text-light-on-surface-variant">
                              PRS-1001
                            </span>
                          </div>
                          <p className="text-xs sm:text-sm text-light-on-surface leading-relaxed">
                            «عملکرد در محدوده مطلوب است؛ توسعه مهارت با آموزش هدفمند در «کار تیمی» می‌تواند نمره کل کارمند را از ۸۳.۴ بالاتر ببرد و آمادگی سرپرستی را تکمیل کند.»
                          </p>
                          <div className="flex flex-wrap items-center gap-2 pt-1 text-xs text-petrol-blue font-medium">
                            <span>کارگاه هم‌افزایی تیمی</span>
                            <span aria-hidden="true">·</span>
                            <span>ارزیابی مجدد ۹۰ روزه</span>
                          </div>
                        </div>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => onOpenLightbox(rep.img, rep.title)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-md bg-light-surface-container-low text-petrol-blue text-xs font-semibold cursor-pointer"
                          >
                            <ZoomIn className="w-3.5 h-3.5" />
                            <span>مشاهده تصویر کامل</span>
                          </button>
                        </div>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() => onOpenLightbox(rep.img, rep.title)}
                        className="group relative block w-full overflow-hidden rounded-lg border border-light-outline-variant/60 cursor-pointer"
                      >
                        <SafeImage
                          src={rep.img}
                          alt={`پیش‌نمایش ${rep.title}`}
                          className="w-full h-56 object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                        />
                        <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-dark-background text-dark-on-surface text-xs font-semibold">
                          <ZoomIn className="w-3.5 h-3.5" />
                          <span>مشاهده تصویر بزرگ</span>
                        </span>
                      </button>
                    )}
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <h3 className="text-lg font-bold text-light-on-surface">{rep.title}</h3>
                    <p className="text-sm text-light-on-surface-variant leading-relaxed">
                      {rep.usage}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 rounded-xl bg-light-surface-container-low p-3 border border-light-outline-variant/70 tabular-nums">
                    {rep.metrics.map((m, idx) => (
                      <div
                        key={m.label}
                        className={`flex flex-col ${idx > 0 ? 'border-r border-light-outline-variant/60 pr-2' : ''}`}
                      >
                        <span className="text-xs text-light-on-surface-variant">{m.label}</span>
                        <span
                          className={`text-sm font-bold ${
                            m.tone === 'error'
                              ? 'text-light-error'
                              : m.tone === 'petrol' || m.tone === 'success'
                                ? 'text-petrol-blue'
                                : 'text-light-on-surface'
                          }`}
                        >
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-light-outline-variant/60">
                  <button
                    type="button"
                    onClick={() => onOpenSampleReport(rep)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    <FileText className="w-4 h-4" />
                    <span>مشاهده نمونه کامل</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenCustomReport(rep.title)}
                    className="px-4 py-2.5 rounded-lg bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container text-xs sm:text-sm font-semibold transition-colors cursor-pointer"
                  >
                    درخواست گزارش اختصاصی
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom Custom Report CTA */}
      <section id="custom-report-cta" className="relative overflow-hidden saas-cta-gradient text-dark-on-surface py-12 lg:py-20">
        <div className="max-w-5xl mx-auto px-4 lg:px-6 text-center flex flex-col items-center gap-4">
          <h2 className="text-2xl lg:text-4xl font-bold text-dark-on-surface text-balance">
            نیاز به گزارش اختصاصی متناسب با شاخص‌های سازمان خود دارید؟
          </h2>
          <p className="text-base text-dark-on-surface-variant max-w-2xl leading-relaxed">
            ساختار خروجی‌های مدیریار به‌صورت کامل با فرمت گزارش‌های Word سازمان شما منطبق می‌شود. نمونه گزارش اختصاصی خود را سفارش دهید.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenCustomReport('گزارش اختصاصی سازمانی')}
              className="px-6 py-3 rounded-lg bg-light-surface-container-lowest text-petrol-blue hover:bg-light-surface-container-low text-sm font-bold transition-colors cursor-pointer"
            >
              درخواست گزارش اختصاصی
            </button>
            <button
              type="button"
              onClick={() => onNavigate('product')}
              className="px-6 py-3 rounded-lg bg-dark-background/40 text-dark-on-surface border border-dark-outline-variant/60 hover:bg-dark-background/60 text-sm font-semibold transition-colors cursor-pointer"
            >
              آشنایی با تمام قابلیت‌های سامانه
            </button>
          </div>
        </div>
      </section>
    </main>
  );
}
