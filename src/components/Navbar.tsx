import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, ImageIcon, Menu, Search, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { CATEGORIES } from '../data/categories';
import { BUSINESS } from '../data/business';
import { PRODUCTS } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';
import { SearchOverlay } from './SearchOverlay';

export function Navbar() {
  const { lang, t, toggleLanguage, pathFor } = useLanguage();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isHome = location.pathname === '/' || location.pathname === '/ar' || location.pathname === '/en';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMegaOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = !isHome || scrolled || megaOpen || mobileOpen;

  return (
    <>
      <header
        onMouseLeave={() => setMegaOpen(false)}
        className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
          solidHeader
            ? 'bg-[#111111]/95 text-[#F7F5F0] border-b border-white/10 backdrop-blur-md'
            : 'bg-gradient-to-b from-black/75 to-transparent text-[#F7F5F0]'
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-18 max-w-7xl items-center justify-between gap-2 sm:gap-6 px-3 sm:px-8">
          {/* Zone 1: Single-line verified brand lockup */}
          <Link
            to={pathFor('')}
            className="flex items-center gap-2 sm:gap-3 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#BFA882]"
          >
            <img
              src={BUSINESS.logos.mark}
              alt={lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
              className="h-8 w-8 sm:h-9 sm:w-9 rounded-full object-cover bg-white p-0.5 shrink-0"
            />
            <span className="font-display text-sm sm:text-lg font-semibold tracking-tight truncate">
              {lang === 'ar' ? BUSINESS.shortNameAr : BUSINESS.shortNameEn}
            </span>
          </Link>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label={t.footer.navTitle}
            className="hidden lg:flex items-center gap-7 text-sm font-medium shrink-0"
          >
            <Link
              to={pathFor('')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#BFA882] transition-colors"
            >
              {t.nav.home}
            </Link>
            <div className="relative">
              <button
                type="button"
                aria-expanded={megaOpen}
                onClick={() => setMegaOpen((v) => !v)}
                onMouseEnter={() => setMegaOpen(true)}
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 hover:text-[#BFA882] transition-colors"
              >
                <span>{t.nav.categories}</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
            <Link
              to={pathFor('brands')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#BFA882] transition-colors"
            >
              {t.nav.brands}
            </Link>
            <Link
              to={pathFor('about')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#BFA882] transition-colors"
            >
              {t.nav.about}
            </Link>
            <Link
              to={pathFor('contact')}
              className="whitespace-nowrap shrink-0 py-2 hover:text-[#BFA882] transition-colors"
            >
              {t.nav.contact}
            </Link>
          </nav>

          {/* Zone 3: Search + Language Switcher / Mobile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label={t.nav.search}
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-lg border border-white/20 text-[#F7F5F0] hover:border-[#BFA882] hover:text-[#BFA882] transition-colors shrink-0"
            >
              <Search className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={toggleLanguage}
              className="inline-flex h-9 sm:h-10 items-center justify-center rounded-lg border border-white/20 px-2.5 sm:px-4 text-xs font-semibold tracking-wide text-[#F7F5F0] hover:border-[#BFA882] hover:bg-[#BFA882] hover:text-[#111111] transition-colors whitespace-nowrap shrink-0"
            >
              {t.nav.switchLang}
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label={mobileOpen ? t.nav.menuClose : t.nav.menuOpen}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-9 w-9 items-center justify-center rounded-lg border border-white/20 text-[#F7F5F0] shrink-0"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Desktop Mega Menu — All 9 Categories */}
        <AnimatePresence>
          {megaOpen && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="hidden lg:block border-t border-white/10 bg-[#111111] text-[#F7F5F0] shadow-2xl"
            >
              <div className="mx-auto grid max-w-7xl grid-cols-3 gap-3.5 px-8 py-6">
                {CATEGORIES.map((cat) => {
                  const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                  return (
                    <Link
                      key={cat.id}
                      to={pathFor(`categories/${cat.slug}`)}
                      onClick={() => setMegaOpen(false)}
                      className="group flex gap-3.5 rounded-xl border border-white/10 bg-[#181818] p-3.5 transition-colors hover:border-[#BFA882]"
                    >
                      <div className="h-18 w-20 overflow-hidden rounded-lg bg-[#121212] shrink-0 flex items-center justify-center border border-white/5">
                        {cat.heroImage ? (
                          <img
                            src={cat.heroImage}
                            alt={lang === 'ar' ? cat.nameAr : cat.nameEn}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex flex-col items-center justify-center text-[#BFA882]/75">
                            <ImageIcon className="h-4 w-4" />
                            <span className="mt-1 text-[10px] tabular-nums">{cat.code}</span>
                          </div>
                        )}
                      </div>
                      <div className="flex flex-col justify-center min-w-0">
                        <span className="text-[11px] text-[#BFA882] tabular-nums">
                          {count > 0 ? `${count} ${t.collections.productsCount}` : cat.code}
                        </span>
                        <h3 className="mt-0.5 text-sm font-semibold text-[#F7F5F0] group-hover:text-[#BFA882] transition-colors truncate">
                          {lang === 'ar' ? cat.shortNameAr : cat.shortNameEn}
                        </h3>
                        <p className="mt-0.5 text-[11px] text-[#A8A9AD] line-clamp-1">
                          {lang === 'ar' ? cat.taglineAr : cat.taglineEn}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22 }}
              className="lg:hidden border-t border-white/10 bg-[#111111] text-[#F7F5F0] px-6 py-6 max-h-[82vh] overflow-y-auto"
            >
              <nav className="flex flex-col gap-1 text-base font-medium">
                <Link
                  to={pathFor('')}
                  className="py-3 border-b border-white/10 hover:text-[#BFA882]"
                >
                  {t.nav.home}
                </Link>
                <div className="py-3 border-b border-white/10">
                  <p className="text-xs text-[#BFA882] mb-2">{t.nav.categories}</p>
                  <div className="grid grid-cols-1 gap-1.5 ps-3">
                    {CATEGORIES.map((cat) => {
                      const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                      return (
                        <Link
                          key={cat.id}
                          to={pathFor(`categories/${cat.slug}`)}
                          className="flex items-center justify-between py-1.5 text-sm text-[#E6E2DA] hover:text-[#BFA882]"
                        >
                          <span>{lang === 'ar' ? cat.nameAr : cat.nameEn}</span>
                          <span className="text-xs text-[#A8A9AD] tabular-nums">
                            {count > 0 ? count : cat.code}
                          </span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
                <Link
                  to={pathFor('brands')}
                  className="py-3 border-b border-white/10 hover:text-[#BFA882]"
                >
                  {t.nav.brands}
                </Link>
                <Link
                  to={pathFor('about')}
                  className="py-3 border-b border-white/10 hover:text-[#BFA882]"
                >
                  {t.nav.about}
                </Link>
                <Link
                  to={pathFor('contact')}
                  className="py-3 hover:text-[#BFA882]"
                >
                  {t.nav.contact}
                </Link>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
