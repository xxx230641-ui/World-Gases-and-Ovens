import { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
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

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

function AppShell() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#141414]">
      <ScrollToTop />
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
