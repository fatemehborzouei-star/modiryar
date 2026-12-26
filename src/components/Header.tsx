import { useState } from 'react';
import { BarChart3, Menu, X } from 'lucide-react';
import type { PageId } from '../data/content';

interface HeaderProps {
  currentPage: PageId;
  onNavigate: (page: PageId, opts?: { section?: string; slug?: string }) => void;
  onOpenConsult: () => void;
  onOpenDemo: () => void;
}

export function Header({ currentPage, onNavigate, onOpenConsult, onOpenDemo }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems: { label: string; page: PageId; section?: string; active: boolean }[] = [
    { label: 'صفحه اصلی', page: 'home', active: currentPage === 'home' },
    { label: 'معرفی سامانه', page: 'product', active: currentPage === 'product' },
    { label: 'نمونه گزارش‌ها', page: 'reports', active: currentPage === 'reports' },
    { label: 'مقالات', page: 'articles', active: currentPage === 'articles' || currentPage === 'article-detail' },
    { label: 'دستیار هوشمند', page: 'product', section: 'ai-assistant', active: false },
  ];

  const handleNav = (page: PageId, section?: string) => {
    setMenuOpen(false);
    onNavigate(page, section ? { section } : undefined);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/90 backdrop-blur-md border-b border-light-outline-variant/80 saas-soft-shadow">
      <div className="max-w-7xl mx-auto px-4 lg:px-6 h-20 flex items-center justify-between gap-6">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={() => handleNav('home')}
          className="flex items-center gap-2.5 shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-petrol-blue rounded-md"
        >
          <span className="w-10 h-10 rounded-lg bg-blue-gray-primary text-light-on-primary flex items-center justify-center shrink-0">
            <BarChart3 className="w-5 h-5" aria-hidden="true" />
          </span>
          <span className="text-lg font-bold text-light-on-surface whitespace-nowrap shrink-0">
            مدیریار
          </span>
        </button>

        {/* Zone 2: Clean single-line navigation links */}
        <nav aria-label="ناوبری اصلی" className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => handleNav(item.page, item.section)}
              className={`px-3 py-2 text-sm font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-petrol-blue ${
                item.active
                  ? 'text-petrol-blue bg-light-surface-container-low font-semibold'
                  : 'text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container-low/60'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-petrol-blue"
          >
            درخواست مشاوره
          </button>
          <button
            type="button"
            onClick={onOpenDemo}
            className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg bg-blue-gray-primary text-light-on-primary hover:bg-petrol-blue transition-colors text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-petrol-blue"
          >
            مشاهده دمو
          </button>
          <button
            type="button"
            aria-label={menuOpen ? 'بستن منو' : 'باز کردن منو'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="lg:hidden bg-light-surface-container-lowest border-t border-light-outline-variant px-4 py-4">
          <nav aria-label="منوی موبایل" className="grid grid-cols-2 gap-2">
            {navItems.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => handleNav(item.page, item.section)}
                className={`px-3 py-2.5 text-right rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                  item.active
                    ? 'bg-light-surface-container-low text-petrol-blue font-semibold'
                    : 'text-light-on-surface-variant hover:bg-light-surface-container-low'
                }`}
              >
                {item.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenConsult();
              }}
              className="sm:hidden px-3 py-2.5 text-right rounded-lg text-sm font-medium text-petrol-blue border border-light-outline-variant cursor-pointer"
            >
              درخواست مشاوره
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
