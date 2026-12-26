import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Footer } from './components/Footer';
import { Navbar } from './components/Navbar';
import { I18nProvider } from './i18n';
import { DownloadPage } from './pages/DownloadPage';
import { HomePage } from './pages/HomePage';

const FeaturesPage = lazy(() =>
  import('./pages/FeaturesPage').then((mod) => ({ default: mod.FeaturesPage }))
);

function AnimatedRoutes() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <div
      key={pathname}
      className={pathname === '/fitur' ? 'page-transition page-transition--fade' : 'page-transition'}
    >
      <Suspense fallback={null}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/fitur" element={<FeaturesPage />} />
          <Route path="/download" element={<DownloadPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
    </div>
  );
}

export function App() {
  return (
    <I18nProvider>
      <BrowserRouter>
        <div className="site-shell">
          <Navbar />
          <main className="site-main">
            <AnimatedRoutes />
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </I18nProvider>
  );
}
