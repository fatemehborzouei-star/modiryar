export type PageId = 'home' | 'product' | 'reports' | 'articles' | 'article-detail';

export interface RouteState {
  page: PageId;
  slug?: string;
  section?: string;
}

export const IMAGES = {
  heroSmartHr: "/assets/aistudio/Untitled_b3244acb.png",
  dashboardOrg: "/src/assets/images/article_kpi.webp",
  excelUpload: "/assets/aistudio/Screenshot_2026-12-26_at_16-22-57__________________________________c8ec0ed3.png",
  trendsChart: "/assets/aistudio/Screenshot_2026-12-24_at_00-30-23__________________________________c0c749e7.png",
  aiAssistant: "/assets/aistudio/Screenshot_2026-12-26_at_16-18-21__________________________________0f97b315.png",
  deptTable: "/assets/aistudio/Screenshot_2026-12-24_at_00-31-09__________________________________23914243.png",
  teamReport: "/assets/aistudio/Screenshot_2026-12-24_at_00-31-33__________________________________1a38480e.png",
  indivScorecard: "/assets/aistudio/Screenshot_2026-12-26_at_16-08-40__________________________________b69619c5.png",
  idpStrengths: "/src/assets/images/article_idp.webp",
  videoPoster: "/src/assets/images/video_poster_1798287049866.jpg",
  articleKpi: "/src/assets/images/article_retention.webp",
  articleOrg: "/src/assets/images/dashboard_org_1798287048717.jpg",
  wordExport: "/assets/aistudio/Screenshot_2026-12-26_at_16-34-12__________________________________e47587fc.png",
  timeHorizons: "/assets/aistudio/Screenshot_2026-12-26_at_16-38-03__________________________________84a85ec4.png",
  zeroOneLogo: "",
  fakhraLogo: "",
};

const PERSIAN_DIGITS = '۰۱۲۳۴۵۶۷۸۹';

export function toPersianDigits(input: string | number): string {
  return String(input).replace(/\d/g, (d) => PERSIAN_DIGITS[Number(d)] ?? d);
}

export interface GalleryItem {
  id: string;
  label: string;
  src: string;
  caption: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'org',
    label: 'داشبورد سازمانی',
    src: IMAGES.dashboardOrg,
    caption: 'نمای داشبورد گزارش سازمانی و خلاصه شاخص‌های کلان',
  },
  {
    id: 'ai',
    label: 'دستیار هوشمند',
    src: IMAGES.aiAssistant,
    caption: 'گفت‌وگو با دستیار هوشمند و دریافت پاسخ تحلیلی به زبان فارسی',
  },
  {
    id: 'dept',
    label: 'مقایسه دپارتمان‌ها',
    src: IMAGES.deptTable,
    caption: 'جدول رتبه‌بندی دپارتمان‌ها و مقایسه شاخص‌های کلیدی',
  },
  {
    id: 'indiv',
    label: 'کارنامه فردی و IDP',
    src: IMAGES.indivScorecard,
    caption: 'کارنامه عملکرد فردی، نقاط قوت و برنامه رشد (IDP)',
  },
];

export type AnalysisLevelKey = 'org' | 'dept' | 'team' | 'indiv';

export interface AnalysisLevelItem {
  key: AnalysisLevelKey;
  tabLabel: string;
  title: string;
  desc: string;
  benefit: string;
  example: string;
  img: string;
}

export const ANALYSIS_LEVELS: Record<AnalysisLevelKey, AnalysisLevelItem> = {
  org: {
    key: 'org',
    tabLabel: 'گزارش سازمانی',
    title: 'سطح اول: گزارش جامع سازمانی',
    desc: 'پایش وضعیت کلی ۲۳۲ نیروی انسانی سازمان، میانگین نمره عملکرد کل، رضایت شغلی و شناسایی تعداد افراد آماده ترفیع در سطح کلان.',
    benefit: 'ارائه تصویر شفاف و یکدست به مدیرعامل و هیئت‌مدیره بدون نیاز به جمع‌آوری فایل‌های پراکنده از واحدها.',
    example: '«میانگین نمره عملکرد کل سازمان ۷۵.۰ از ۱۰۰ و مجموع عملکرد عالی و خوب برابر ۸۵٪ است.»',
    img: IMAGES.dashboardOrg,
  },
  dept: {
    key: 'dept',
    tabLabel: 'گزارش دپارتمانی',
    title: 'سطح دوم: گزارش و رتبه‌بندی دپارتمانی',
    desc: 'مقایسه مستقیم و رتبه‌بندی ۸ دپارتمان سازمان از نظر امتیاز عملکرد، روند رشد یا افت، رضایت شغلی، تأخیر و اضافه‌کاری.',
    benefit: 'شناسایی دقیق واحدهای پیشرو و واحدهایی که نیازمند مداخله مدیریتی یا بازنگری فرایندها هستند.',
    example: '«دپارتمان فروش با امتیاز ۷۶.۸ و رضایت شغلی ۷۹٪ در رتبه اول و مالی با امتیاز ۷۳.۱ در رتبه هشتم قرار دارد.»',
    img: IMAGES.deptTable,
  },
  team: {
    key: 'team',
    tabLabel: 'گزارش تیمی',
    title: 'سطح سوم: پایش تیم‌ها و پروژه‌ها',
    desc: 'بررسی نمره اعضا، درصد پیشرفت اهداف فصل جاری، رضایت تیمی و وضعیت تطابق با زمان‌بندی (مطابق زمان‌بندی یا تأخیر جزئی).',
    benefit: 'کمک به سرپرستان و مدیران میانی برای کنترل انحراف زمانی پروژه‌ها قبل از پایان فصل.',
    example: '«تیم کاپا با پیشرفت ۹۴٪ در رتبه اول تیم‌ها و تیم یوتا با ۶۳٪ پیشرفت و برچسب تأخیر جزئی ثبت شده است.»',
    img: IMAGES.teamReport,
  },
  indiv: {
    key: 'indiv',
    tabLabel: 'گزارش فردی',
    title: 'سطح چهارم: کارنامه عملکرد فردی',
    desc: 'نمایش نمره فردی، مقایسه با میانگین دپارتمان و سازمان، تفکیک زیرنمره‌های شایستگی و جزئیات تأخیر، مرخصی و اضافه‌کاری.',
    benefit: 'مبنای مستند و عادلانه برای جلسات ارزیابی فردی، ترفیع و برنامه‌ریزی آموزشی.',
    example: '«محمد احمدی (کد PRS-1001) با امتیاز ۸۳.۴، عملکرد مطلوب و ۶ ساعت تأخیر در دوره ۱۲ ماهه.»',
    img: IMAGES.indivScorecard,
  },
};

export type TimeHorizonKey = '1m' | '3m' | '6m' | '12m';

export interface HorizonData {
  key: TimeHorizonKey;
  label: string;
  score: string;
  delta: string;
  status: string;
  points: number[];
  months: string[];
}

export const TIME_HORIZONS: Record<TimeHorizonKey, HorizonData> = {
  '1m': {
    key: '1m',
    label: '۱ ماهه',
    score: '۷۳.۸',
    delta: 'نقطه پایه',
    status: 'شروع دوره',
    points: [72.6, 73.1, 73.4, 73.8],
    months: ['هفته ۱', 'هفته ۲', 'هفته ۳', 'هفته ۴'],
  },
  '3m': {
    key: '3m',
    label: '۳ ماهه',
    score: '۷۴.۳',
    delta: '+۰.۵',
    status: 'رشد تدریجی',
    points: [73.8, 74.0, 74.3],
    months: ['دی', 'بهمن', 'اسفند'],
  },
  '6m': {
    key: '6m',
    label: '۶ ماهه',
    score: '۷۴.۷',
    delta: '+۰.۹',
    status: 'روند صعودی',
    points: [73.5, 73.8, 74.1, 74.3, 74.5, 74.7],
    months: ['مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'],
  },
  '12m': {
    key: '12m',
    label: '۱۲ ماهه',
    score: '۷۵.۰',
    delta: '+۱.۲',
    status: 'رشد پایدار',
    points: [73.1, 73.4, 73.6, 73.9, 74.0, 74.2, 74.4, 74.5, 74.7, 74.8, 74.9, 75.0],
    months: ['فروردین', 'اردیبهشت', 'خرداد', 'تیر', 'مرداد', 'شهریور', 'مهر', 'آبان', 'آذر', 'دی', 'بهمن', 'اسفند'],
  },
};

export interface DepartmentStat {
  rank: number;
  name: string;
  score: number;
  satisfaction: number;
  headcount: number;
  avgDelayHours: number;
  avgOvertimeHours: number;
  trend: string;
}

export const DEPARTMENTS_DATA: DepartmentStat[] = [
  { rank: 1, name: 'فروش', score: 76.8, satisfaction: 79, headcount: 32, avgDelayHours: 6.4, avgOvertimeHours: 21.8, trend: '+۱.۶' },
  { rank: 2, name: 'منابع انسانی', score: 75.8, satisfaction: 77, headcount: 18, avgDelayHours: 6.1, avgOvertimeHours: 14.5, trend: '+۱.۳' },
  { rank: 3, name: 'پشتیبانی مشتری', score: 75.6, satisfaction: 74, headcount: 36, avgDelayHours: 7.2, avgOvertimeHours: 19.6, trend: '+۱.۰' },
  { rank: 4, name: 'فناوری اطلاعات', score: 75.2, satisfaction: 75, headcount: 34, avgDelayHours: 7.9, avgOvertimeHours: 22.1, trend: '+۱.۴' },
  { rank: 5, name: 'عملیات', score: 74.9, satisfaction: 71, headcount: 42, avgDelayHours: 7.5, avgOvertimeHours: 24.3, trend: '+۰.۸' },
  { rank: 6, name: 'تحقیق و توسعه', score: 74.4, satisfaction: 73, headcount: 26, avgDelayHours: 8.61, avgOvertimeHours: 20.9, trend: '+۰.۶' },
  { rank: 7, name: 'بازاریابی', score: 74.0, satisfaction: 72, headcount: 22, avgDelayHours: 8.1, avgOvertimeHours: 18.2, trend: '+۰.۳' },
  { rank: 8, name: 'مالی', score: 73.1, satisfaction: 66, headcount: 22, avgDelayHours: 7.8, avgOvertimeHours: 23.0, trend: '-۰.۲' },
];

export type ReportCategoryKey = 'all' | 'org' | 'dept' | 'team' | 'indiv' | 'trend' | 'attendance' | 'strengths' | 'idp';

export interface SampleReport {
  id: Exclude<ReportCategoryKey, 'all'>;
  categoryLabel: string;
  formatLabel: string;
  fileSlot: string;
  title: string;
  usage: string;
  img: string;
  summary: string;
  metrics: { label: string; value: string; tone?: 'petrol' | 'success' | 'error' | 'default' }[];
  recommendations: string[];
  isWordPreviewCard?: boolean;
}

export const SAMPLE_REPORTS: SampleReport[] = [
  {
    id: 'org',
    categoryLabel: 'گزارش جامع عملکرد سازمان',
    formatLabel: 'Word + Dashboard',
    fileSlot: 'sample-org-performance.docx',
    title: 'گزارش جامع عملکرد سازمان',
    usage: 'کاربرد: ارائه نمای ۳۶۰ درجه به مدیرعامل و هیئت‌مدیره از وضعیت کل نیروی انسانی، بهره‌وری و آمادگی ترفیع در سطح کلان.',
    img: IMAGES.dashboardOrg,
    summary:
      'در بازه ۱۲ ماهه، میانگین نمره عملکرد ۲۳۲ پرسنل سازمان برابر ۷۵.۰ از ۱۰۰ است. ۶۵ نفر بر اساس شاخص آمادگی در وضعیت «آماده ترفیع» قرار دارند، رضایت شغلی ۷۳٪ و تعادل کار و زندگی ۶۸٪ ثبت شده است.',
    metrics: [
      { label: 'میانگین کل', value: '۷۵.۰ / ۱۰۰', tone: 'petrol' },
      { label: 'رضایت شغلی', value: '۷۳٪', tone: 'default' },
      { label: 'آماده ترفیع', value: '۶۵ نفر', tone: 'success' },
    ],
    recommendations: [
      'برنامه‌ریزی مسیر شغلی و ارزیابی ترفیع برای ۶۵ همکار واجد شرایط در سه‌ماهه آینده.',
      'پایش ویژه تعادل کار و زندگی در واحدهای با اضافه‌کاری بیش از ۲۲ ساعت در ماه.',
      'تدوین استاندارد بازخورد فصلی میان مدیران میانی برای حفظ رشد پایدار شاخص کل.',
    ],
  },
  {
    id: 'dept',
    categoryLabel: 'گزارش تحلیلی دپارتمان',
    formatLabel: 'Excel Table + Word',
    fileSlot: 'sample-department-analysis.xlsx',
    title: 'گزارش تحلیلی دپارتمان',
    usage: 'کاربرد: رتبه‌بندی و مقایسه مستقیم ۸ واحد سازمان برای شناسایی دپارتمان‌های پیشرو و واحدهای نیازمند بازنگری منابع.',
    img: IMAGES.deptTable,
    summary:
      'مقایسه ۸ دپارتمان سازمان نشان می‌دهد واحد فروش با امتیاز ۷۶.۸ و رضایت ۷۹٪ در رتبه اول قرار دارد. واحدهای منابع انسانی (۷۵.۸) و پشتیبانی مشتری (۷۵.۶) در رتبه‌های دوم و سوم هستند.',
    metrics: [
      { label: 'رتبه اول (فروش)', value: '۷۶.۸', tone: 'success' },
      { label: 'تعداد واحدها', value: '۸ دپارتمان', tone: 'petrol' },
      { label: 'رتبه هشتم (مالی)', value: '۷۳.۱', tone: 'error' },
    ],
    recommendations: [
      'انتقال تجربیات موفق واحد فروش در هدف‌گذاری ماهانه به سایر دپارتمان‌های اجرایی.',
      'بررسی بار کاری و توزیع منابع در دپارتمان مالی برای بهبود امتیاز از ۷۳.۱ به بالای ۷۵.',
      'برگزاری جلسات هم‌ترازی شاخص‌های KPI بین واحدهای عملیات و تحقیق و توسعه.',
    ],
  },
  {
    id: 'team',
    categoryLabel: 'گزارش عملکرد تیم',
    formatLabel: 'Dashboard + PDF',
    fileSlot: 'sample-team-performance.pdf',
    title: 'گزارش عملکرد تیم',
    usage: 'کاربرد: پایش پیشرفت اهداف فصلی تیم‌های اجرایی، رضایت اعضا و کنترل انحراف زمانی پروژه‌ها برای مدیران میانی.',
    img: IMAGES.teamReport,
    summary:
      'تیم کاپا با پیشرفت ۹۴٪ اهداف فصلی و نمره اعضا ۷۷ در رتبه اول تیم‌ها قرار دارد. تیم‌های یوتا و آلفا با برچسب «تأخیر جزئی» نیازمند بازبینی زمان‌بندی هستند.',
    metrics: [
      { label: 'پیشرفت تیم کاپا', value: '۹۴٪', tone: 'success' },
      { label: 'نمره تیم شی', value: '۷۶.۰', tone: 'petrol' },
      { label: 'تأخیر تیم یوتا', value: '۶۳٪ پیشرفت', tone: 'error' },
    ],
    recommendations: [
      'بازتوزیع وظایف و شفاف‌سازی وابستگی‌های بین‌تیمی در تیم یوتا جهت رفع تأخیر جزئی.',
      'ثبت و مستندسازی الگوی برنامه‌ریزی اسپرینت‌های تیم کاپا برای استفاده سایر تیم‌ها.',
      'برگزاری نشست پیگیری دوهفته‌ای برای پروژه‌های دارای پیشرفت کمتر از ۷۵٪.',
    ],
  },
  {
    id: 'indiv',
    categoryLabel: 'گزارش ارزیابی فردی کارکنان',
    formatLabel: 'Word + Scorecard',
    fileSlot: 'sample-individual-evaluation.docx',
    title: 'گزارش ارزیابی فردی کارکنان',
    usage: 'کاربرد: کارنامه مستند هر کارمند شامل مقایسه با میانگین دپارتمان و سازمان، ویژه جلسات بازخورد و تصمیم‌گیری ترفیع.',
    img: IMAGES.indivScorecard,
    summary:
      'کارنامه فردی محمد احمدی (کد PRS-1001، دپارتمان فروش): نمره کل ۸۳.۴ از ۱۰۰ (وضعیت مطلوب)، بالاتر از میانگین دپارتمان و سازمان، با ۶ ساعت تأخیر، ۴ روز مرخصی و ۲۳.۷ ساعت اضافه‌کاری.',
    metrics: [
      { label: 'نمره PRS-1001', value: '۸۳.۴ / ۱۰۰', tone: 'success' },
      { label: 'میانگین واحد', value: '۷۶.۸', tone: 'petrol' },
      { label: 'وضعیت', value: 'مطلوب', tone: 'default' },
    ],
    recommendations: [
      'قرار دادن همکار در فهرست نامزدهای ارتقا و مربیگری اعضای جدید تیم فروش.',
      'کاهش اضافه‌کاری از ۲۳.۷ ساعت از طریق تفویض وظایف روتین عملیاتی.',
      'تعیین هدف توسعه فصلی در شاخص کار تیمی برای عبور از نمره ۸۶.',
    ],
  },
  {
    id: 'trend',
    categoryLabel: 'گزارش روند شاخص‌های عملکرد',
    formatLabel: 'Trend Chart + PDF',
    fileSlot: 'sample-performance-trend.pdf',
    title: 'گزارش روند شاخص‌های عملکرد',
    usage: 'کاربرد: ردیابی تغییرات عملکرد سازمان در بازه‌های ۱، ۳، ۶ و ۱۲ ماهه و سنجش اثرگذاری برنامه‌های بهبود و آموزش.',
    img: IMAGES.trendsChart,
    summary:
      'روند میانگین نمره عملکرد کل سازمان از ۷۳.۸ در بازه ۱ ماهه به ۷۴.۳ (۳ ماهه)، ۷۴.۷ (۶ ماهه) و ۷۵.۰ در بازه ۱۲ ماهه رشد پیوسته داشته و ۸۵٪ پرسنل در سطح عالی و خوب قرار گرفته‌اند.',
    metrics: [
      { label: 'نمره ۱ ماهه', value: '۷۳.۸', tone: 'default' },
      { label: 'نمره ۱۲ ماهه', value: '۷۵.۰', tone: 'petrol' },
      { label: 'رشد دوره', value: '+۱.۲ واحد', tone: 'success' },
    ],
    recommendations: [
      'تداوم چرخه پایش فصلی و مقایسه هم‌زمان دوره‌های ۳ و ۱۲ ماهه.',
      'سنجش بازگشت سرمایه (ROI) دوره‌های آموزشی اجراشده در نیمه دوم سال.',
      'شناسایی ۳۴ همکار سطح متوسط برای ارتقا به سطح خوب در دوره بعدی.',
    ],
  },
  {
    id: 'attendance',
    categoryLabel: 'گزارش شاخص‌های حضور و غیاب',
    formatLabel: 'Excel + Analysis',
    fileSlot: 'sample-attendance-discipline.xlsx',
    title: 'گزارش شاخص‌های حضور و غیاب',
    usage: 'کاربرد: پایش تأخیر، اضافه‌کاری و مرخصی در واحدهای مختلف برای شناسایی الگوهای فرسودگی شغلی و بهبود انضباط کاری.',
    img: IMAGES.indivScorecard,
    summary:
      'میانگین تأخیر کل سازمان ۷.۶ ساعت در دوره است. بیشترین تأخیر در دپارتمان تحقیق و توسعه (۸.۶۱ ساعت) و بیشترین اضافه‌کاری در دپارتمان عملیات (۲۴.۳ ساعت) ثبت شده است.',
    metrics: [
      { label: 'میانگین تأخیر کل', value: '۷.۶ ساعت', tone: 'petrol' },
      { label: 'اوج تأخیر (R&D)', value: '۸.۶۱ ساعت', tone: 'error' },
      { label: 'اضافه‌کاری عملیات', value: '۲۴.۳ ساعت', tone: 'default' },
    ],
    recommendations: [
      'بررسی امکان شناورسازی ساعات شروع کار در تیم تحقیق و توسعه برای کاهش تأخیر ثبت‌شده.',
      'تحلیل علت اضافه‌کاری بالای واحد عملیات (۲۴.۳ ساعت) و پیشگیری از فرسودگی شغلی.',
      'مقایسه همبستگی میزان مرخصی استفاده‌نشده با افت رضایت شغلی در دپارتمان مالی.',
    ],
  },
  {
    id: 'strengths',
    categoryLabel: 'گزارش نقاط قوت و زمینه‌های بهبود',
    formatLabel: 'Competency Matrix',
    fileSlot: 'sample-strengths-gaps.docx',
    title: 'گزارش نقاط قوت و زمینه‌های بهبود',
    usage: 'کاربرد: تفکیک دقیق زیرنمره‌های شایستگی کارکنان و استخراج مهارت‌های برجسته در کنار شکاف‌های مهارتی قابل ارتقا.',
    img: IMAGES.idpStrengths,
    summary:
      'در تفکیک زیرنمره‌های شایستگی، «تحویل به‌موقع» با نمره ۹۴، «تحقق اهداف» با نمره ۸۷ و «کیفیت خروجی» با نمره ۸۴ نقاط قوت برجسته و «کار تیمی» با نمره ۷۰ زمینه قابل توسعه است.',
    metrics: [
      { label: 'تحویل به‌موقع', value: '۹۴ / ۱۰۰', tone: 'success' },
      { label: 'تحقق اهداف', value: '۸۷ / ۱۰۰', tone: 'petrol' },
      { label: 'کار تیمی', value: '۷۰ / ۱۰۰', tone: 'error' },
    ],
    recommendations: [
      'تخصیص پروژه‌های بین‌واحدی برای تقویت مهارت همکاری و هم‌افزایی تیمی.',
      'استفاده از الگوی زمان‌بندی و تحویل به‌موقع کارکنان برتر در آموزش‌های داخلی.',
      'بررسی مستمر فاصله امتیاز میان شایستگی‌های فنی و مهارت‌های نرم.',
    ],
  },
  {
    id: 'idp',
    categoryLabel: 'گزارش پیشنهادهای توسعه فردی (IDP)',
    formatLabel: 'Word Action Plan',
    fileSlot: 'sample-idp-recommendations.docx',
    title: 'گزارش پیشنهادهای توسعه فردی',
    usage: 'کاربرد: تدوین برنامه آموزشی اختصاصی برای هر کارمند بر اساس نقاط ضعف واقعی او و پایش رشد نمره در فصل بعد.',
    img: IMAGES.idpStrengths,
    summary:
      'بر اساس تحلیل شکاف مهارتی، شرکت در کارگاه هدفمند «کار تیمی و هم‌افزایی» طی ۹۰ روز آینده برای عبور از نمره ۸۳.۴ و آماده‌سازی برای نقش‌های سرپرستی پیشنهاد می‌شود.',
    metrics: [
      { label: 'نمره فعلی', value: '۸۳.۴', tone: 'petrol' },
      { label: 'محور تمرکز', value: 'کار تیمی', tone: 'error' },
      { label: 'افق بازبینی', value: '۳ ماهه', tone: 'success' },
    ],
    recommendations: [
      'ثبت‌نام در کارگاه عملی هم‌افزایی تیمی و ارتباطات مؤثر در ماه اول.',
      'تعریف یک پروژه مشترک با مشارکت حداقل ۳ واحد و بازخورد همتا.',
      'ارزیابی مجدد ۹۰ روزه و مقایسه تغییر نمره شایستگی کار تیمی.',
    ],
    isWordPreviewCard: true,
  },
];

export type ArticleCategoryKey = 'all' | 'hr-mgmt' | 'ai-hr' | 'kpi-data' | 'perf-eval' | 'org-dev' | 'news';

export const ARTICLE_CATEGORIES: { key: ArticleCategoryKey; label: string }[] = [
  { key: 'all', label: 'همه دسته‌ها' },
  { key: 'hr-mgmt', label: 'مدیریت منابع انسانی' },
  { key: 'ai-hr', label: 'هوش مصنوعی در منابع انسانی' },
  { key: 'kpi-data', label: 'تحلیل داده و شاخص‌های KPI' },
  { key: 'perf-eval', label: 'ارزیابی عملکرد کارکنان' },
  { key: 'org-dev', label: 'مدیریت و توسعه سازمانی' },
  { key: 'news', label: 'اخبار و به‌روزرسانی‌های مدیریار' },
];

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface ArticleItem {
  slug: string;
  category: Exclude<ArticleCategoryKey, 'all'>;
  categoryLabel: string;
  title: string;
  excerpt: string;
  image: string;
  date: string;
  readTime: string;
  lead: string;
  callout: string;
  sections: ArticleSection[];
}

export const CMS_ARTICLES: ArticleItem[] = [
  {
    slug: 'ai-360-evaluation',
    category: 'ai-hr',
    categoryLabel: 'هوش مصنوعی در منابع انسانی',
    title: 'چگونه هوش مصنوعی ارزیابی ۳۶۰ درجه کارکنان را از قضاوت سلیقه‌ای به تصمیم داده‌محور تبدیل می‌کند؟',
    excerpt: 'بررسی نقش مدل‌های تحلیلی و دستیار پرسش و پاسخ زبان طبیعی در افزایش دقت ارزیابی عملکرد و کشف استعدادهای پنهان سازمان.',
    image: IMAGES.videoPoster,
    date: '۱۴ دی ۱۴۰۵',
    readTime: '۸ دقیقه مطالعه',
    lead: 'در بسیاری از سازمان‌ها، ارزیابی عملکرد کارکنان هنوز بر پایه فرم‌های پراکنده، یادداشت‌های شخصی سرپرستان و فایل‌های اکسل دستی انجام می‌شود. این روش نه‌تنها زمان زیادی از مدیران منابع انسانی می‌گیرد، بلکه هنگام مقایسه دپارتمان‌های مختلف، امکان تحلیل دقیق و منصفانه را از بین می‌برد.',
    callout:
      '«هوش مصنوعی جایگزین قضاوت انسانی مدیر نیست؛ بلکه با پاک‌سازی داده‌های خام و کشف الگوهای پنهان در ۴ سطح سازمان، زمان مدیر را از گزارش‌سازی دستی به مربیگری و تصمیم‌گیری استراتژیک منتقل می‌کند.»',
    sections: [
      {
        heading: '۱. چرا مدل‌های سنتی ارزیابی پاسخگوی سازمان‌های امروز نیستند؟',
        paragraphs: [
          'زمانی که تعداد پرسنل از ۵۰ نفر فراتر می‌رود، رصد هم‌زمان شاخص‌هایی مانند کیفیت خروجی، تحویل به‌موقع، کار تیمی، تأخیرهای ورود و اضافه‌کاری برای یک تیم منابع انسانی دشوار می‌شود. نبود یک چارچوب وزن‌دهی شفاف باعث می‌شود کارکنان تصویر روشنی از معیارهای موفقیت خود نداشته باشند.',
        ],
      },
      {
        heading: '۲. نقش دستیار هوشمند پرسش و پاسخ و خروجی‌های ساختاریافته',
        paragraphs: [
          'در پلتفرم‌هایی مانند مدیریار، داده‌های خام اکسل پس از بارگذاری به شاخص‌های استاندارد تبدیل می‌شوند. مدیر می‌تواند در بازه‌های ۱، ۳، ۶ و ۱۲ ماهه روند تغییرات را ببیند، نقاط قوت و زمینه‌های توسعه فردی (IDP) را استخراج کند و با یک کلیک خلاصه مدیریتی Word دریافت نماید.',
        ],
      },
      {
        heading: '۳. گام‌های اجرایی برای پیاده‌سازی در سازمان شما',
        paragraphs: [],
        bullets: [
          'تعریف وزن‌های شفاف برای شاخص‌های عملکردی (برای مثال ۴۰٪ کیفیت خروجی و ۲۵٪ تحویل به‌موقع).',
          'یکپارچه‌سازی داده‌های حضور و غیاب و ارزیابی دوره‌ای در یک مخزن استاندارد.',
          'برگزاری جلسات بازخورد فصلی بر پایه کارنامه‌های مستند فردی و برنامه توسعه ۹۰ روزه.',
        ],
      },
    ],
  },
  {
    slug: 'kpi-design-framework',
    category: 'kpi-data',
    categoryLabel: 'تحلیل داده و شاخص‌های KPI',
    title: 'راهنمای جامع طراحی و وزن‌دهی شاخص‌های کلیدی عملکرد (KPI) در سازمان‌های ایرانی',
    excerpt: 'چگونه وزن‌های ۴۰٪ کیفیت خروجی، ۲۵٪ تحویل به‌موقع و ۱۵٪ کار تیمی را متناسب با فرهنگ و اهداف واحدهای مختلف تنظیم کنیم؟',
    image: IMAGES.dashboardOrg,
    date: '۱۰ دی ۱۴۰۵',
    readTime: '۷ دقیقه مطالعه',
    lead: 'انتخاب شاخص‌های کلیدی عملکرد بدون وزن‌دهی منطقی، یکی از رایج‌ترین خطاها در پیاده‌سازی نظام ارزیابی است. زمانی که همه شاخص‌ها وزن برابر داشته باشند، اولویت‌های استراتژیک سازمان در عمل کمرنگ می‌شوند.',
    callout:
      '«یک نظام وزن‌دهی خوب، رفتارهای مطلوب تیمی را تقویت می‌کند و ارتباط مستقیم میان تلاش روزانه کارمند و اهداف کلان سازمان را نشان می‌دهد.»',
    sections: [
      {
        heading: '۱. اصل توازن میان نتیجه و فرآیند',
        paragraphs: [
          'تخصیص ۴۰٪ وزن به کیفیت خروجی و دستاوردها، تمرکز تیم را روی ایجاد ارزش واقعی نگه می‌دارد. در کنار آن، اختصاص ۲۵٪ به تحویل به‌موقع و ۱۵٪ به کار تیمی مانع از رشد عملکردهای جزیره‌ای در سازمان می‌شود.',
        ],
      },
      {
        heading: '۲. تفاوت وزن‌دهی در واحدهای فروش، عملیات و فناوری',
        paragraphs: [
          'در واحد فروش، تحقق اهداف و رضایت مشتری اهمیت بیشتری دارد؛ اما در واحدهای فناوری اطلاعات و پشتیبانی، ثبات کیفیت، زمان پاسخ‌گویی و همکاری بین‌تیمی نقش تعیین‌کننده‌تری دارند.',
        ],
      },
      {
        heading: '۳. چک‌لیست بازبینی فصلی شاخص‌ها',
        paragraphs: [],
        bullets: [
          'اطمینان از قابل اندازه‌گیری بودن هر شاخص از طریق داده‌های واقعی ثبت‌شده.',
          'مقایسه توزیع نمرات در چهار سطح A تا D برای جلوگیری از خطای سهل‌گیری یا سخت‌گیری.',
          'به‌روزرسانی وزن‌ها حداکثر یک بار در سال و با اطلاع شفاف به همه تیم‌ها.',
        ],
      },
    ],
  },
  {
    slug: 'hr-retention-signals',
    category: 'hr-mgmt',
    categoryLabel: 'مدیریت منابع انسانی',
    title: 'تحلیل همبستگی تأخیر، اضافه‌کاری و رضایت شغلی برای پیشگیری از خروج نیروهای کلیدی',
    excerpt: 'داده‌های حضور و غیاب تنها یک گزارش اداری نیستند؛ چگونه از الگوی تغییرات تأخیر و اضافه‌کاری برای شناسایی فرسودگی شغلی استفاده کنیم.',
    image: IMAGES.articleKpi,
    date: '۵ دی ۱۴۰۵',
    readTime: '۶ دقیقه مطالعه',
    lead: 'اغلب سازمان‌ها تنها پس از دریافت نامه استعفای یک نیروی کلیدی متوجه نارضایتی او می‌شوند. در حالی که داده‌های حضور و غیاب، تأخیرهای متوالی و رشد اضافه‌کاری معمولاً چند ماه زودتر نشانه‌های اولیه فرسودگی شغلی را آشکار می‌کنند.',
    callout:
      '«ترکیب هم‌زمان شاخص تأخیر، اضافه‌کاری و رضایت شغلی به مدیر منابع انسانی اجازه می‌دهد پیش از خروج استعدادها، بار کاری را بازتنظیم کند.»',
    sections: [
      {
        heading: '۱. چرا اضافه‌کاری مداوم یک هشدار پنهان است؟',
        paragraphs: [
          'در نمونه تحلیل سازمانی مدیریار، دپارتمان عملیات با میانگین ۲۴.۳ ساعت اضافه‌کاری در ماه بیشترین فشار کاری را تجربه می‌کند. تداوم این وضعیت بدون جبران مناسب یا بهبود فرآیند، به کاهش انگیزه و افت کیفیت منجر می‌شود.',
        ],
      },
      {
        heading: '۲. خوانش صحیح تغییرات تأخیر در واحدهای مختلف',
        paragraphs: [
          'وقتی میانگین تأخیر در یک تیم تخصصی مانند تحقیق و توسعه (۸.۶۱ ساعت) از میانگین کل سازمان (۷.۶ ساعت) فراتر می‌رود، پیش از هر تصمیم انضباطی باید انعطاف ساعات کاری و هم‌سویی برنامه جلسات بررسی شود.',
        ],
      },
      {
        heading: '۳. اقدامات پیشگیرانه پیشنهادی',
        paragraphs: [],
        bullets: [
          'شناسایی تیم‌هایی که هم‌زمان اضافه‌کاری بالا و روند نزولی رضایت شغلی دارند.',
          'برگزاری جلسات گفت‌وگوی فردی بدون لحن تنبیهی با همکاران دارای تغییر الگوی حضور.',
          'پایش ماهانه شاخص تعادل کار و زندگی در کنار نمره عملکرد.',
        ],
      },
    ],
  },
  {
    slug: 'idp-actionable-plans',
    category: 'perf-eval',
    categoryLabel: 'ارزیابی عملکرد کارکنان',
    title: 'تبدیل نتایج ارزیابی فردی به برنامه توسعه فردی (IDP) قابل اجرا و اندازه‌گیری',
    excerpt: 'چرا اکثر فرم‌های ارزیابی سالانه در کشوی میز مدیران می‌مانند و چگونه با تعریف برنامه‌های آموزشی ۹۰ روزه، رشد واقعی بسازیم؟',
    image: IMAGES.idpStrengths,
    date: '۲۹ آذر ۱۴۰۵',
    readTime: '۵ دقیقه مطالعه',
    lead: 'هدف نهایی ارزیابی عملکرد، نمره‌دادن و بایگانی کردن گزارش‌ها نیست. ارزش واقعی زمانی شکل می‌گیرد که مدیر و کارمند روی یک برنامه مشخص، کوتاه‌مدت و قابل اندازه‌گیری برای ارتقای مهارت‌ها توافق کنند.',
    callout:
      '«بهترین برنامه توسعه فردی، برنامه‌ای است که روی یک شکاف مهارتی مشخص تمرکز دارد و ظرف ۹۰ روز با معیار عددی بازبینی می‌شود.»',
    sections: [
      {
        heading: '۱. تفکیک نقاط قوت از شکاف‌های مهارتی',
        paragraphs: [
          'در کارنامه نمونه فردی (کد PRS-1001)، تحویل به‌موقع با نمره ۹۴ یک نقطه قوت برجسته است و کار تیمی با نمره ۷۰ بهترین فرصت رشد محسوب می‌شود. تمرکز روی یک محور مشخص، اثربخشی آموزش را چند برابر می‌کند.',
        ],
      },
      {
        heading: '۲. طراحی بازبینی ۹۰ روزه به‌جای انتظار یک‌ساله',
        paragraphs: [
          'بازخورد سالانه فاصله زیادی با رفتارهای روزمره دارد. تعریف کارگاه‌های عملی، مربیگری همتا و ارزیابی مجدد پس از سه ماه باعث می‌شود رشد مهارت در داده‌های واقعی دوره بعدی دیده شود.',
        ],
      },
      {
        heading: '۳. عناصر کلیدی یک سند IDP مؤثر',
        paragraphs: [],
        bullets: [
          'نام مهارت هدف و نمره پایه فعلی.',
          'اقدام آموزشی یا پروژه عملی مشخص با مهلت زمانی روشن.',
          'شاخص موفقیت و تاریخ جلسه بازبینی با مدیر مستقیم.',
        ],
      },
    ],
  },
  {
    slug: 'org-maturity-scaling',
    category: 'org-dev',
    categoryLabel: 'مدیریت و توسعه سازمانی',
    title: 'مدیریت عملکرد در مقیاس چند دپارتمانی: مقایسه روندهای ۱، ۳، ۶ و ۱۲ ماهه',
    excerpt: 'روش‌شناسی رتبه‌بندی عادلانه دپارتمان‌های فروش، عملیات، فناوری اطلاعات و مالی در جلسات بازبینی فصلی مدیریت ارشد.',
    image: IMAGES.articleOrg,
    date: '۲۲ آذر ۱۴۰۵',
    readTime: '۹ دقیقه مطالعه',
    lead: 'نگاه مقطعی به نمره یک ماه، تصویر کاملی از سلامت سازمان نمی‌دهد. نوسانات فصلی فروش، زمان تحویل پروژه‌های فنی و فشار پایان سال مالی همگی نیازمند مقایسه هم‌زمان در افق‌های زمانی کوتاه‌مدت و بلندمدت هستند.',
    callout:
      '«ترکیب تحلیل ۱ ماهه برای تشخیص شوک‌های فوری و تحلیل ۱۲ ماهه برای رصد بلوغ سازمانی، پایه‌ی تصمیم‌گیری پایدار در سطح هیئت‌مدیره است.»',
    sections: [
      {
        heading: '۱. چرا افق زمانی تک‌بعدی گمراه‌کننده است؟',
        paragraphs: [
          'در یک بازه ۱ ماهه ممکن است میانگین سازمان ۷۳.۸ باشد، در حالی که روند ۱۲ ماهه عدد ۷۵.۰ و رشد پایدار +۱.۲ را نشان می‌دهد. تصمیم‌گیری صرفاً بر اساس یک نقطه زمانی، ریسک واکنش‌های شتاب‌زده را افزایش می‌دهد.',
        ],
      },
      {
        heading: '۲. هم‌راستایی تیم‌ها با ریتم دپارتمان',
        paragraphs: [
          'مقایسه درصد پیشرفت اهداف تیم‌هایی مانند کاپا (۹۴٪) و یوتا (۶۳٪) در بستر زمان به مدیران ارشد کمک می‌کند میان افت موقتی و گلوگاه ساختاری تمایز قائل شوند.',
        ],
      },
      {
        heading: '۳. چارچوب برگزاری جلسات بازبینی فصلی',
        paragraphs: [],
        bullets: [
          'آغاز جلسه با نمای کلان سازمان و توزیع عملکرد در سطوح عالی تا نیازمند بهبود.',
          'بررسی دو دپارتمان پیشرو برای ثبت الگوهای موفق و دو واحد نیازمند حمایت.',
          'تثبیت اقدامات اصلاحی در خلاصه مدیریتی و پیگیری در افق ۳ ماهه بعدی.',
        ],
      },
    ],
  },
  {
    slug: 'modiryar-v14-release',
    category: 'news',
    categoryLabel: 'اخبار و به‌روزرسانی‌های مدیریار',
    title: 'انتشار نسخه ۱.۴ سامانه مدیریار با قابلیت خروجی ساختاریافته Word و دستیار پرسش و پاسخ فارسی',
    excerpt: 'آشنایی با امکانات جدید نسخه سازمانی ۱.۴ شامل پیش‌نمایش ویرایش‌پذیر گزارش‌ها، پایش ۴ سطحی و پردازش سریع فایل‌های اکسل.',
    image: IMAGES.aiAssistant,
    date: '۱۵ آذر ۱۴۰۵',
    readTime: '۴ دقیقه مطالعه',
    lead: 'نسخه ۱.۴ سامانه مدیریار با تمرکز بر کاهش زمان تهیه گزارش‌های جلسات هیئت‌مدیره و بهبود تجربه تعامل فارسی با داده‌های منابع انسانی منتشر شد.',
    callout:
      '«در نسخه جدید، تمامی مراحل از بارگذاری فایل اکسل تا دریافت گزارش رسمی Word در یک محیط یکپارچه و بدون نیاز به ابزار جانبی انجام می‌شود.»',
    sections: [
      {
        heading: '۱. پیش‌نمایش و ویرایش خلاصه مدیریتی پیش از دانلود',
        paragraphs: [
          'مدیران منابع انسانی اکنون می‌توانند پیش از خروجی نهایی، متن تحلیلی گزارش را بازبینی کرده، نکات کلیدی جلسه را اضافه کنند و سند رسمی آماده ارائه را دریافت نمایند.',
        ],
      },
      {
        heading: '۲. بهبود دقت دستیار پرسش و پاسخ به زبان طبیعی',
        paragraphs: [
          'پاسخ‌گویی به سؤالات ترکیبی درباره کدهای پرسنلی، مقایسه دپارتمان‌ها، میانگین تأخیر و پیشنهادهای توسعه فردی (IDP) با سرعت بالاتر و استناد دقیق به داده‌های دوره انجام می‌شود.',
        ],
      },
      {
        heading: '۳. سایر بهبودهای نسخه سازمانی ۱.۴',
        paragraphs: [],
        bullets: [
          'پشتیبانی بهتر از تغییر فوری بازه‌های ۱، ۳، ۶ و ۱۲ ماهه در تمام نمودارها.',
          'افزوده شدن کتابخانه نمونه گزارش‌ها در ۸ قالب تخصصی مدیریتی.',
          'بهبود خوانایی جداول رتبه‌بندی و کارنامه‌های فردی در نمایشگرهای موبایل و دسکتاپ.',
        ],
      },
    ],
  },
];

export const AI_SAMPLE_PROMPTS = [
  {
    id: '1',
    label: 'عملکرد PRS-1001 چطور است؟',
    answer:
      'پاسخ سامانه: محمد احمدی (کد PRS-1001) در دپارتمان فروش نمره کل ۸۳.۴ از ۱۰۰ را کسب کرده که از میانگین دپارتمان (۷۶.۸) و سازمان (۷۵.۰) بالاتر است. نقطه قوت اصلی او «تحویل به‌موقع» با نمره ۹۴ است و در دوره ۱۲ ماهه ۶ ساعت تأخیر و ۲۳.۷ ساعت اضافه‌کاری داشته است.',
  },
  {
    id: '2',
    label: 'رتبه اول دپارتمان‌ها کدام است؟',
    answer:
      'پاسخ سامانه: دپارتمان فروش با امتیاز عملکرد ۷۶.۸، رضایت شغلی ۷۹٪ و ۳۲ پرسنل در رتبه اول سازمان قرار دارد. پس از آن منابع انسانی با امتیاز ۷۵.۸ و پشتیبانی مشتری با امتیاز ۷۵.۶ در رتبه‌های دوم و سوم هستند.',
  },
  {
    id: '3',
    label: 'پیشنهاد توسعه برای تیم فروش؟',
    answer:
      'پاسخ سامانه: بر اساس ماتریس شایستگی‌ها، بیشترین پتانسیل رشد در تیم فروش مربوط به شاخص «کار تیمی» (میانگین ۷۰) است که با کارگاه‌های هم‌افزایی ۹۰ روزه می‌تواند میانگین را بیش از ۲ واحد ارتقا دهد.',
  },
];

export function generateAiAnswer(question: string): string {
  const q = question.trim().toLowerCase();
  if (!q) return AI_SAMPLE_PROMPTS[0].answer;
  if (q.includes('1001') || q.includes('احمدی') || q.includes('محمد')) {
    return AI_SAMPLE_PROMPTS[0].answer;
  }
  if (q.includes('مالی') || q.includes('هشتم') || q.includes('ضعیف')) {
    return 'پاسخ سامانه: دپارتمان مالی با امتیاز عملکرد ۷۳.۱، رضایت شغلی ۶۶٪ و روند -۰.۲ در رتبه هشتم قرار دارد. بازبینی بار کاری و میانگین اضافه‌کاری ۲۳.۰ ساعت در این واحد توصیه می‌شود.';
  }
  if (q.includes('تأخیر') || q.includes('تاخیر') || q.includes('حضور') || q.includes('اضافه')) {
    return 'پاسخ سامانه: میانگین تأخیر کل سازمان ۷.۶ ساعت در دوره است. بیشترین تأخیر در دپارتمان تحقیق و توسعه (۸.۶۱ ساعت) و بیشترین اضافه‌کاری در دپارتمان عملیات (۲۴.۳ ساعت) ثبت شده است.';
  }
  if (q.includes('تیم') || q.includes('کاپا') || q.includes('یوتا') || q.includes('پروژه')) {
    return 'پاسخ سامانه: در سطح تیمی، تیم کاپا با پیشرفت ۹۴٪ اهداف فصلی و نمره اعضا ۷۷ در رتبه اول قرار دارد. تیم یوتا با ۶۳٪ پیشرفت و برچسب «تأخیر جزئی» نیازمند بازبینی زمان‌بندی است.';
  }
  if (q.includes('ترفیع') || q.includes('آماده') || q.includes('کل سازمان') || q.includes('پرسنل')) {
    return 'پاسخ سامانه: از مجموع ۲۳۲ پرسنل سازمان در بازه ۱۲ ماهه، میانگین نمره عملکرد ۷۵.۰ از ۱۰۰ است، ۸۵٪ کارکنان در سطوح عالی و خوب قرار دارند و ۶۵ نفر در وضعیت «آماده ترفیع» شناسایی شده‌اند.';
  }
  if (q.includes('idp') || q.includes('توسعه') || q.includes('آموزش') || q.includes('بهبود')) {
    return AI_SAMPLE_PROMPTS[2].answer;
  }
  if (q.includes('رتبه') || q.includes('اول') || q.includes('بهترین') || q.includes('فروش') || q.includes('دپارتمان')) {
    return AI_SAMPLE_PROMPTS[1].answer;
  }
  return 'پاسخ سامانه: بر اساس داده‌های ۱۲ ماهه ۲۳۲ پرسنل در ۸ دپارتمان، میانگین عملکرد کل ۷۵.۰، رضایت شغلی ۷۳٪ و تعادل کار و زندگی ۶۸٪ است. می‌توانید درباره کد پرسنلی PRS-1001، مقایسه دپارتمان‌ها، تأخیر و اضافه‌کاری یا برنامه توسعه تیم‌ها بپرسید.';
}

export function downloadReportAsDoc(report: SampleReport): void {
  const html = `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
<meta charset="UTF-8" />
<title>${report.title}</title>
<style>
  body { font-family: Tahoma, Arial, sans-serif; direction: rtl; color: #293B49; padding: 32px; line-height: 1.9; }
  h1 { color: #31566D; border-bottom: 2px solid #A9C3D0; padding-bottom: 10px; }
  h2 { color: #47758D; margin-top: 24px; }
  .meta { color: #4E606D; font-size: 13px; margin-bottom: 20px; }
  .box { background: #E9EEF2; border: 1px solid #D3DDE3; padding: 16px; border-radius: 8px; margin: 16px 0; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; }
  th, td { border: 1px solid #D3DDE3; padding: 10px; text-align: right; }
  th { background: #31566D; color: #F5F7F8; }
</style>
</head>
<body>
  <h1>${report.title}</h1>
  <div class="meta">تهیه‌شده توسط سامانه هوشمند مدیریار | شناسه سند: ${report.fileSlot} | دوره: ۱۲ ماهه ۱۴۰۵</div>
  <div class="box">
    <strong>خلاصه مدیریتی:</strong>
    <p>${report.summary}</p>
  </div>
  <h2>شاخص‌های کلیدی گزارش</h2>
  <table>
    <tr>${report.metrics.map((m) => `<th>${m.label}</th>`).join('')}</tr>
    <tr>${report.metrics.map((m) => `<td>${m.value}</td>`).join('')}</tr>
  </table>
  <h2>پیشنهادهای اجرایی</h2>
  <ul>
    ${report.recommendations.map((r) => `<li>${r}</li>`).join('')}
  </ul>
  <p class="meta">© ۱۴۰۵ مدیریار — محصولی از تیم صفر و یک</p>
</body>
</html>`;

  const blob = new Blob(['\ufeff', html], { type: 'application/msword;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = report.fileSlot.replace(/\.(docx|xlsx|pdf)$/i, '.doc');
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
