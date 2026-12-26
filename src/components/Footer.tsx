import { Mail, MapPin, Phone } from 'lucide-react';
import { type PageId } from '../data/content';

interface FooterProps {
  onNavigate: (page: PageId, opts?: { section?: string }) => void;
  onOpenConsult: () => void;
}

export function Footer({ onNavigate, onOpenConsult }: FooterProps) {
  return (
    <footer id="footer-contact" className="saas-footer-gradient text-dark-on-surface border-t border-dark-outline-variant/60">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 py-12 grid grid-cols-1 md:grid-cols-12 gap-8">
        <div className="md:col-span-4 flex flex-col gap-4">
          <div className="flex items-center gap-4">
            <div
              className="h-14 w-14 rounded-xl bg-light-surface-container-lowest/10 border border-dark-outline-variant/60 flex items-center justify-center shrink-0"
              aria-label="لوگو تیم صفر و یک"
            >
              <svg viewBox="0 0 48 48" className="w-10 h-10" fill="none" aria-hidden="true">
                <rect x="6" y="10" width="16" height="28" rx="8" stroke="#A9C3D0" strokeWidth="4" />
                <path d="M32 14L38 10V38" stroke="#E8EFF3" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <line x1="29" y1="38" x2="43" y2="38" stroke="#47758D" strokeWidth="4" strokeLinecap="round" />
              </svg>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-dark-on-surface">مدیریار</span>
              <span className="text-sm text-dark-on-surface-variant">محصولی از تیم صفر و یک</span>
            </div>
          </div>

          <div className="flex items-center gap-3 rounded-xl bg-dark-background/40 border border-dark-outline-variant/50 px-3.5 py-2.5">
            <div
              className="w-9 h-9 rounded-full bg-blue-gray-primary/30 border border-soft-blue-slate/40 flex items-center justify-center shrink-0"
              aria-label="لوگو شتاب‌دهنده فخرا"
            >
              <svg viewBox="0 0 36 36" className="w-6 h-6" fill="none" aria-hidden="true">
                <polygon points="18,4 30,18 18,32 6,18" stroke="#A9C3D0" strokeWidth="2.5" fill="rgba(71,117,141,0.35)" />
                <circle cx="18" cy="18" r="4" fill="#E8EFF3" />
              </svg>
            </div>
            <span className="text-xs font-medium text-dark-on-surface-variant">
              تحت حمایت شتاب‌دهنده فخرا
            </span>
          </div>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <h4 className="text-base font-semibold text-dark-on-surface">دسترسی سریع</h4>
          <ul className="grid grid-cols-2 gap-2 text-sm text-dark-on-surface-variant">
            <li>
              <button
                type="button"
                onClick={() => onNavigate('home')}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                صفحه اصلی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('product')}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                معرفی سامانه
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('product', { section: 'excel-ingestion' })}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                ورود داده Excel
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('product', { section: 'kpi-analysis' })}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                تحلیل KPI
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('product', { section: 'four-levels' })}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                گزارش ۴ سطحی
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('product', { section: 'ai-assistant' })}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                دستیار هوشمند
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('reports')}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                نمونه گزارش‌ها
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => onNavigate('articles')}
                className="hover:text-dark-on-surface transition-colors cursor-pointer"
              >
                اخبار و مقالات
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 flex flex-col gap-3">
          <h4 className="text-base font-semibold text-dark-on-surface">اطلاعات تماس و ارتباط</h4>
          <div className="flex flex-col gap-2 text-sm text-dark-on-surface-variant">
            <span className="inline-flex items-center gap-2">
              <Phone className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span className="tabular-nums">تلفن مشاوره سازمانی: ۰۲۱-۸۸۰۰۱۲۳۴</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <Mail className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>info@modiryar.ai</span>
            </span>
            <span className="inline-flex items-center gap-2">
              <MapPin className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>تهران، بزرگراه شهید همت، برج فناوری</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-2">
            <button
              type="button"
              onClick={onOpenConsult}
              className="px-3.5 py-2 rounded-lg bg-light-surface-container-lowest/15 hover:bg-light-surface-container-lowest/25 text-dark-on-surface text-xs font-medium transition-colors cursor-pointer"
            >
              رزرو جلسه مشاوره
            </button>
            <a
              href="mailto:info@modiryar.ai"
              className="px-3.5 py-2 rounded-lg bg-blue-gray-primary/50 hover:bg-blue-gray-primary text-dark-on-surface text-xs font-medium transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="mailto:info@modiryar.ai"
              className="px-3.5 py-2 rounded-lg bg-blue-gray-primary/50 hover:bg-blue-gray-primary text-dark-on-surface text-xs font-medium transition-colors"
            >
              Telegram
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-dark-outline-variant/60 py-4 px-4 lg:px-6">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-dark-on-surface-variant">
          <span>© ۱۴۰۵ مدیریار — تمامی حقوق مادی و معنوی این پروژه متعلق به تیم صفر و یک است.</span>
          <span>پلتفرم تحلیل هوشمند منابع انسانی</span>
        </div>
      </div>
    </footer>
  );
}
