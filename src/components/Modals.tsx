import { useEffect, useState, type FormEvent } from 'react';
import { CheckCircle2, Download, Play, Printer, X } from 'lucide-react';
import { downloadReportAsDoc, type SampleReport } from '../data/content';
import { SafeImage } from './SafeImage';

export function LightboxModal({
  src,
  title,
  onClose,
}: {
  src: string;
  title: string;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-background/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={title}
    >
      <div
        className="max-w-6xl w-full bg-light-surface-container-lowest rounded-2xl p-4 flex flex-col gap-3 saas-elevated-shadow"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4">
          <span className="text-base font-semibold text-light-on-surface truncate">{title}</span>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن پیش‌نمایش"
            className="w-10 h-10 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <SafeImage
          src={src}
          alt={title}
          className="w-full max-h-[80vh] object-contain rounded-xl border border-light-outline-variant bg-light-surface"
        />
      </div>
    </div>
  );
}

export function SampleReportModal({
  report,
  onClose,
  onRequestCustom,
}: {
  report: SampleReport;
  onClose: () => void;
  onRequestCustom: (reportTitle: string) => void;
}) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-background/75 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={report.title}
    >
      <div
        className="max-w-4xl w-full max-h-[90vh] overflow-y-auto bg-light-surface-container-lowest rounded-2xl p-6 border border-light-outline-variant saas-elevated-shadow flex flex-col gap-5"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-light-outline-variant pb-4">
          <div className="flex flex-col gap-1">
            <span className="text-xs font-semibold text-petrol-blue">پیش‌نمایش کامل سند مدیریتی</span>
            <h3 className="text-xl font-bold text-light-on-surface">{report.title}</h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-10 h-10 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-xl bg-light-surface p-5 border border-light-outline-variant flex flex-col gap-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-sm font-semibold text-petrol-blue">خلاصه مدیریتی (قالب سند Word)</span>
            <span className="font-mono text-xs text-light-on-surface-variant">{report.fileSlot}</span>
          </div>
          <p className="text-sm leading-relaxed text-light-on-surface">{report.summary}</p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
            {report.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-lg bg-light-surface-container-lowest p-3 border border-light-outline-variant/80 flex flex-col gap-0.5 tabular-nums"
              >
                <span className="text-xs text-light-on-surface-variant">{m.label}</span>
                <span
                  className={`text-base font-bold ${
                    m.tone === 'error'
                      ? 'text-light-error'
                      : m.tone === 'success'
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

        <SafeImage
          src={report.img}
          alt={`نمونه کامل ${report.title}`}
          className="w-full h-auto max-h-80 object-cover object-top rounded-xl border border-light-outline-variant"
        />

        <div className="flex flex-col gap-2">
          <h4 className="text-sm font-semibold text-light-on-surface">پیشنهادهای اجرایی استخراج‌شده</h4>
          <ul className="list-disc pr-5 flex flex-col gap-1.5 text-sm text-light-on-surface-variant">
            {report.recommendations.map((rec) => (
              <li key={rec}>{rec}</li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-light-outline-variant">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => downloadReportAsDoc(report)}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-petrol-blue text-light-on-primary hover:bg-blue-gray-primary text-sm font-semibold cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>دانلود فایل Word</span>
            </button>
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container text-sm font-medium cursor-pointer"
            >
              <Printer className="w-4 h-4" />
              <span>چاپ</span>
            </button>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              onRequestCustom(report.title);
            }}
            className="px-4 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold cursor-pointer"
          >
            درخواست گزارش اختصاصی مشابه
          </button>
        </div>
      </div>
    </div>
  );
}

interface LeadModalProps {
  mode: 'demo' | 'consult' | 'custom';
  defaultReportType?: string;
  onClose: () => void;
}

export function LeadModal({ mode, defaultReportType = '', onClose }: LeadModalProps) {
  const [name, setName] = useState('');
  const [orgOrType, setOrgOrType] = useState(mode === 'custom' ? defaultReportType : '');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const titles = {
    demo: 'درخواست دسترسی به دموی تعاملی مدیریار',
    consult: 'درخواست جلسه مشاوره اختصاصی',
    custom: 'درخواست گزارش اختصاصی',
  };

  const descriptions = {
    demo: 'برای تست آنلاین سامانه با داده‌های نمونه ۲۳۲ پرسنل و دریافت لینک محیط دمو، مشخصات خود را وارد کنید.',
    consult: 'کارشناسان ما متناسب با ساختار منابع انسانی و فایل‌های فعلی سازمان شما، نحوه استقرار مدیریار را بررسی می‌کنند.',
    custom: 'مشخصات سازمان و نوع گزارش مورد نظر خود را ثبت کنید تا نمونه خروجی اختصاصی بر اساس شاخص‌های شما آماده شود.',
  };

  const placeholders = {
    demo: { name: 'نام و نام خانوادگی', mid: 'نام سازمان و سمت', contact: 'شماره تماس یا ایمیل سازمانی', cta: 'ارسال درخواست دمو' },
    consult: { name: 'نام و نام خانوادگی مدیر', mid: 'تعداد تقریبی پرسنل سازمان', contact: 'شماره تماس مستقیم یا ایمیل', cta: 'ثبت درخواست مشاوره' },
    custom: { name: 'نام و نام خانوادگی مدیر', mid: 'نوع گزارش درخواستی', contact: 'شماره تماس یا ایمیل سازمانی', cta: 'ثبت درخواست گزارش اختصاصی' },
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleanedContact = contact.trim();
    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedContact);
    const isValidPhone = cleanedContact.replace(/[^\d۰-۹]/g, '').length >= 8;

    if (!name.trim() || !orgOrType.trim()) {
      setError('لطفاً تمام فیلدها را تکمیل کنید.');
      return;
    }
    if (!isValidEmail && !isValidPhone) {
      setError('لطفاً یک شماره تماس معتبر یا ایمیل سازمانی وارد کنید.');
      return;
    }

    setError('');
    try {
      const existing = JSON.parse(localStorage.getItem('modiryar_requests') || '[]');
      existing.push({
        mode,
        name: name.trim(),
        orgOrType: orgOrType.trim(),
        contact: cleanedContact,
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem('modiryar_requests', JSON.stringify(existing));
    } catch {
      // Ignore storage errors in private browsing modes
    }
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-dark-background/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={titles[mode]}
    >
      <div
        className="max-w-lg w-full bg-light-surface-container-lowest rounded-2xl p-6 border border-light-outline-variant saas-elevated-shadow flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-lg font-bold text-light-on-surface">{titles[mode]}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-10 h-10 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="text-sm text-light-on-surface-variant leading-relaxed">{descriptions[mode]}</p>

        {submitted ? (
          <div className="rounded-xl bg-light-surface-container-low border border-light-outline-variant p-5 flex flex-col items-center text-center gap-3">
            <CheckCircle2 className="w-10 h-10 text-petrol-blue" />
            <p className="text-sm font-semibold text-light-on-surface">
              {mode === 'demo'
                ? 'درخواست شما ثبت شد؛ لینک محیط دمو به زودی برای شما ارسال می‌شود.'
                : mode === 'consult'
                  ? 'درخواست مشاوره ثبت شد؛ کارشناسان ما در اولین فرصت با شما تماس می‌گیرند.'
                  : 'درخواست گزارش اختصاصی ثبت شد؛ تیم ما برای دریافت ساختار شاخص‌ها با شما تماس می‌گیرد.'}
            </p>
            <button
              type="button"
              onClick={onClose}
              className="mt-1 px-5 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold cursor-pointer"
            >
              بازگشت به صفحه
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col gap-3" noValidate>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder={placeholders[mode].name}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-petrol-blue"
            />
            <input
              type="text"
              value={orgOrType}
              onChange={(e) => setOrgOrType(e.target.value)}
              placeholder={placeholders[mode].mid}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-petrol-blue"
            />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder={placeholders[mode].contact}
              className="w-full rounded-lg border border-light-outline-variant bg-light-surface px-4 py-3 text-sm text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-petrol-blue"
            />
            {error && <p className="text-xs text-light-error font-medium">{error}</p>}
            <button
              type="submit"
              className="w-full py-3 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue text-sm font-semibold transition-colors cursor-pointer"
            >
              {placeholders[mode].cta}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}

export function VideoPreviewModal({ onClose, onOpenDemo }: { onClose: () => void; onOpenDemo: () => void }) {
  return (
    <div
      className="fixed inset-0 z-50 bg-dark-background/80 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="پیش‌نمایش ویدئوی معرفی مدیریار"
    >
      <div
        className="max-w-2xl w-full bg-light-surface-container-lowest rounded-2xl p-6 border border-light-outline-variant saas-elevated-shadow flex flex-col gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-bold text-light-on-surface">ویدئوی معرفی سامانه مدیریار (۲ دقیقه)</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="بستن"
            className="w-10 h-10 rounded-lg bg-light-surface-container-low hover:bg-light-surface-container text-light-on-surface flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="rounded-xl bg-petrol-blue text-dark-on-surface p-10 flex flex-col items-center text-center gap-4">
          <span className="w-16 h-16 rounded-full bg-light-surface-container-lowest/15 flex items-center justify-center">
            <Play className="w-8 h-8" />
          </span>
          <p className="text-sm leading-relaxed max-w-md text-dark-on-surface-variant">
            نسخه نهایی ویدئوی معرفی محصول به‌زودی در این بخش قرار می‌گیرد. هم‌اکنون می‌توانید محیط تعاملی سامانه و نمونه گزارش‌های واقعی را بررسی کنید.
          </p>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenDemo();
            }}
            className="px-5 py-2.5 rounded-lg bg-light-surface-container-lowest text-petrol-blue hover:bg-light-surface text-sm font-semibold cursor-pointer"
          >
            مشاهده دمو و ثبت درخواست
          </button>
        </div>
      </div>
    </div>
  );
}
