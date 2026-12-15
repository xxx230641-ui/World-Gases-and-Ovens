import { Suspense, lazy, useEffect, useRef } from 'react';
import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigationType,
} from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { LanguageProvider } from './context/LanguageContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { HomePage } from './pages/HomePage';

const CategoryPage = lazy(() =>
  import('./pages/CategoryPage').then((m) => ({ default: m.CategoryPage }))
);
const ProductsPage = lazy(() =>
  import('./pages/ProductsPage').then((m) => ({ default: m.ProductsPage }))
);
const ProductDetailPage = lazy(() =>
  import('./pages/ProductDetailPage').then((m) => ({ default: m.ProductDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage').then((m) => ({ default: m.AboutPage }))
);
const BrandsPage = lazy(() =>
  import('./pages/BrandsPage').then((m) => ({ default: m.BrandsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage').then((m) => ({ default: m.ContactPage }))
);
const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((m) => ({ default: m.NotFoundPage }))
);

function RouteFallback() {
  return <div className="min-h-[70vh] bg-[#F7F5F0]" aria-hidden="true" />;
}

const SCROLL_STORAGE_KEY = 'wg_scroll_positions_v1';
const memoryScrollMap = new Map<string, number>();

function hydrateScrollMap() {
  if (memoryScrollMap.size > 0) return;
  try {
    const raw = sessionStorage.getItem(SCROLL_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Record<string, number>;
      for (const [k, v] of Object.entries(parsed)) {
        if (typeof v === 'number') memoryScrollMap.set(k, v);
      }
    }
  } catch {
    // Ignore storage errors
  }
}

function flushScrollMap() {
  try {
    const entries = Array.from(memoryScrollMap.entries()).slice(-60);
    sessionStorage.setItem(SCROLL_STORAGE_KEY, JSON.stringify(Object.fromEntries(entries)));
  } catch {
    // Ignore storage quota errors
  }
}

function ScrollManager() {
  const { key, pathname, hash } = useLocation();
  const navigationType = useNavigationType();
  const activeKeyRef = useRef(key || 'default');
  const prevPathnameRef = useRef(pathname);
  const restoringRef = useRef(false);

  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
  }, []);

  useEffect(() => {
    hydrateScrollMap();
    activeKeyRef.current = key || 'default';

    const onScroll = () => {
      if (restoringRef.current) return;
      memoryScrollMap.set(activeKeyRef.current, window.scrollY);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('pagehide', flushScrollMap);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('pagehide', flushScrollMap);
      flushScrollMap();
    };
  }, [key]);

  useEffect(() => {
    hydrateScrollMap();
    const pathnameChanged = prevPathnameRef.current !== pathname;
    prevPathnameRef.current = pathname;

    if (navigationType === 'POP') {
      const savedY = memoryScrollMap.get(key || 'default');
      if (typeof savedY === 'number' && savedY > 0) {
        restoringRef.current = true;
        let attempts = 0;
        const timers: number[] = [];

        const tryRestore = () => {
          attempts += 1;
          window.scrollTo({ top: savedY, behavior: 'instant' as ScrollBehavior });
          const maxScroll = Math.max(
            0,
            document.documentElement.scrollHeight - window.innerHeight
          );
          const reachedTarget =
            Math.abs(window.scrollY - savedY) <= 4 || maxScroll < savedY - 24;
          if ((reachedTarget && attempts >= 2) || attempts >= 8) {
            timers.push(
              window.setTimeout(() => {
                restoringRef.current = false;
              }, 80)
            );
            return;
          }
          timers.push(window.setTimeout(tryRestore, 50));
        };

        const rafId = window.requestAnimationFrame(tryRestore);
        return () => {
          window.cancelAnimationFrame(rafId);
          timers.forEach((id) => window.clearTimeout(id));
          restoringRef.current = false;
        };
      }
      return;
    }

    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }

    if (pathnameChanged) {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, [key, pathname, hash, navigationType]);

  return null;
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#141414]">
      <ScrollManager />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Suspense fallback={<RouteFallback />}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/ar" element={<HomePage />} />
            <Route path="/en" element={<HomePage />} />

            <Route path="/ar/categories" element={<Navigate to="/ar/categories/ovens" replace />} />
            <Route path="/en/categories" element={<Navigate to="/en/categories/ovens" replace />} />
            <Route path="/ar/categories/:slug" element={<CategoryPage />} />
            <Route path="/en/categories/:slug" element={<CategoryPage />} />

            <Route path="/ar/products" element={<ProductsPage />} />
            <Route path="/en/products" element={<ProductsPage />} />
            <Route path="/ar/products/:id" element={<ProductDetailPage />} />
            <Route path="/en/products/:id" element={<ProductDetailPage />} />

            <Route path="/ar/about" element={<AboutPage />} />
            <Route path="/en/about" element={<AboutPage />} />
            <Route path="/ar/brands" element={<BrandsPage />} />
            <Route path="/en/brands" element={<BrandsPage />} />
            <Route path="/ar/contact" element={<ContactPage />} />
            <Route path="/en/contact" element={<ContactPage />} />

            {/* Clean redirects for unprefixed paths */}
            <Route path="/products" element={<Navigate to="/ar/products" replace />} />
            <Route path="/about" element={<Navigate to="/ar/about" replace />} />
            <Route path="/brands" element={<Navigate to="/ar/brands" replace />} />
            <Route path="/contact" element={<Navigate to="/ar/contact" replace />} />

            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <LanguageProvider>
          <AppShell />
        </LanguageProvider>
      </BrowserRouter>
    </MotionConfig>
  );
}
