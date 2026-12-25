import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';
import { PRODUCTS } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';
import { filterProducts, formatPrice } from '../utils/catalogLogic';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const { lang, t, pathFor } = useLanguage();
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 60);
    } else {
      setQuery('');
    }
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const results = useMemo(() => {
    if (!query.trim()) {
      return PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);
    }
    return filterProducts(PRODUCTS, { query }).slice(0, 8);
  }, [query]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 bg-[#111111]/85 backdrop-blur-md px-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.nav.search}
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="mx-auto mt-14 max-w-4xl rounded-2xl bg-[#F7F5F0] p-6 sm:p-8 shadow-2xl border border-[#E6E2DA]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 border-b border-[#141414]/20 pb-4">
              <Search className="h-5 w-5 text-[#6B6760] shrink-0" />
              <label htmlFor="showroom-quick-search" className="sr-only">
                {t.catalog.searchPlaceholder}
              </label>
              <input
                id="showroom-quick-search"
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t.catalog.searchPlaceholder}
                className="w-full bg-transparent text-base sm:text-lg text-[#141414] placeholder:text-[#7D786F] focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label={t.nav.menuClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#141414] hover:bg-[#E6E2DA] transition-colors shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Quick category links */}
            <div className="mt-4 flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.id}
                  to={pathFor(`categories/${cat.slug}`)}
                  onClick={onClose}
                  className="rounded-lg border border-[#D4CEC3] bg-white px-3 py-1.5 text-xs font-medium text-[#141414] hover:border-[#141414] transition-colors"
                >
                  {lang === 'ar' ? cat.shortNameAr : cat.shortNameEn}
                </Link>
              ))}
            </div>

            <div className="mt-6">
              <div className="mb-3 flex items-center justify-between text-xs text-[#6B6760]">
                <span>
                  {query.trim()
                    ? `${t.catalog.resultsLabel}: ${results.length}`
                    : t.selectedProducts.kicker}
                </span>
                {query.trim() && (
                  <Link
                    to={pathFor(`products?q=${encodeURIComponent(query.trim())}`)}
                    onClick={onClose}
                    className="font-medium text-[#141414] underline underline-offset-4 hover:text-[#8C734B]"
                  >
                    {lang === 'ar' ? 'عرض جميع النتائج حسب القسم' : 'View grouped search results'}
                  </Link>
                )}
              </div>

              {results.length === 0 ? (
                <div className="py-12 text-center">
                  <p className="text-sm font-medium text-[#141414]">{t.catalog.noResultsTitle}</p>
                  <p className="mt-1 text-xs text-[#6B6760]">{t.catalog.noResultsBody}</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[55vh] overflow-y-auto">
                  {results.map((item) => {
                    const cat = CATEGORY_MAP[item.categoryId];
                    return (
                      <Link
                        key={item.id}
                        to={pathFor(`products/${item.id}`)}
                        onClick={onClose}
                        className="flex items-center gap-4 rounded-xl bg-white p-3 border border-[#E6E2DA] hover:border-[#141414] transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={lang === 'ar' ? item.nameAr : item.nameEn}
                          className="h-16 w-16 rounded-lg object-contain bg-white shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] text-[#6B6760] truncate">
                            {item.brand} · <span className="tabular-nums">{item.model}</span> ·{' '}
                            {lang === 'ar' ? cat.shortNameAr : cat.shortNameEn}
                          </p>
                          <p className="truncate text-sm font-semibold text-[#141414]">
                            {lang === 'ar' ? item.nameAr : item.nameEn}
                          </p>
                          <p className="mt-0.5 text-xs font-medium text-[#8C734B] tabular-nums">
                            {formatPrice(item.priceJod, lang)}
                          </p>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
