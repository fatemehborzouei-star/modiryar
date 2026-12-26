import { useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import {
  LeadModal,
  LightboxModal,
  SampleReportModal,
  VideoPreviewModal,
} from './components/Modals';
import { type PageId, type RouteState, type SampleReport } from './data/content';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import { ArticlesPage } from './pages/ArticlesPage';
import { HomePage } from './pages/HomePage';
import { ProductIntroPage } from './pages/ProductIntroPage';
import { SampleReportsPage } from './pages/SampleReportsPage';

function parseHash(): RouteState {
  const raw = window.location.hash.replace(/^#/, '');
  if (!raw || raw === '/') return { page: 'home' };
  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');
  if (pathPart === 'product') return { page: 'product', section: params.get('section') || undefined };
  if (pathPart === 'reports') return { page: 'reports' };
  if (pathPart === 'articles') return { page: 'articles' };
  if (pathPart === 'article') return { page: 'article-detail', slug: params.get('slug') || undefined };
  return { page: 'home' };
}

function buildHash(route: RouteState): string {
  if (route.page === 'home') return '#/';
  if (route.page === 'product') {
    return route.section ? `#product?section=${encodeURIComponent(route.section)}` : '#product';
  }
  if (route.page === 'reports') return '#reports';
  if (route.page === 'articles') return '#articles';
  if (route.page === 'article-detail') {
    return route.slug ? `#article?slug=${encodeURIComponent(route.slug)}` : '#article';
  }
  return '#/';
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHash());
  const [lightbox, setLightbox] = useState<{ src: string; title: string } | null>(null);
  const [activeReport, setActiveReport] = useState<SampleReport | null>(null);
  const [leadModal, setLeadModal] = useState<{
    mode: 'demo' | 'consult' | 'custom';
    reportType?: string;
  } | null>(null);
  const [videoOpen, setVideoOpen] = useState(false);

  useEffect(() => {
    const onHashChange = () => setRoute(parseHash());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    if (route.section) {
      const timer = window.setTimeout(() => {
        const el = document.getElementById(route.section!);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route]);

  const navigate = (page: PageId, opts?: { section?: string; slug?: string }) => {
    const next: RouteState = { page, section: opts?.section, slug: opts?.slug };
    setRoute(next);
    window.location.hash = buildHash(next);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header
        currentPage={route.page}
        onNavigate={navigate}
        onOpenConsult={() => setLeadModal({ mode: 'consult' })}
        onOpenDemo={() => setLeadModal({ mode: 'demo' })}
      />

      {route.page === 'home' && (
        <HomePage
          onNavigate={navigate}
          onOpenLightbox={(src, title) => setLightbox({ src, title })}
          onOpenSampleReport={(rep) => setActiveReport(rep)}
          onOpenConsult={() => setLeadModal({ mode: 'consult' })}
          onOpenDemo={() => setLeadModal({ mode: 'demo' })}
          onOpenVideo={() => setVideoOpen(true)}
        />
      )}

      {route.page === 'product' && (
        <ProductIntroPage
          onOpenLightbox={(src, title) => setLightbox({ src, title })}
          onOpenDemo={() => setLeadModal({ mode: 'demo' })}
          onOpenConsult={() => setLeadModal({ mode: 'consult' })}
        />
      )}

      {route.page === 'reports' && (
        <SampleReportsPage
          onNavigate={navigate}
          onOpenLightbox={(src, title) => setLightbox({ src, title })}
          onOpenSampleReport={(rep) => setActiveReport(rep)}
          onOpenCustomReport={(reportType) => setLeadModal({ mode: 'custom', reportType })}
        />
      )}

      {route.page === 'articles' && <ArticlesPage onNavigate={navigate} />}

      {route.page === 'article-detail' && (
        <ArticleDetailPage slug={route.slug} onNavigate={navigate} />
      )}

      <Footer
        onNavigate={navigate}
        onOpenConsult={() => setLeadModal({ mode: 'consult' })}
      />

      {lightbox && (
        <LightboxModal
          src={lightbox.src}
          title={lightbox.title}
          onClose={() => setLightbox(null)}
        />
      )}

      {activeReport && (
        <SampleReportModal
          report={activeReport}
          onClose={() => setActiveReport(null)}
          onRequestCustom={(title) => setLeadModal({ mode: 'custom', reportType: title })}
        />
      )}

      {leadModal && (
        <LeadModal
          mode={leadModal.mode}
          defaultReportType={leadModal.reportType}
          onClose={() => setLeadModal(null)}
        />
      )}

      {videoOpen && (
        <VideoPreviewModal
          onClose={() => setVideoOpen(false)}
          onOpenDemo={() => setLeadModal({ mode: 'demo' })}
        />
      )}
    </div>
  );
}
