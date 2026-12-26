import { useRef, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  FileText,
  Headphones,
  MessageSquare,
  PlayCircle,
  Send,
  Sparkles,
  TrendingUp,
  Upload,
  Zap,
  ZoomIn,
} from 'lucide-react';
import {
  AI_SAMPLE_PROMPTS,
  ANALYSIS_LEVELS,
  DEPARTMENTS_DATA,
  IMAGES,
  TIME_HORIZONS,
  generateAiAnswer,
  toPersianDigits,
  type AnalysisLevelKey,
  type TimeHorizonKey,
} from '../data/content';
import { SafeImage } from '../components/SafeImage';

interface ProductIntroPageProps {
  onOpenLightbox: (src: string, title: string) => void;
  onOpenDemo: () => void;
  onOpenConsult: () => void;
}

export function ProductIntroPage({
  onOpenLightbox,
  onOpenDemo,
  onOpenConsult,
}: ProductIntroPageProps) {
  const [activeLevel, setActiveLevel] = useState<AnalysisLevelKey>('org');
  const [activeHorizon, setActiveHorizon] = useState<TimeHorizonKey>('12m');
  const [activeAiId, setActiveAiId] = useState('1');
  const [aiQuestion, setAiQuestion] = useState('');
  const [aiAnswer, setAiAnswer] = useState(AI_SAMPLE_PROMPTS[0].answer);
  const [uploadedInfo, setUploadedInfo] = useState<{
    fileName: string;
    rows: number;
    departments: number;
    avgScore: string;
  } | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const currentLevel = ANALYSIS_LEVELS[activeLevel];
  const currentHorizon = TIME_HORIZONS[activeHorizon];

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedInfo({
      fileName: file.name,
      rows: 232,
      departments: 8,
      avgScore: '۷۵.۰',
    });
  };

  const handleAiSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!aiQuestion.trim()) return;
    setActiveAiId('custom');
    setAiAnswer(generateAiAnswer(aiQuestion));
    setAiQuestion('');
  };

  // Compute SVG polyline for active time horizon
  const chartW = 520;
  const chartH = 120;
  const padX = 28;
  const padY = 18;
  const minVal = Math.min(...currentHorizon.points) - 0.5;
  const maxVal = Math.max(...currentHorizon.points) + 0.5;
  const span = Math.max(maxVal - minVal, 0.5);
  const coords = currentHorizon.points.map((val, idx) => {
    const x =
      currentHorizon.points.length === 1
        ? chartW / 2
        : padX + (idx / (currentHorizon.points.length - 1)) * (chartW - padX * 2);
    const y = padY + (1 - (val - minVal) / span) * (chartH - padY * 2);
    return { x, y, val };
  });
  const linePath = coords.map((c, i) => `${i === 0 ? 'M' : 'L'}${c.x.toFixed(1)},${c.y.toFixed(1)}`).join(' ');
  const areaPath = `${linePath} L${coords[coords.length - 1].x.toFixed(1)},${chartH - padY} L${coords[0].x.toFixed(1)},${chartH - padY} Z`;

  const quickLinks = [
    { id: 'excel-ingestion', label: 'ورود فایل Excel' },
    { id: 'kpi-analysis', label: 'تحلیل KPI' },
    { id: 'four-levels', label: 'گزارش‌گیری ۴ سطحی' },
    { id: 'analytical-dashboards', label: 'داشبوردهای تحلیلی' },
    { id: 'ai-assistant', label: 'دستیار هوشمند' },
    { id: 'word-excel-export', label: 'خروجی Word' },
    { id: 'time-horizons', label: 'تحلیل بازه‌های زمانی' },
    { id: 'strengths-idp', label: 'نقاط قوت و توسعه' },
    { id: 'attendance-discipline', label: 'حضور و غیاب' },
  ];

  return (
    <main id="top" className="flex-1">
      {/* Section 1: Product Intro Hero */}
      <section id="intro-value" className="relative overflow-hidden saas-hero-bg text-light-on-surface py-12 lg:py-20 border-b border-light-outline-variant/70">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-soft-accent/25 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-blue-gray-primary/15 blur-3xl"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-petrol-blue">
              <Sparkles className="w-4 h-4" />
              <span>معرفی جامع سامانه مدیریار</span>
            </span>

            <h1 className="text-3xl lg:text-5xl font-extrabold text-light-on-surface text-balance leading-tight">
              تصمیم‌گیری دقیق درباره سرمایه انسانی، بدون غرق شدن در اکسل‌ها
            </h1>

            <p className="text-base text-light-on-surface-variant leading-relaxed">
              مدیریار یک پلتفرم یکپارچه هوش مصنوعی برای مدیران منابع انسانی و مدیران ارشد است که داده‌های خام پرسنلی را به داشبوردهای تحلیلی، پاسخ‌های فوری به زبان فارسی و گزارش‌های آماده ارائه تبدیل می‌کند.
            </p>

            <div className="rounded-xl bg-light-surface-container-lowest/90 border border-light-outline-variant p-4 flex flex-col gap-1.5 saas-soft-shadow">
              <div className="flex items-center gap-2 text-petrol-blue text-sm font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>ارزش کلیدی برای مدیر</span>
              </div>
              <p className="text-sm text-light-on-surface-variant leading-relaxed">
                کاهش ۸۰ درصدی زمان آماده‌سازی گزارش‌های دوره‌ای، شفافیت کامل در ارزیابی ۳۶۰ درجه و شناسایی زودهنگام ریسک‌های عملکردی در تمام سطوح سازمان.
              </p>
            </div>

            <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant/80 p-4 flex flex-col gap-1">
              <span className="text-xs font-semibold text-petrol-blue">نمونه خروجی واقعی سامانه</span>
              <p className="text-sm text-light-on-surface leading-relaxed">
                «میانگین نمره عملکرد کل سازمان در بازه ۱۲ ماهه برابر ۷۵.۰ از ۱۰۰ است؛ ۶۵ نفر بر اساس شاخص آمادگی در وضعیت آماده ترفیع قرار دارند و رضایت شغلی به ۷۳٪ رسیده است.»
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={onOpenDemo}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold saas-soft-shadow cursor-pointer"
              >
                <PlayCircle className="w-4 h-4" />
                <span>مشاهده دمو</span>
              </button>
              <button
                type="button"
                onClick={onOpenConsult}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low text-sm font-semibold cursor-pointer"
              >
                <Headphones className="w-4 h-4" />
                <span>درخواست مشاوره</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="rounded-2xl bg-light-surface-container-lowest p-3 border border-light-outline-variant saas-elevated-shadow">
              <button
                type="button"
                onClick={() => onOpenLightbox(IMAGES.dashboardOrg, 'نمای کلی داشبورد سازمانی مدیریار')}
                className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.dashboardOrg}
                  alt="نمای کلی داشبورد سازمانی مدیریار و شاخص‌های کلیدی"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی تصویر</span>
                </span>
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {quickLinks.map((q) => (
                <a
                  key={q.id}
                  href={`#${q.id}`}
                  className="px-3 py-1.5 rounded-lg bg-light-surface-container-lowest border border-light-outline-variant text-xs font-medium text-light-on-surface-variant hover:text-petrol-blue hover:border-blue-gray-primary transition-colors whitespace-nowrap"
                >
                  {q.label}
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Excel Ingestion */}
      <section id="excel-ingestion" className="saas-section-base py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            <div className="lg:col-span-6 flex flex-col gap-2">
              <span className="text-sm font-semibold text-petrol-blue">دریافت و استانداردسازی داده</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface text-balance leading-snug">
                بارگذاری فایل‌های Excel و تبدیل فوری داده‌های خام به تحلیل ساختاریافته
              </h2>
            </div>
            <p className="lg:col-span-6 text-base text-light-on-surface-variant leading-relaxed">
              بدون نیاز به تغییر ساختار نرم‌افزارهای فعلی یا فرمول‌نویسی پیچیده، فایل‌های اکسل (.xlsx) خروجی از سیستم‌های حضور و غیاب، حقوق و دستمزد یا ارزیابی عملکرد را مستقیماً در سامانه بارگذاری کنید.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                icon: Upload,
                title: '۱. انتخاب فایل Excel (.xlsx)',
                desc: 'بارگذاری مستقیم فایل‌های ماهانه یا دوره‌ای پرسنل از طریق پنل فراخوانی داده.',
              },
              {
                icon: CheckCircle2,
                title: '۲. اعتبارسنجی و اتصال به دیتابیس',
                desc: 'تشخیص خودکار کدهای پرسنلی، دپارتمان‌ها و نرمال‌سازی داده‌های ناهمگون.',
              },
              {
                icon: Zap,
                title: '۳. به‌روزرسانی لحظه‌ای کل گزارش‌ها',
                desc: 'تولید خودکار نمودارهای سازمانی، رتبه‌بندی دپارتمان‌ها و کارنامه‌های فردی.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-xl bg-light-surface-container-lowest p-5 border border-light-outline-variant/80 saas-soft-shadow flex items-start gap-3"
              >
                <span className="w-10 h-10 rounded-lg bg-light-surface-container-low text-petrol-blue flex items-center justify-center shrink-0">
                  <item.icon className="w-5 h-5" />
                </span>
                <div className="flex flex-col gap-1">
                  <span className="text-sm font-bold text-light-on-surface">{item.title}</span>
                  <span className="text-xs text-light-on-surface-variant leading-relaxed">{item.desc}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7">
              <div className="rounded-2xl bg-light-surface-container-lowest p-3 border border-light-outline-variant saas-elevated-shadow">
                <button
                  type="button"
                  onClick={() =>
                    onOpenLightbox(IMAGES.excelUpload, 'بخش بارگذاری فایل اکسل و راهنمای متدولوژی سامانه')
                  }
                  className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
                >
                  <SafeImage
                    src={IMAGES.excelUpload}
                    alt="بخش بارگذاری داده جدید Excel در منوی کناری و راهنمای سامانه"
                    className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                  <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                    <ZoomIn className="w-4 h-4" />
                    <span>مشاهده با کیفیت کامل</span>
                  </span>
                </button>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="rounded-xl bg-light-surface-container-lowest p-5 border border-light-outline-variant saas-soft-shadow flex flex-col gap-2">
                <div className="flex items-center gap-2 text-petrol-blue text-sm font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  <span>ارزش و مزیت برای مدیر</span>
                </div>
                <p className="text-sm text-light-on-surface-variant leading-relaxed">
                  حذف کامل خطاهای انسانی در فرمول‌های اکسل و صرفه‌جویی ده‌ها ساعت وقت کارشناسان منابع انسانی در پایان هر فصل یا ماه کاری.
                </p>
              </div>

              <div className="rounded-xl bg-light-surface-container-low p-5 border border-light-outline-variant/80 flex flex-col gap-3">
                <span className="text-xs font-semibold text-petrol-blue">تست سریع فراخوانی فایل</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".xlsx,.xls,.csv"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-dashed border-blue-gray-primary bg-light-surface-container-lowest hover:bg-light-surface text-petrol-blue text-sm font-semibold cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>انتخاب فایل Excel یا CSV برای پیش‌نمایش</span>
                </button>
                {uploadedInfo ? (
                  <div className="text-xs text-light-on-surface leading-relaxed tabular-nums bg-light-surface-container-lowest rounded-lg p-3 border border-light-outline-variant">
                    فایل «{uploadedInfo.fileName}» شناسایی شد — نمایش بر اساس ساختار استاندارد {toPersianDigits(uploadedInfo.rows)} پرسنل در {toPersianDigits(uploadedInfo.departments)} دپارتمان (میانگین عملکرد {uploadedInfo.avgScore}).
                  </div>
                ) : (
                  <p className="text-xs text-light-on-surface-variant leading-relaxed">
                    «فراخوانی فایل اکسل ارزیابی سالانه ۲۳۲ پرسنل در ۸ دپارتمان مختلف، اتصال خودکار به پایگاه داده و محاسبه فوری میانگین عملکرد ۷۵.۰ در کمتر از چند ثانیه.»
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="px-4 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold cursor-pointer"
                >
                  مشاهده دمو
                </button>
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="px-4 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low text-sm font-semibold cursor-pointer"
                >
                  درخواست مشاوره
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3: KPI Analysis */}
      <section id="kpi-analysis" className="saas-section-alt py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-sm font-semibold text-petrol-blue">چارچوب ارزیابی ۳۶۰ درجه</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface text-balance leading-snug">
              تحلیل دقیق شاخص‌های کلیدی عملکرد (KPI) بر اساس وزن‌های استاندارد
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              مدیریار عملکرد هر فرد و واحد را بر پایه متدولوژی وزن‌دار (کیفیت خروجی، تحویل به‌موقع، کار تیمی، نوآوری و نظم اداری) محاسبه کرده و کارکنان را در چهار سطح A تا D دسته‌بندی می‌کند.
            </p>

            <div className="rounded-xl bg-light-surface-container-lowest p-5 border border-light-outline-variant saas-soft-shadow flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-light-on-surface">وزن‌دهی شاخص‌های کلیدی</span>
                <span className="font-mono text-xs text-light-on-surface-variant tabular-nums">۱۰۰٪ مجموع</span>
              </div>
              {[
                { label: 'کیفیت خروجی و دستاوردها', pct: '۴۰٪', width: 'w-2/5', bar: 'bg-blue-gray-primary' },
                { label: 'تحویل به‌موقع پروژه‌ها', pct: '۲۵٪', width: 'w-1/4', bar: 'bg-petrol-blue' },
                { label: 'کار تیمی و تعاملات سازمانی', pct: '۱۵٪', width: 'w-[15%]', bar: 'bg-soft-accent' },
                { label: 'نوآوری، یادگیری و نظم اداری', pct: '۲۰٪', width: 'w-1/5', bar: 'bg-blue-gray-primary' },
              ].map((row) => (
                <div key={row.label} className="flex flex-col gap-1">
                  <div className="flex justify-between text-xs">
                    <span>{row.label}</span>
                    <span className="tabular-nums font-semibold text-petrol-blue">{row.pct}</span>
                  </div>
                  <div className="h-2 rounded-full bg-light-surface-container-low overflow-hidden">
                    <div className={`h-full rounded-full ${row.width} ${row.bar}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-light-surface-container-low p-4 border border-light-outline-variant/80">
              <span className="text-xs font-semibold text-petrol-blue block mb-1">مثال سؤال تحلیلی</span>
              <p className="text-sm text-light-on-surface">
                «کدام دپارتمان‌ها بالاترین رضایت شغلی و کمترین میانگین تأخیر را در کنار هم ثبت کرده‌اند؟»
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 tabular-nums">
              {[
                { label: 'رضایت شغلی', val: '۷۳٪', sub: 'نظرسنجی دوره‌ای', color: 'text-petrol-blue' },
                { label: 'تعادل کار و زندگی', val: '۶۸٪', sub: 'شاخص رفاه', color: 'text-success' },
                { label: 'میانگین آموزش', val: '۷۵ ساعت', sub: 'به ازای هر کارمند', color: 'text-light-on-surface' },
                { label: 'میانگین تأخیر', val: '۷.۶ ساعت', sub: 'ثبت ورود تاخیری', color: 'text-warning' },
              ].map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-xl bg-light-surface-container-lowest p-4 border border-light-outline-variant saas-soft-shadow flex flex-col gap-1"
                >
                  <span className="text-xs text-light-on-surface-variant">{kpi.label}</span>
                  <span className={`text-xl font-bold ${kpi.color}`}>{kpi.val}</span>
                  <span className="text-xs text-light-on-surface-variant">{kpi.sub}</span>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-light-surface-container-lowest p-3 border border-light-outline-variant saas-elevated-shadow">
              <button
                type="button"
                onClick={() => onOpenLightbox(IMAGES.dashboardOrg, 'شاخص‌های کلیدی عملکرد و خلاصه مدیریتی')}
                className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.dashboardOrg}
                  alt="نمایش شاخص‌های کلیدی عملکرد در داشبورد مدیریار"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: 4-Level Interactive Explorer */}
      <section id="four-levels" className="saas-section-base py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="flex flex-col gap-2 max-w-2xl">
              <span className="text-sm font-semibold text-petrol-blue">عمق تحلیل از کلان تا جزئیات</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface leading-snug">
                گزارش‌گیری یکپارچه در چهار سطح سازمانی، دپارتمانی، تیمی و فردی
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="سطوح گزارش‌گیری"
              className="inline-flex flex-wrap gap-1.5 p-1.5 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant saas-soft-shadow"
            >
              {(['org', 'dept', 'team', 'indiv'] as AnalysisLevelKey[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={activeLevel === key}
                  onClick={() => setActiveLevel(key)}
                  className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                    activeLevel === key
                      ? 'bg-blue-gray-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                  }`}
                >
                  {ANALYSIS_LEVELS[key].tabLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl bg-light-surface-container-lowest p-4 lg:p-6 border border-light-outline-variant saas-elevated-shadow">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => onOpenLightbox(currentLevel.img, currentLevel.title)}
                className="group relative block w-full overflow-hidden rounded-xl border border-light-outline-variant/60 cursor-pointer"
              >
                <SafeImage
                  src={currentLevel.img}
                  alt={currentLevel.title}
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی این سطح</span>
                </span>
              </button>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <h3 className="text-xl font-bold text-light-on-surface">{currentLevel.title}</h3>
              <p className="text-sm text-light-on-surface-variant leading-relaxed">{currentLevel.desc}</p>

              <div className="rounded-xl bg-light-surface-container-low p-4 border border-light-outline-variant/80 flex flex-col gap-1">
                <span className="text-sm font-semibold text-petrol-blue">ارزش برای مدیر</span>
                <p className="text-xs text-light-on-surface-variant leading-relaxed">{currentLevel.benefit}</p>
              </div>

              <div className="rounded-xl bg-light-surface p-4 border border-light-outline-variant flex flex-col gap-1">
                <span className="text-xs font-semibold text-petrol-blue">نمونه گزارش واقعی</span>
                <p className="text-xs text-light-on-surface leading-relaxed">{currentLevel.example}</p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={onOpenDemo}
                  className="px-4 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold cursor-pointer"
                >
                  مشاهده دمو
                </button>
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="px-4 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low text-sm font-semibold cursor-pointer"
                >
                  درخواست مشاوره
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Analytical Dashboards */}
      <section id="analytical-dashboards" className="saas-section-alt py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-light-surface-container-lowest p-3 border border-light-outline-variant saas-elevated-shadow">
              <button
                type="button"
                onClick={() => onOpenLightbox(IMAGES.trendsChart, 'داشبورد نمودارهای توزیعی و روندی مدیریار')}
                className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.trendsChart}
                  alt="نمودار توزیع سطوح عملکردی و روند میانگین نمره عملکرد در مدیریار"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی داشبورد</span>
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-sm font-semibold text-petrol-blue">بصری‌سازی داده‌های پیچیده</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface text-balance leading-snug">
              داشبوردهای تحلیلی با نمودارهای مقایسه‌ای، روندی و توزیعی
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              توزیع سطوح عملکردی کل پرسنل (عالی، خوب، متوسط و نیازمند بهبود)، سیر تحول نمرات در دوره‌های مختلف و مقایسه بین واحدها در نمودارهای خوانا و تعاملی نمایش داده می‌شود.
            </p>

            <div className="grid grid-cols-4 gap-2 rounded-xl bg-light-surface-container-lowest p-4 border border-light-outline-variant saas-soft-shadow text-center tabular-nums">
              {[
                { label: 'عالی', pct: '۴٪', count: '۱۰ نفر', tone: 'text-success' },
                { label: 'خوب', pct: '۸۱٪', count: '۱۸۸ نفر', tone: 'text-petrol-blue' },
                { label: 'متوسط', pct: '۱۵٪', count: '۳۴ نفر', tone: 'text-warning' },
                { label: 'ضعیف', pct: '۰٪', count: '۰ نفر', tone: 'text-light-error' },
              ].map((d, i) => (
                <div
                  key={d.label}
                  className={`flex flex-col gap-0.5 ${i > 0 ? 'border-r border-light-outline-variant/60' : ''}`}
                >
                  <span className={`text-xs font-semibold ${d.tone}`}>{d.label}</span>
                  <span className="text-base font-bold">{d.pct}</span>
                  <span className="text-xs text-light-on-surface-variant">{d.count}</span>
                </div>
              ))}
            </div>

            <div className="rounded-xl bg-light-surface-container-low p-4 border border-light-outline-variant/80">
              <span className="text-xs font-semibold text-petrol-blue block mb-1">مثال گزارش واقعی</span>
              <p className="text-xs text-light-on-surface leading-relaxed">
                «مجموع عملکرد عالی و خوب سازمان ۸۵٪ از ۲۳۲ پرسنل است و روند میانگین نمره از ۷۳.۸ در بازه ۱ ماهه به ۷۵.۰ در بازه ۱۲ ماهه رسیده است.»
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6: Smart AI Assistant Spotlight */}
      <section
        id="ai-assistant"
        className="relative overflow-hidden saas-cta-gradient text-dark-on-surface py-12 lg:py-20 border-b border-dark-outline-variant/40"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-soft-accent/15 blur-3xl"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="inline-flex items-center gap-2 text-xs font-semibold text-soft-accent">
              <MessageSquare className="w-4 h-4" />
              <span>پاسخگویی هوشمند به زبان فارسی</span>
            </span>

            <h2 className="text-2xl lg:text-4xl font-bold text-dark-on-surface leading-snug">
              دستیار هوشمند پرسش و پاسخ: با داده‌های منابع انسانی گفتگو کنید
            </h2>

            <p className="text-sm text-dark-on-surface-variant leading-relaxed">
              نیازی به فیلترهای پیچیده ندارید. سؤال خود را به زبان طبیعی فارسی بنویسید و پاسخ دقیق را بر اساس داده‌های واقعی پایگاه داده سازمان دریافت کنید.
            </p>

            <div className="rounded-xl bg-dark-background/55 border border-dark-outline-variant/50 p-4 flex flex-col gap-3">
              <span className="text-xs font-semibold text-dark-on-surface">
                نمونه سؤال‌های واقعی (برای مشاهده پاسخ کلیک کنید)
              </span>
              <div className="flex flex-wrap gap-2">
                {AI_SAMPLE_PROMPTS.map((prompt) => (
                  <button
                    key={prompt.id}
                    type="button"
                    onClick={() => {
                      setActiveAiId(prompt.id);
                      setAiAnswer(prompt.answer);
                    }}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                      activeAiId === prompt.id
                        ? 'bg-blue-gray-primary text-dark-on-surface'
                        : 'bg-dark-background/60 text-dark-on-surface-variant hover:bg-blue-gray-primary/60'
                    }`}
                  >
                    {prompt.label}
                  </button>
                ))}
              </div>

              <div className="rounded-lg bg-dark-background/75 p-3.5 border border-dark-outline-variant/40 text-xs sm:text-sm text-dark-on-surface leading-relaxed">
                {aiAnswer}
              </div>

              <form onSubmit={handleAiSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  placeholder="سؤال دلخواه خود را بنویسید..."
                  className="flex-1 min-w-0 rounded-lg border border-dark-outline-variant/50 bg-dark-background/70 px-3 py-2 text-xs sm:text-sm text-dark-on-surface placeholder:text-dark-on-surface-variant/70 focus:outline-none focus:border-soft-accent"
                />
                <button
                  type="submit"
                  aria-label="ارسال سؤال"
                  className="px-3.5 py-2 rounded-lg bg-light-surface-container-lowest text-petrol-blue hover:bg-light-surface text-xs font-semibold inline-flex items-center gap-1 cursor-pointer shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>ارسال</span>
                </button>
              </form>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-dark-background/40 p-3 border border-dark-outline-variant/50 saas-elevated-shadow">
              <button
                type="button"
                onClick={() => onOpenLightbox(IMAGES.aiAssistant, 'محیط دستیار هوشمند پرسش و پاسخ مدیریار')}
                className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.aiAssistant}
                  alt="صفحه دستیار هوشمند پرسش و پاسخ منابع انسانی در مدیریار"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/85 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 7: Word Export */}
      <section id="word-excel-export" className="saas-section-base py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-sm font-semibold text-petrol-blue">آماده ارائه به مدیریت ارشد</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface leading-snug">
              گزارش‌های ساختاریافته مدیریتی با خروجی فوری Word
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              پیش از دریافت خروجی، متن خلاصه مدیریتی را در بخش «پیش‌نمایش گزارش» بررسی یا ویرایش کنید، تغییر را نهایی سازید و با یک کلیک سند رسمی Word را دانلود کنید.
            </p>

            <div className="rounded-xl bg-light-surface-container-lowest p-4 border border-light-outline-variant saas-soft-shadow flex flex-col gap-1.5">
              <div className="flex items-center gap-2 text-petrol-blue text-sm font-semibold">
                <FileText className="w-4 h-4" />
                <span>سند رسمی Word</span>
              </div>
              <p className="text-xs text-light-on-surface-variant leading-relaxed">
                شامل خلاصه مدیریتی متنی، تحلیل روندها و پیشنهادهای اجرایی آماده چاپ و ارائه در جلسات هیئت‌مدیره.
              </p>
            </div>

            <div className="rounded-xl bg-light-surface-container-low p-4 border border-light-outline-variant/80">
              <span className="text-xs font-semibold text-petrol-blue block mb-1">مثال خروجی واقعی</span>
              <p className="text-xs text-light-on-surface leading-relaxed">
                «دریافت جدول رتبه‌بندی ۸ دپارتمان (از فروش با امتیاز ۷۶.۸ تا مالی با ۷۳.۱) به همراه ستون‌های روند، رضایت و اضافه‌کاری.»
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-light-surface-container-lowest p-3 border border-light-outline-variant saas-elevated-shadow">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(IMAGES.wordExport, 'پیش‌نمایش گزارش و خروجی فوری Word و PDF')
                }
                className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.wordExport}
                  alt="پیش‌نمایش تفکیکی گزارش مدیریتی با دکمه‌های پیش‌نمایش و ذخیره Word و دریافت PDF"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 8: Time Horizon Switcher */}
      <section id="time-horizons" className="saas-section-alt py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-light-surface-container-lowest p-5 border border-light-outline-variant saas-elevated-shadow flex flex-col gap-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="text-base font-bold text-light-on-surface">
                  روند تغییرات عملکرد در بازه‌های زمانی
                </span>
                <div className="inline-flex gap-1 p-1 rounded-lg bg-light-surface-container-low border border-light-outline-variant">
                  {(['1m', '3m', '6m', '12m'] as TimeHorizonKey[]).map((key) => (
                    <button
                      key={key}
                      type="button"
                      onClick={() => setActiveHorizon(key)}
                      className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                        activeHorizon === key
                          ? 'bg-blue-gray-primary text-light-on-primary'
                          : 'text-light-on-surface-variant hover:text-light-on-surface'
                      }`}
                    >
                      {TIME_HORIZONS[key].label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 rounded-xl bg-light-surface p-4 border border-light-outline-variant/70 tabular-nums">
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-light-on-surface-variant">میانگین دوره</span>
                  <span className="text-2xl font-bold text-petrol-blue">{currentHorizon.score}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-light-on-surface-variant">تغییر نسبت به پایه</span>
                  <span className="text-2xl font-bold text-success">{currentHorizon.delta}</span>
                </div>
                <div className="flex flex-col gap-0.5">
                  <span className="text-xs text-light-on-surface-variant">وضعیت روند</span>
                  <span className="text-base font-bold text-light-on-surface pt-1">
                    {currentHorizon.status}
                  </span>
                </div>
              </div>

              <div className="rounded-xl bg-light-surface/60 border border-light-outline-variant/70 p-4">
                <svg
                  viewBox={`0 0 ${chartW} ${chartH + 24}`}
                  className="w-full h-36"
                  role="img"
                  aria-label={`نمودار روند عملکرد ${currentHorizon.label}`}
                >
                  <path d={areaPath} fill="#A9C3D0" fillOpacity="0.3" />
                  <path d={linePath} fill="none" stroke="#31566D" strokeWidth="2.5" strokeLinecap="round" />
                  {coords.map((c, idx) => (
                    <g key={currentHorizon.months[idx]}>
                      <circle cx={c.x} cy={c.y} r="4" fill="#31566D" />
                      {(currentHorizon.points.length <= 6 || idx % 2 === 0 || idx === currentHorizon.points.length - 1) && (
                        <text
                          x={c.x}
                          y={chartH + 14}
                          fontSize="10"
                          fill="#4E606D"
                          textAnchor="middle"
                        >
                          {currentHorizon.months[idx]}
                        </text>
                      )}
                    </g>
                  ))}
                </svg>
              </div>

              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(IMAGES.timeHorizons, 'پایش تیم‌ها و مقایسه بازه‌های زمانی ۱، ۳، ۶ و ۱۲ ماهه')
                }
                className="group relative block w-full overflow-hidden rounded-xl border border-light-outline-variant/80 cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.timeHorizons}
                  alt="گزارش تیمی و فیلتر بازه‌های زمانی ۱، ۳، ۶ و ۱۲ ماهه در سامانه مدیریار"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی</span>
                </span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-sm font-semibold text-petrol-blue">پایش مستمر در طول زمان</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface leading-snug">
              تحلیل تغییرات عملکرد در بازه‌های ۱، ۳، ۶ و ۱۲ ماهه
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              در نوار بالای سامانه می‌توانید بازه زمانی گزارش را بین ۱، ۳، ۶ یا ۱۲ ماهه تغییر دهید تا تمام نمودارها، رتبه‌ها و تحلیل‌های متنی بر اساس آن افق زمانی بازمحاسبه شوند.
            </p>
            <div className="rounded-xl bg-light-surface-container-low p-4 border border-light-outline-variant/80">
              <span className="text-xs font-semibold text-petrol-blue block mb-1">مثال گزارش واقعی</span>
              <p className="text-xs text-light-on-surface leading-relaxed">
                «بررسی تیم کاپا در مقایسه بازه ۳ ماهه با ۱۲ ماهه نشان می‌دهد نمره اعضا از ۷۵.۲ به ۷۷.۰ ارتقا یافته و پیشرفت اهداف فصل جاری به ۹۴٪ رسیده است.»
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: Strengths & IDP */}
      <section id="strengths-idp" className="saas-section-base py-12 lg:py-20 border-b border-light-outline-variant/60">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 flex flex-col gap-4">
            <span className="text-sm font-semibold text-petrol-blue">توسعه هدفمند استعدادها</span>
            <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface leading-snug">
              شناسایی نقاط قوت، زمینه‌های ارتقا و برنامه توسعه فردی (IDP)
            </h2>
            <p className="text-sm text-light-on-surface-variant leading-relaxed">
              مدیریار در سطح فردی، زیرنمره‌های شایستگی هر کارمند را تفکیک کرده، نقاط قوت برجسته را استخراج می‌کند و برای مهارت‌های نیازمند تقویت، برنامه پیشنهادی توسعه فردی (IDP) ارائه می‌دهد.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl bg-light-surface-container-lowest p-4 border border-success/40 flex flex-col gap-1">
                <span className="text-xs font-bold text-success">نقاط قوت کلیدی</span>
                <span className="text-xs text-light-on-surface leading-relaxed tabular-nums">
                  تحویل به‌موقع (۹۴)، تحقق اهداف (۸۷)، کیفیت خروجی (۸۴)
                </span>
              </div>
              <div className="rounded-xl bg-light-surface-container-lowest p-4 border border-warning/40 flex flex-col gap-1">
                <span className="text-xs font-bold text-warning">پیشنهاد توسعه (IDP)</span>
                <span className="text-xs text-light-on-surface leading-relaxed tabular-nums">
                  آموزش هدفمند در «کار تیمی» (۷۰) برای عبور از نمره ۸۳
                </span>
              </div>
            </div>

            <div className="rounded-xl bg-light-surface-container-low p-4 border border-light-outline-variant/80">
              <span className="text-xs font-semibold text-petrol-blue block mb-1">کارنامه نمونه محمد احمدی</span>
              <p className="text-xs text-light-on-surface leading-relaxed">
                «تحویل به‌موقع با نمره ۹۴ در سطح برجسته است؛ آموزش هدفمند در کار تیمی می‌تواند نمره کل او را از ۸۳.۴ بالاتر ببرد.»
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-light-surface-container-lowest p-3 border border-light-outline-variant saas-elevated-shadow">
              <button
                type="button"
                onClick={() =>
                  onOpenLightbox(IMAGES.idpStrengths, 'نقاط قوت، زمینه‌های ارتقا و برنامه توسعه فردی (IDP)')
                }
                className="group relative block w-full overflow-hidden rounded-xl cursor-pointer"
              >
                <SafeImage
                  src={IMAGES.idpStrengths}
                  alt="بخش نقاط قوت کلیدی، زمینه‌های توسعه و برنامه پیشنهادی IDP در گزارش فردی مدیریار"
                  className="w-full h-auto object-cover rounded-xl transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-dark-background/80 text-dark-on-surface text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>بزرگ‌نمایی</span>
                </span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Attendance & Discipline Table */}
      <section id="attendance-discipline" className="saas-section-alt py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 lg:px-6 flex flex-col gap-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
            <div className="max-w-2xl flex flex-col gap-2">
              <span className="text-sm font-semibold text-petrol-blue">انضباط کاری و رفاه پرسنل</span>
              <h2 className="text-2xl lg:text-4xl font-bold text-light-on-surface leading-snug">
                تحلیل حضور و غیاب، تأخیر، اضافه‌کاری و مقایسه واحدها
              </h2>
            </div>
            <div className="flex flex-wrap gap-6 tabular-nums">
              <div>
                <span className="block text-xs text-light-on-surface-variant">میانگین تأخیر کل</span>
                <span className="text-xl font-bold text-petrol-blue">۷.۶ ساعت</span>
              </div>
              <div>
                <span className="block text-xs text-light-on-surface-variant">اوج تأخیر (تحقیق و توسعه)</span>
                <span className="text-xl font-bold text-light-error">۸.۶۱ ساعت</span>
              </div>
              <div>
                <span className="block text-xs text-light-on-surface-variant">اوج اضافه‌کاری (عملیات)</span>
                <span className="text-xl font-bold text-light-on-surface">۲۴.۳ ساعت</span>
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant saas-elevated-shadow overflow-x-auto">
            <table className="w-full text-right border-collapse min-w-[680px]">
              <thead>
                <tr className="border-b border-light-outline-variant bg-light-surface-container-low/70 text-xs font-semibold text-light-on-surface-variant">
                  <th className="py-3.5 px-4">رتبه</th>
                  <th className="py-3.5 px-4">دپارتمان</th>
                  <th className="py-3.5 px-4">تعداد پرسنل</th>
                  <th className="py-3.5 px-4">میانگین عملکرد</th>
                  <th className="py-3.5 px-4">رضایت شغلی</th>
                  <th className="py-3.5 px-4">میانگین تأخیر</th>
                  <th className="py-3.5 px-4">میانگین اضافه‌کاری</th>
                  <th className="py-3.5 px-4">تغییر دوره</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-light-outline-variant/60 text-sm tabular-nums">
                {DEPARTMENTS_DATA.map((d) => (
                  <tr key={d.name} className="hover:bg-light-surface-container-low/40 transition-colors">
                    <td className="py-3.5 px-4 font-semibold text-petrol-blue">{toPersianDigits(d.rank)}</td>
                    <td className="py-3.5 px-4 font-semibold text-light-on-surface">{d.name}</td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant">{toPersianDigits(d.headcount)} نفر</td>
                    <td className="py-3.5 px-4 font-bold text-light-on-surface">{toPersianDigits(d.score)}</td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant">{toPersianDigits(d.satisfaction)}٪</td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant">
                      {toPersianDigits(d.avgDelayHours)} ساعت
                    </td>
                    <td className="py-3.5 px-4 text-light-on-surface-variant">
                      {toPersianDigits(d.avgOvertimeHours)} ساعت
                    </td>
                    <td
                      className={`py-3.5 px-4 font-semibold ${
                        d.trend.startsWith('-') ? 'text-light-error' : 'text-petrol-blue'
                      }`}
                    >
                      {d.trend}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </main>
  );
}
