import { useState, type FormEvent } from 'react';
import {
  Activity,
  ArrowLeft,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  FolderX,
  MessageSquare,
  Play,
  Rocket,
  SearchCheck,
  Send,
  Sparkles,
  TrendingUp,
  ZoomIn,
} from 'lucide-react';
import {
  AI_SAMPLE_PROMPTS,
  CMS_ARTICLES,
  GALLERY_ITEMS,
  IMAGES,
  SAMPLE_REPORTS,
  generateAiAnswer,
  type PageId,
  type SampleReport,
} from '../data/content';
import { SafeImage } from '../components/SafeImage';

interface HomePageProps {
  onNavigate: (page: PageId, opts?: { section?: string; slug?: string }) => void;
  onOpenLightbox: (src: string, title: string) => void;
  onOpenSampleReport: (report: SampleReport) => void;
  onOpenConsult: () => void;
  onOpenDemo: () => void;
  onOpenVideo: () => void;
}

export function HomePage({
  onNavigate,
  onOpenLightbox,
  onOpenSampleReport,
  onOpenConsult,
  onOpenDemo,
  onOpenVideo,
}: HomePageProps) {
  const [galleryIdx, setGalleryIdx] = useState(0);
  const [sandboxInput, setSandboxInput] = useState('');
  const [sandboxAnswer, setSandboxAnswer] = useState(AI_SAMPLE_PROMPTS[1].answer);
  const [lastQuestion, setLastQuestion] = useState(
    'کدام دپارتمان در سه‌ماهه اخیر بیشترین رشد بهره‌وری و رضایت شغلی را داشته است؟'
  );

  const currentGallery = GALLERY_ITEMS[galleryIdx];
  const homeReports = SAMPLE_REPORTS.slice(0, 4);
  const homeArticles = CMS_ARTICLES.slice(0, 3);

  const handleSandboxSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!sandboxInput.trim()) return;
    setLastQuestion(sandboxInput.trim());
    setSandboxAnswer(generateAiAnswer(sandboxInput));
    setSandboxInput('');
  };

  return (
    <main id="top" className="flex-1">
      {/* 1. Hero Section */}
      <section className="relative overflow-hidden saas-hero-bg text-light-on-surface py-12 lg:py-20 border-b border-light-outline-variant/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-soft-accent/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-gray-primary/15 blur-3xl"
        />
        <svg
          aria-hidden="true"
          viewBox="0 0 1440 160"
          fill="none"
          preserveAspectRatio="none"
          className="pointer-events-none absolute inset-x-0 bottom-0 w-full h-24 lg:h-36 opacity-70"
        >
          <path
            d="M0,96 C320,150 620,30 960,84 C1180,118 1320,104 1440,72 L1440,160 L0,160 Z"
            fill="#E9EEF2"
            fillOpacity="0.55"
          />
          <path
            d="M0,124 C380,68 760,152 1140,102 C1280,84 1370,96 1440,112 L1440,160 L0,160 Z"
            fill="#F5F7F8"
            fillOpacity="0.45"
          />
        </svg>

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-5">
            <span className="text-xs font-semibold text-petrol-blue">
              دستیار هوشمند تحلیل و گزارش‌گیری منابع انسانی
            </span>

            <h1 className="text-3xl sm:text-4xl lg:text-[46px] lg:leading-[1.3] font-extrabold text-light-on-surface text-balance">
              مدیریت هوشمند منابع انسانی با مدیریار
            </h1>

            <p className="text-base lg:text-lg text-light-on-surface-variant leading-relaxed max-w-prose">
              مدیریار، دستیار هوشمند تحلیل و گزارش‌گیری منابع انسانی؛ از داده‌های خام تا تصمیم‌های مدیریتی دقیق، تنها در چند دقیقه.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('product')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue transition-colors text-sm font-semibold saas-soft-shadow cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4" aria-hidden="true" />
                <span>مشاهده قابلیت‌های سامانه</span>
              </button>

              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-light-surface-container-lowest/90 text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-lowest transition-colors text-sm font-semibold saas-soft-shadow cursor-pointer whitespace-nowrap"
              >
                <span>درخواست مشاوره و خرید اشتراک</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-light-surface-container-lowest/95 border border-light-outline-variant/80 p-2.5 saas-elevated-shadow">
              <SafeImage
                src={IMAGES.heroSmartHr}
                alt="مدیریت هوشمند سرمایه انسانی و تحلیل داده‌های کارکنان در مدیریار"
                className="w-full h-auto rounded-xl object-cover block"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Problem & Solution */}
      <section id="problem-solution" className="relative overflow-hidden py-12 lg:py-20 saas-section-base">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-3xl flex flex-col gap-2">
            <span className="text-sm font-semibold text-petrol-blue">چرا مدیریار؟</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface text-balance leading-snug">
              گزارش‌گیری منابع انسانی نباید زمان‌بر و پیچیده باشد.
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-6 bg-light-surface-container-lowest/90 border border-light-outline-variant/80 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6 saas-soft-shadow">
              <div className="flex items-center justify-between border-b border-light-outline-variant/80 pb-4">
                <span className="text-lg font-bold text-light-on-surface">چالش‌های روش‌های سنتی</span>
                <span className="text-xs font-medium text-light-on-surface-variant">پیش از مدیریار</span>
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant/70">
                <div className="py-4 first:pt-0 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-light-surface-container-low text-petrol-blue inline-flex items-center justify-center shrink-0">
                    <FolderX className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold text-light-on-surface">پراکندگی داده‌های منابع انسانی</h3>
                    <p className="text-sm text-light-on-surface-variant leading-relaxed">
                      انباشت فایل‌های اکسل جداگانه برای حضور و غیاب، ارزیابی عملکرد، رضایت شغلی و اضافه‌کاری در واحدهای مختلف.
                    </p>
                  </div>
                </div>

                <div className="py-4 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-light-surface-container-low text-petrol-blue inline-flex items-center justify-center shrink-0">
                    <SearchCheck className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold text-light-on-surface">دشواری تحلیل و مقایسه عملکرد</h3>
                    <p className="text-sm text-light-on-surface-variant leading-relaxed">
                      نبود معیار یکپارچه برای مقایسه عادلانه بین دپارتمان‌ها، تیم‌ها و کشف روندهای پنهان افت بهره‌وری.
                    </p>
                  </div>
                </div>

                <div className="py-4 last:pb-0 flex items-start gap-4">
                  <span className="w-10 h-10 rounded-lg bg-light-surface-container-low text-petrol-blue inline-flex items-center justify-center shrink-0">
                    <Clock className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="flex flex-col gap-1">
                    <h3 className="text-base font-semibold text-light-on-surface">زمان‌بر بودن تهیه گزارش‌های مدیریتی</h3>
                    <p className="text-sm text-light-on-surface-variant leading-relaxed">
                      صرف ده‌ها ساعت زمان کارشناسی پیش از هر جلسه هیئت‌مدیره برای محاسبه فرمول‌ها و صفحه‌آرایی گزارش‌ها.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 saas-cta-gradient text-light-on-primary rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6 saas-elevated-shadow border border-soft-accent/25">
              <div className="flex items-center justify-between border-b border-soft-accent/25 pb-4">
                <span className="text-lg font-bold text-light-on-primary">راه‌حل یکپارچه مدیریار</span>
                <span className="text-xs font-medium text-dark-on-surface-variant">هوشمند و خودکار</span>
              </div>

              <div className="flex flex-col gap-6">
                <p className="text-base lg:text-lg text-light-on-primary leading-relaxed">
                  مدیریار با یک بار بارگذاری فایل خام Excel، تمام داده‌های منابع انسانی را استانداردسازی کرده و بلافاصله گزارشات دقیقی از سلامت و بهره‌وری سازمان در اختیارتان می‌گذارد.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-4 rounded-xl bg-petrol-blue/55 border border-soft-accent/20 flex flex-col gap-1">
                    <span className="text-2xl font-bold text-light-on-primary tabular-nums">۹۰٪ سریع‌تر</span>
                    <span className="text-xs text-dark-on-surface-variant">تبدیل داده خام به گزارش رسمی</span>
                  </div>
                  <div className="p-4 rounded-xl bg-petrol-blue/55 border border-soft-accent/20 flex flex-col gap-1">
                    <span className="text-2xl font-bold text-light-on-primary tabular-nums">۴ سطح تحلیلی</span>
                    <span className="text-xs text-dark-on-surface-variant">از کل سازمان تا کارنامه فردی</span>
                  </div>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="#workflow"
                  className="inline-flex items-center gap-2 text-light-on-primary text-sm font-semibold hover:underline"
                >
                  <span>مشاهده فرآیند ۴ مرحله‌ای کار با سامانه</span>
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Ways to Interact */}
      <section id="interactions" className="relative overflow-hidden py-12 lg:py-20 saas-section-alt border-y border-light-outline-variant/70">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="max-w-2xl flex flex-col gap-2">
            <span className="text-sm font-semibold text-petrol-blue">سه روش تعامل با سامانه</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface text-balance leading-snug">
              کار با داده‌های منابع انسانی به شیوه‌ای که شما ترجیح می‌دهید
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            <article className="h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6 saas-soft-shadow">
              <div className="flex flex-col gap-4">
                <span className="w-12 h-12 rounded-xl bg-light-surface-container-low text-blue-gray-primary inline-flex items-center justify-center">
                  <TrendingUp className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-light-on-surface">داشبورد تحلیلی</h3>
                <p className="text-sm text-light-on-surface-variant leading-relaxed">
                  مشاهده شاخص‌ها، نمودارها و روندهای عملکرد در بازه‌های زمانی مختلف با فیلترهای دپارتمانی و تیمی.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('product', { section: 'analytical-dashboards' })}
                className="pt-4 border-t border-light-outline-variant/70 flex items-center justify-between text-petrol-blue text-xs font-semibold hover:underline cursor-pointer"
              >
                <span>پایش لحظه‌ای KPI</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>

            <article className="h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6 saas-soft-shadow">
              <div className="flex flex-col gap-4">
                <span className="w-12 h-12 rounded-xl bg-light-surface-container-low text-petrol-blue inline-flex items-center justify-center">
                  <MessageSquare className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-light-on-surface">دستیار هوشمند</h3>
                <p className="text-sm text-light-on-surface-variant leading-relaxed">
                  پرسیدن سؤالات به زبان طبیعی فارسی و دریافت پاسخ تحلیلی دقیق بر پایه داده‌های واقعی پرسنل سازمان.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('product', { section: 'ai-assistant' })}
                className="pt-4 border-t border-light-outline-variant/70 flex items-center justify-between text-petrol-blue text-xs font-semibold hover:underline cursor-pointer"
              >
                <span>پرسش و پاسخ تحلیلی آنی</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>

            <article className="h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 rounded-2xl p-6 lg:p-8 flex flex-col justify-between gap-6 saas-soft-shadow">
              <div className="flex flex-col gap-4">
                <span className="w-12 h-12 rounded-xl bg-light-surface-container-low text-blue-gray-primary inline-flex items-center justify-center">
                  <FileText className="w-6 h-6" aria-hidden="true" />
                </span>
                <h3 className="text-xl font-bold text-light-on-surface">گزارش‌های ساختاریافته</h3>
                <p className="text-sm text-light-on-surface-variant leading-relaxed">
                  دریافت خروجی‌های مدیریتی و قابل ارائه در قالب Word با خلاصه اجرایی و پیشنهادهای بهبود.
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('reports')}
                className="pt-4 border-t border-light-outline-variant/70 flex items-center justify-between text-petrol-blue text-xs font-semibold hover:underline cursor-pointer"
              >
                <span>مشاهده خروجی‌های Word</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
            </article>
          </div>
        </div>
      </section>

      {/* 4. HR Analysis Levels */}
      <section id="levels" className="relative overflow-hidden py-12 lg:py-20 saas-section-base">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-sm font-semibold text-petrol-blue">سطوح تحلیل منابع انسانی</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface leading-snug">
                تحلیل هم‌زمان در چهار لایه سازمانی
              </h2>
            </div>
            <p className="text-sm lg:text-base text-light-on-surface-variant max-w-md leading-relaxed">
              از تصویر کلان هیئت‌مدیره تا کارنامه عملکرد و برنامه توسعه فردی هر همکار، همه‌چیز در یک ساختار یکپارچه تولید می‌شود.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
            <button
              type="button"
              onClick={() => onNavigate('product', { section: 'four-levels' })}
              className="text-right h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 hover:border-blue-gray-primary rounded-2xl p-6 flex flex-col justify-between gap-4 saas-soft-shadow transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-petrol-blue tabular-nums">۰۱. لایه کلان</span>
                <h3 className="text-base font-bold text-light-on-surface">تحلیل سازمانی</h3>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  نمای کلی سلامت سرمایه انسانی، میانگین کل و روندهای کلان سازمان.
                </p>
              </div>
              <div className="rounded-xl bg-light-surface-container-low/80 p-3 border border-light-outline-variant/60">
                <svg viewBox="0 0 180 64" className="w-full h-14" aria-hidden="true">
                  <path
                    d="M8,50 C36,44 64,26 96,30 C128,34 148,14 172,10"
                    fill="none"
                    stroke="#47758D"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M8,50 C36,44 64,26 96,30 C128,34 148,14 172,10 L172,60 L8,60 Z"
                    fill="#A9C3D0"
                    fillOpacity="0.35"
                  />
                </svg>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('product', { section: 'four-levels' })}
              className="text-right h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 hover:border-blue-gray-primary rounded-2xl p-6 flex flex-col justify-between gap-4 saas-soft-shadow transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-petrol-blue tabular-nums">۰۲. واحدها</span>
                <h3 className="text-base font-bold text-light-on-surface">تحلیل دپارتمانی</h3>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  رتبه‌بندی واحدها و مقایسه عملکرد، رضایت شغلی و اضافه‌کاری دپارتمان‌ها.
                </p>
              </div>
              <div className="rounded-xl bg-light-surface-container-low/80 p-3 border border-light-outline-variant/60 flex items-end justify-between gap-2 h-[82px]">
                <div className="w-1/4 h-6 rounded-sm bg-soft-accent" />
                <div className="w-1/4 h-11 rounded-sm bg-blue-gray-primary" />
                <div className="w-1/4 h-8 rounded-sm bg-soft-accent" />
                <div className="w-1/4 h-12 rounded-sm bg-petrol-blue" />
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('product', { section: 'four-levels' })}
              className="text-right h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 hover:border-blue-gray-primary rounded-2xl p-6 flex flex-col justify-between gap-4 saas-soft-shadow transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-petrol-blue tabular-nums">۰۳. پروژه‌ها</span>
                <h3 className="text-base font-bold text-light-on-surface">تحلیل تیمی</h3>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  پایش پیشرفت اهداف فصلی هر تیم و شناسایی گلوگاه‌های همکاری.
                </p>
              </div>
              <div className="rounded-xl bg-light-surface-container-low/80 p-3 border border-light-outline-variant/60 flex flex-col gap-2.5 justify-center h-[82px]">
                <div className="w-full h-2 rounded-full bg-light-outline-variant">
                  <div className="w-4/5 h-full rounded-full bg-petrol-blue" />
                </div>
                <div className="w-full h-2 rounded-full bg-light-outline-variant">
                  <div className="w-3/5 h-full rounded-full bg-blue-gray-primary" />
                </div>
                <div className="w-full h-2 rounded-full bg-light-outline-variant">
                  <div className="w-11/12 h-full rounded-full bg-soft-accent" />
                </div>
              </div>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('product', { section: 'four-levels' })}
              className="text-right h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 hover:border-blue-gray-primary rounded-2xl p-6 flex flex-col justify-between gap-4 saas-soft-shadow transition-colors cursor-pointer"
            >
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-petrol-blue tabular-nums">۰۴. همکاران</span>
                <h3 className="text-base font-bold text-light-on-surface">تحلیل فردی</h3>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">
                  کارنامه دقیق عملکرد هر همکار، نقاط قوت و برنامه رشد فردی (IDP).
                </p>
              </div>
              <div className="rounded-xl bg-light-surface-container-low/80 p-3 border border-light-outline-variant/60 flex items-center justify-between h-[82px]">
                <div className="flex flex-col">
                  <span className="text-xs text-light-on-surface-variant">شاخص فردی</span>
                  <span className="text-base text-petrol-blue tabular-nums font-bold">۸۹.۴ / ۱۰۰</span>
                </div>
                <span className="text-xs font-semibold text-petrol-blue">سطح A</span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* 5. Metrics & Analytical Capabilities */}
      <section id="analytics" className="relative overflow-hidden py-12 lg:py-20 saas-section-alt border-y border-light-outline-variant/70">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-sm font-semibold text-petrol-blue">شاخص‌ها و قابلیت‌های تحلیلی</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface text-balance leading-snug">
                پایش جامع تمام شاخص‌های حیاتی سرمایه انسانی
              </h2>
              <p className="text-sm lg:text-base text-light-on-surface-variant leading-relaxed">
                مدیریار شاخص‌های کلیدی را به‌صورت هم‌زمان تحلیل کرده و ارتباط میان انضباط کاری، رضایت شغلی و بهره‌وری تیم‌ها را آشکار می‌کند.
              </p>
            </div>

            <div className="flex flex-wrap gap-2.5 text-sm font-medium text-light-on-surface">
              {[
                'عملکرد کارکنان',
                'شاخص‌های KPI',
                'رضایت شغلی',
                'حضور و غیاب',
                'تأخیر و اضافه‌کاری',
                'پیشرفت اهداف',
                'بهره‌وری و روند تغییرات',
              ].map((label) => (
                <span
                  key={label}
                  className="px-3.5 py-2 rounded-lg bg-light-surface-container-lowest/90 border border-light-outline-variant/80 saas-soft-shadow"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>

          <div className="lg:col-span-7 bg-light-surface-container-lowest/95 border border-light-outline-variant/80 rounded-2xl p-6 flex flex-col gap-6 saas-elevated-shadow">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-light-outline-variant/80 pb-4">
              <div>
                <h3 className="text-lg font-bold text-light-on-surface">روند ۶ ماهه شاخص‌های کلیدی سازمان</h3>
                <p className="text-xs text-light-on-surface-variant">مقایسه بهره‌وری، رضایت شغلی و نرخ حضور به‌موقع</p>
              </div>
              <span className="text-xs font-medium text-petrol-blue">داده نمونه تحلیلی</span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
              <div className="p-3 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant/60">
                <span className="block text-xs text-light-on-surface-variant">میانگین KPI</span>
                <span className="text-xl font-bold text-petrol-blue">۸۴.۶٪</span>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant/60">
                <span className="block text-xs text-light-on-surface-variant">رضایت شغلی</span>
                <span className="text-xl font-bold text-blue-gray-primary">۷۹.۲٪</span>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant/60">
                <span className="block text-xs text-light-on-surface-variant">پیشرفت اهداف</span>
                <span className="text-xl font-bold text-light-on-surface">۸۸.۰٪</span>
              </div>
              <div className="p-3 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant/60">
                <span className="block text-xs text-light-on-surface-variant">کاهش تأخیر</span>
                <span className="text-xl font-bold text-petrol-blue">-۱۸٪</span>
              </div>
            </div>

            <div className="rounded-xl bg-light-surface/60 border border-light-outline-variant/70 p-4">
              <svg
                viewBox="0 0 600 185"
                className="w-full h-44"
                role="img"
                aria-label="نمودار روند تغییرات شاخص‌های منابع انسانی"
              >
                <line x1="30" y1="30" x2="580" y2="30" stroke="#D3DDE3" strokeDasharray="4 4" />
                <line x1="30" y1="75" x2="580" y2="75" stroke="#D3DDE3" strokeDasharray="4 4" />
                <line x1="30" y1="120" x2="580" y2="120" stroke="#D3DDE3" strokeDasharray="4 4" />
                <line x1="30" y1="155" x2="580" y2="155" stroke="#D3DDE3" />
                <path
                  d="M40,122 C130,110 210,88 305,74 C400,60 490,46 570,34 L570,155 L40,155 Z"
                  fill="#A9C3D0"
                  fillOpacity="0.28"
                />
                <path
                  d="M40,122 C130,110 210,88 305,74 C400,60 490,46 570,34"
                  fill="none"
                  stroke="#31566D"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M40,136 C130,128 210,114 305,102 C400,92 490,82 570,68"
                  fill="none"
                  stroke="#47758D"
                  strokeWidth="2.5"
                  strokeDasharray="6 4"
                  strokeLinecap="round"
                />
                <circle cx="40" cy="122" r="4" fill="#31566D" />
                <circle cx="210" cy="90" r="4" fill="#31566D" />
                <circle cx="390" cy="61" r="4" fill="#31566D" />
                <circle cx="570" cy="34" r="5" fill="#31566D" />
                <text x="40" y="174" fontSize="11" fill="#4E606D" textAnchor="middle">مهر</text>
                <text x="146" y="174" fontSize="11" fill="#4E606D" textAnchor="middle">آبان</text>
                <text x="252" y="174" fontSize="11" fill="#4E606D" textAnchor="middle">آذر</text>
                <text x="358" y="174" fontSize="11" fill="#4E606D" textAnchor="middle">دی</text>
                <text x="464" y="174" fontSize="11" fill="#4E606D" textAnchor="middle">بهمن</text>
                <text x="570" y="174" fontSize="11" fill="#4E606D" textAnchor="middle">اسفند</text>
              </svg>
              <div className="flex flex-wrap items-center gap-6 pt-2 text-xs text-light-on-surface-variant">
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-0.5 bg-petrol-blue inline-block" />
                  شاخص بهره‌وری و KPI
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-5 h-0.5 border-t-2 border-dashed border-blue-gray-primary inline-block" />
                  شاخص رضایت شغلی
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Workflow (4 Steps) */}
      <section id="workflow" className="relative overflow-hidden py-12 lg:py-20 saas-section-base">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="text-center max-w-2xl mx-auto flex flex-col gap-2">
            <span className="text-sm font-semibold text-petrol-blue">فرآیند کار با مدیریار</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
              چهار گام ساده از فایل خام تا تصمیم مدیریتی
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                num: '۱',
                title: 'بارگذاری فایل Excel',
                desc: 'آپلود داده‌های خام پرسنلی، حضور و غیاب و ارزیابی عملکرد بدون نیاز به تغییر ساختار.',
                primary: false,
              },
              {
                num: '۲',
                title: 'پردازش و تحلیل داده‌ها',
                desc: 'محاسبه خودکار شاخص‌های KPI، رتبه‌بندی دپارتمان‌ها و کشف الگوهای آماری.',
                primary: false,
              },
              {
                num: '۳',
                title: 'تعامل با دستیار هوشمند',
                desc: 'طرح پرسش‌های تخصصی به زبان فارسی و دریافت تحلیل‌های عمقی و مقایسه تیم‌ها.',
                primary: false,
              },
              {
                num: '۴',
                title: 'دریافت گزارش و تصمیم‌گیری',
                desc: 'فایل خروجی آماده ارائه در جلسات هیئت‌مدیره و تصمیم‌سازی دقیق.',
                primary: true,
              },
            ].map((step) => (
              <div
                key={step.num}
                className="flex flex-col items-start gap-4 p-6 rounded-2xl bg-light-surface-container-lowest/90 border border-light-outline-variant/80 saas-soft-shadow"
              >
                <div
                  className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold tabular-nums text-light-on-primary ${
                    step.primary ? 'bg-petrol-blue' : 'bg-blue-gray-primary'
                  }`}
                >
                  {step.num}
                </div>
                <h3 className="text-base font-bold text-light-on-surface">{step.title}</h3>
                <p className="text-sm text-light-on-surface-variant leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Product Preview Gallery (Interactive Switcher + Lightbox) */}
      <section id="preview" className="py-12 lg:py-20 saas-section-alt border-y border-light-outline-variant/70">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-sm font-semibold text-petrol-blue">پیش‌نمایش محیط سامانه</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
                نگاهی نزدیک به داشبوردها و صفحات مدیریار
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="تصاویر پیش‌نمایش سامانه"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant saas-soft-shadow"
            >
              {GALLERY_ITEMS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === galleryIdx}
                  onClick={() => setGalleryIdx(idx)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    idx === galleryIdx
                      ? 'bg-petrol-blue text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-2xl bg-light-surface-container-lowest p-3 sm:p-4 border border-light-outline-variant saas-elevated-shadow flex flex-col gap-3">
            <div className="relative overflow-hidden rounded-xl border border-light-outline-variant/60 bg-light-surface">
              <SafeImage
                src={currentGallery.src}
                alt={currentGallery.caption}
                className="w-full h-auto max-h-[540px] object-cover object-top block"
              />
              <button
                type="button"
                onClick={() => onOpenLightbox(currentGallery.src, currentGallery.caption)}
                className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-dark-background/85 text-dark-on-surface text-xs font-semibold hover:bg-dark-background transition-colors cursor-pointer"
              >
                <ZoomIn className="w-4 h-4" />
                <span>بزرگ‌نمایی تصویر</span>
              </button>
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 px-1">
              <p className="text-sm font-medium text-light-on-surface">{currentGallery.caption}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="تصویر قبلی"
                  onClick={() => setGalleryIdx((i) => (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length)}
                  className="w-9 h-9 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label="تصویر بعدی"
                  onClick={() => setGalleryIdx((i) => (i + 1) % GALLERY_ITEMS.length)}
                  className="w-9 h-9 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Sample Reports Preview */}
      <section id="reports" className="py-12 lg:py-20 saas-section-base">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-sm font-semibold text-petrol-blue">نمونه گزارش‌های سامانه</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
                خروجی‌های آماده ارائه به مدیریت ارشد
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('reports')}
              className="inline-flex items-center gap-2 text-petrol-blue text-sm font-semibold hover:underline cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>مشاهده همه ۸ نمونه گزارش</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
            {homeReports.map((rep) => (
              <article
                key={rep.id}
                className="h-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant overflow-hidden flex flex-col justify-between saas-soft-shadow"
              >
                <div>
                  <SafeImage
                    src={rep.img}
                    alt={rep.title}
                    className="w-full h-40 object-cover object-top border-b border-light-outline-variant/60"
                  />
                  <div className="p-5 flex flex-col gap-2">
                    <span className="text-xs font-mono text-petrol-blue">{rep.formatLabel}</span>
                    <h3 className="text-base font-bold text-light-on-surface">{rep.title}</h3>
                    <p className="text-xs text-light-on-surface-variant leading-relaxed line-clamp-3">
                      {rep.summary}
                    </p>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onOpenSampleReport(rep)}
                    className="w-full py-2.5 rounded-lg bg-light-surface-container-low hover:bg-blue-gray-primary hover:text-light-on-primary text-petrol-blue text-xs font-semibold transition-colors cursor-pointer"
                  >
                    مشاهده جزئیات گزارش
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Intro Video Section */}
      <section id="video-intro" className="relative overflow-hidden py-12 lg:py-20 saas-section-alt border-y border-light-outline-variant/70">
        <div className="relative z-10 max-w-5xl mx-auto px-4 lg:px-6 flex flex-col gap-6 items-center text-center">
          <div className="flex flex-col gap-2 max-w-2xl">
            <span className="text-sm font-semibold text-petrol-blue">ویدئوی معرفی محصول</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
              آشنایی با عملکرد مدیریار در ۲ دقیقه
            </h2>
          </div>

          <div className="w-full relative rounded-2xl overflow-hidden border border-light-outline-variant/80 saas-elevated-shadow bg-petrol-blue">
            <SafeImage
              src={IMAGES.videoPoster}
              alt="پوستر ویدئوی معرفی سامانه مدیریار"
              className="w-full h-64 sm:h-96 object-cover opacity-80 block"
            />
            <div className="absolute inset-0 bg-petrol-blue/50 flex flex-col items-center justify-center gap-4 p-4">
              <button
                type="button"
                onClick={onOpenVideo}
                aria-label="پخش ویدئوی معرفی"
                className="w-20 h-20 rounded-full bg-light-surface-container-lowest text-petrol-blue hover:scale-105 transition-transform flex items-center justify-center saas-elevated-shadow cursor-pointer"
              >
                <Play className="w-9 h-9 fill-current mr-[-2px]" />
              </button>
              <span className="text-sm font-semibold text-light-on-primary">
                پیش‌نمایش ویدئوی معرفی (به‌زودی بارگذاری می‌شود)
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Interactive Demo Sandbox Section */}
      <section id="demo" className="relative overflow-hidden py-12 lg:py-20 saas-section-base">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6">
          <div className="rounded-2xl bg-light-surface-container-lowest/95 border border-light-outline-variant/80 p-6 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center saas-elevated-shadow">
            <div className="lg:col-span-6 flex flex-col gap-4">
              <span className="text-sm font-semibold text-petrol-blue">محیط آزمایشی تعاملی</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
                مدیریار را خودتان تجربه کنید
              </h2>
              <p className="text-base text-light-on-surface-variant leading-relaxed">
                بدون نیاز به ثبت‌نام یا نصب نرم‌افزار، با داده‌های نمونه سازمانی وارد محیط آزمایشی شوید، نمودارها را بررسی کنید و از دستیار هوشمند سؤال بپرسید.
              </p>
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => {
                    const el = document.getElementById('preview');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold transition-colors saas-soft-shadow cursor-pointer"
                >
                  <Rocket className="w-4 h-4" />
                  <span>ورود به پیش‌نمایش سامانه</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-lg bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container text-sm font-semibold transition-colors cursor-pointer"
                >
                  <span>درخواست دمو اختصاصی</span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 rounded-xl bg-light-surface-container-low/80 border border-light-outline-variant p-4 sm:p-5 flex flex-col gap-3">
              <div className="flex items-center justify-between text-xs text-light-on-surface-variant border-b border-light-outline-variant pb-2">
                <span className="font-semibold text-petrol-blue inline-flex items-center gap-1.5">
                  <Activity className="w-4 h-4" />
                  <span>نمونه گفت‌وگو با دستیار</span>
                </span>
                <span>۲۳۲ پرسنل نمونه</span>
              </div>

              <div className="p-3 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant/70 text-sm text-light-on-surface">
                «{lastQuestion}»
              </div>
              <div className="p-3.5 rounded-lg bg-petrol-blue text-light-on-primary text-sm leading-relaxed">
                {sandboxAnswer}
              </div>

              <form onSubmit={handleSandboxSubmit} className="flex items-center gap-2 pt-1">
                <input
                  type="text"
                  value={sandboxInput}
                  onChange={(e) => setSandboxInput(e.target.value)}
                  placeholder="سؤالی درباره دپارتمان‌ها، تأخیر یا PRS-1001 بپرسید..."
                  className="flex-1 min-w-0 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-petrol-blue"
                />
                <button
                  type="submit"
                  aria-label="ارسال سؤال"
                  className="px-4 py-2.5 rounded-lg bg-blue-gray-primary hover:bg-petrol-blue text-light-on-primary text-sm font-semibold inline-flex items-center gap-1.5 cursor-pointer shrink-0"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">پرسش</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* 11. News & Articles */}
      <section id="insights" className="relative overflow-hidden py-12 lg:py-20 saas-section-base">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-sm font-semibold text-petrol-blue">اخبار و مقالات تخصصی</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface">
                تازه‌ترین دیدگاه‌ها در تحلیل منابع انسانی
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('articles')}
              className="inline-flex items-center gap-2 text-petrol-blue text-sm font-semibold hover:underline cursor-pointer whitespace-nowrap self-start sm:self-auto"
            >
              <span>مشاهده همه مقالات</span>
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {homeArticles.map((art) => (
              <article
                key={art.slug}
                className="h-full bg-light-surface-container-lowest/90 border border-light-outline-variant/80 rounded-2xl overflow-hidden flex flex-col justify-between saas-soft-shadow"
              >
                <div>
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', { slug: art.slug })}
                    className="block w-full overflow-hidden cursor-pointer"
                  >
                    <SafeImage
                      src={art.image}
                      alt={art.title}
                      className="w-full h-44 object-cover hover:scale-[1.02] transition-transform duration-300"
                    />
                  </button>
                  <div className="p-5 flex flex-col gap-2">
                    <div className="flex items-center gap-2 text-xs text-light-on-surface-variant">
                      <span className="text-petrol-blue font-semibold">{art.categoryLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.date}</span>
                    </div>
                    <h3 className="text-base font-bold text-light-on-surface leading-snug">
                      <button
                        type="button"
                        onClick={() => onNavigate('article-detail', { slug: art.slug })}
                        className="text-right hover:text-petrol-blue transition-colors cursor-pointer"
                      >
                        {art.title}
                      </button>
                    </h3>
                  </div>
                </div>
                <div className="px-5 pb-5">
                  <button
                    type="button"
                    onClick={() => onNavigate('article-detail', { slug: art.slug })}
                    className="text-petrol-blue text-sm font-semibold hover:underline inline-flex items-center gap-1 cursor-pointer"
                  >
                    <span>مطالعه مقاله</span>
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 12. Final Call to Action */}
      <section id="final-cta" className="relative overflow-hidden py-12 lg:py-20 saas-section-alt border-t border-light-outline-variant/70">
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6">
          <div className="rounded-2xl saas-cta-gradient text-light-on-primary p-8 lg:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 saas-elevated-shadow border border-soft-accent/25">
            <div className="max-w-2xl flex flex-col gap-3">
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-primary text-balance leading-snug">
                یک قدم تا هوشمندسازی مدیریت منابع انسانی سازمان شما
              </h2>
              <p className="text-base text-dark-on-surface-variant leading-relaxed">
                برای آشنایی بیشتر با مدیریار و بررسی راهکار مناسب سازمان خود، با کارشناسان ما در ارتباط باشید.
              </p>
            </div>
            <div className="shrink-0">
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-xl bg-light-surface-container-lowest text-petrol-blue hover:bg-light-surface text-sm font-bold transition-colors saas-soft-shadow cursor-pointer whitespace-nowrap"
              >
                <Calendar className="w-5 h-5" />
                <span>درخواست جلسه معرفی و مشاوره</span>
              </button>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
