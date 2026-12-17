import { useLayoutEffect, useMemo, useRef, type MouseEvent } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Plus, RotateCcw, Search } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/catalog';
import { getBrandLogo } from '../data/brands';
import { useLanguage } from '../context/LanguageContext';
import {
  CATEGORY_PAGE_SIZE,
  filterProducts,
  paginateProducts,
  type SortOrder,
} from '../utils/catalogLogic';
import { ProductCard } from '../components/ProductCard';
import { CategoryVisualPlaceholder } from '../components/CategoryVisualPlaceholder';
import { SectionBackground } from '../components/SectionBackground';
import { PageHead } from '../components/PageHead';

export function ProductsPage() {
  const { lang, t, pathFor } = useLanguage();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const ArrowDir = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;

  const query = searchParams.get('q') || '';
  const brand = searchParams.get('brand') || 'all';
  const rawSort = searchParams.get('sort');
  const sortBy: SortOrder =
    rawSort === 'price-asc' || rawSort === 'price-desc' ? rawSort : 'featured';
  const rawMore = Number(searchParams.get('more') || '0');
  const more = Number.isFinite(rawMore) && rawMore >= 0 ? Math.floor(rawMore) : 0;
  const pendingLoadMoreScrollYRef = useRef<number | null>(null);

  const hasActiveFilter = Boolean(query.trim()) || brand !== 'all';
  const brandLogo = brand !== 'all' ? getBrandLogo(brand) : null;

  const groupedByCategory = useMemo(() => {
    if (!hasActiveFilter) return [];
    const matching = filterProducts(PRODUCTS, {
      categoryId: 'all',
      brand,
      query,
      sortBy,
    });
    return CATEGORIES.map((category) => ({
      category,
      items: matching.filter((item) => item.categoryId === category.id),
    })).filter((group) => group.items.length > 0);
  }, [hasActiveFilter, brand, query, sortBy]);

  const totalMatches = groupedByCategory.reduce((sum, g) => sum + g.items.length, 0);

  useLayoutEffect(() => {
    if (pendingLoadMoreScrollYRef.current === null) return;
    const lockedY = pendingLoadMoreScrollYRef.current;
    pendingLoadMoreScrollYRef.current = null;
    window.scrollTo({ top: lockedY, behavior: 'instant' as ScrollBehavior });
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: lockedY, behavior: 'instant' as ScrollBehavior });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [more]);

  const updateParams = (patch: { q?: string; brand?: string; sort?: SortOrder; more?: number }) => {
    const next = new URLSearchParams();
    const nextQ = patch.q !== undefined ? patch.q : query;
    const nextBrand = patch.brand !== undefined ? patch.brand : brand;
    const nextSort = patch.sort !== undefined ? patch.sort : sortBy;
    const nextMore = patch.more !== undefined ? patch.more : more;

    if (nextQ.trim()) next.set('q', nextQ);
    if (nextBrand && nextBrand !== 'all') next.set('brand', nextBrand);
    if (nextSort !== 'featured') next.set('sort', nextSort);
    if (nextMore > 0) next.set('more', String(nextMore));
    setSearchParams(next, { replace: true });
  };

  const resetAll = () => {
    setSearchParams({}, { replace: true });
  };

  const handleBack = () => {
    if (typeof window !== 'undefined' && (window.history.state?.idx ?? 0) > 0) {
      navigate(-1);
    } else {
      navigate(pathFor(''));
    }
  };

  return (
    <>
      <PageHead
        titleAr={
          brand !== 'all'
            ? `${brand} | عالم الغازات والأفران بلت إن`
            : 'أقسام الكتالوج والبحث | عالم الغازات والأفران بلت إن'
        }
        titleEn={
          brand !== 'all'
            ? `${brand} | World Gases & Ovens Built-in`
            : 'Collections & Search | World Gases & Ovens Built-in'
        }
        descriptionAr="استكشف أقسام أجهزة المطبخ المدمجة حسب القسم أو العلامة التجارية في صالة عرض عالم الغازات والأفران بلت إن."
        descriptionEn="Browse built-in appliance collections separated by dedicated category or search by verified brand and model."
      />

      <section className="relative overflow-hidden bg-[#111111] text-[#F7F5F0] pt-16 sm:pt-18 pb-14">
        <SectionBackground variant="header-mesh" interactive />
        <div className="relative z-10 w-full border-b border-white/10 bg-[#111111]/70 backdrop-blur-md mb-10">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 py-3">
            <button
              type="button"
              onClick={handleBack}
              className="group inline-flex items-center gap-2.5 border border-[#BFA882]/45 bg-[#181818]/90 ps-1.5 pe-4 py-1.5 text-xs font-semibold text-[#F7F5F0] transition-all duration-200 hover:border-[#BFA882] hover:bg-[#BFA882] hover:text-[#111111]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center bg-[#BFA882]/15 text-[#BFA882] transition-colors group-hover:bg-[#111111]/15 group-hover:text-[#111111]">
                <BackIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
              </span>
              <span>{t.catalog.back}</span>
            </button>
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
                {hasActiveFilter ? t.brands.kicker : t.collections.kicker}
              </p>
              <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0]">
                {brand !== 'all'
                  ? brand
                  : query.trim()
                    ? `${t.nav.search}: ${query.trim()}`
                    : t.collections.title}
              </h1>
              <p className="mt-4 max-w-2xl text-base text-[#E6E2DA]/85">
                {hasActiveFilter ? t.selectedProducts.subtitle : t.collections.subtitle}
              </p>
            </div>
            {brandLogo && (
              <div className="bg-white border border-white/20 p-4 h-20 w-44 flex items-center justify-center shrink-0">
                <img src={brandLogo} alt={`${brand} logo`} className="max-h-14 w-auto object-contain" />
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F7F5F0] py-12 sm:py-16">
        <SectionBackground variant="catalog-blueprint" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          {/* Search Bar */}
          <div className="bg-white border border-[#E6E2DA] p-4 sm:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
              <div className="md:col-span-7 relative">
                <label htmlFor="directory-search" className="sr-only">
                  {t.catalog.searchPlaceholder}
                </label>
                <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[#6B6760]" />
                <input
                  id="directory-search"
                  type="search"
                  value={query}
                  onChange={(e) => updateParams({ q: e.target.value, more: 0 })}
                  placeholder={t.catalog.searchPlaceholder}
                  className="w-full border border-[#D4CEC3] bg-[#F7F5F0] py-2.5 ps-10 pe-3 text-sm text-[#141414] placeholder:text-[#7D786F] focus:border-[#141414] focus:outline-none"
                />
              </div>

              <div className="md:col-span-5 flex flex-wrap items-center justify-between gap-3">
                <label htmlFor="directory-sort" className="sr-only">
                  Sort
                </label>
                <select
                  id="directory-sort"
                  value={sortBy}
                  onChange={(e) => updateParams({ sort: e.target.value as SortOrder, more: 0 })}
                  className="flex-1 min-w-[160px] border border-[#D4CEC3] bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                >
                  <option value="featured">{t.catalog.sortFeatured}</option>
                  <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                  <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                </select>

                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetAll}
                    className="inline-flex items-center gap-1.5 border border-[#D4CEC3] bg-[#F7F5F0] px-4 py-2.5 text-xs font-medium text-[#141414] hover:border-[#141414]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    <span>{t.catalog.resetFilters}</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {!hasActiveFilter ? (
            /* Separate Dedicated Category Pages Directory */
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORIES.map((category) => {
                const count = PRODUCTS.filter((p) => p.categoryId === category.id).length;
                return (
                  <Link
                    key={category.id}
                    to={pathFor(`categories/${category.slug}`)}
                    className="group flex flex-col bg-white border border-[#E6E2DA] overflow-hidden hover:border-[#141414] transition-colors"
                  >
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#141414]">
                      {category.heroImage ? (
                        <img
                          src={category.heroImage}
                          alt={lang === 'ar' ? category.nameAr : category.nameEn}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <CategoryVisualPlaceholder category={category} variant="card" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-between p-5">
                      <div>
                        <p className="text-xs text-[#8C734B] tabular-nums">
                          {category.code} ·{' '}
                          {count > 0
                            ? `${count} ${t.collections.productsCount}`
                            : t.collections.upcomingLabel}
                        </p>
                        <h2 className="mt-2 font-display text-lg font-semibold text-[#141414] group-hover:text-[#8C734B] transition-colors">
                          {lang === 'ar' ? category.nameAr : category.nameEn}
                        </h2>
                      </div>
                      <div className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414]">
                        <span>{t.collections.exploreCta}</span>
                        <ArrowDir className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          ) : totalMatches === 0 ? (
            <div className="mt-12 border border-[#E6E2DA] bg-white p-12 text-center">
              <h2 className="text-lg font-semibold text-[#141414]">{t.catalog.noResultsTitle}</h2>
              <p className="mt-2 text-sm text-[#6B6760]">{t.catalog.noResultsBody}</p>
              <button
                type="button"
                onClick={resetAll}
                className="mt-6 inline-flex items-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold text-[#F7F5F0] hover:bg-[#8C734B]"
              >
                <span>{t.catalog.resetFilters}</span>
              </button>
            </div>
          ) : (
            /* Search/Brand Results Strictly Grouped Under Dedicated Category Headers */
            <div className="mt-10 space-y-14 [overflow-anchor:none]">
              {groupedByCategory.map(({ category, items }) => {
                const groupSlice = paginateProducts(items, 1, more, CATEGORY_PAGE_SIZE);
                return (
                  <div key={category.id}>
                    <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#D4CEC3] pb-4">
                      <div>
                        <p className="text-xs font-semibold text-[#8C734B] tabular-nums">
                          {category.code} · {items.length} {t.collections.productsCount}
                        </p>
                        <h2 className="mt-1 font-display text-2xl font-semibold text-[#141414]">
                          {lang === 'ar' ? category.nameAr : category.nameEn}
                        </h2>
                      </div>
                      <Link
                        to={pathFor(`categories/${category.slug}`)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414] underline underline-offset-4 hover:text-[#8C734B]"
                      >
                        <span>{t.collections.exploreCta}</span>
                        <ArrowDir className="h-3.5 w-3.5" />
                      </Link>
                    </div>

                    <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [overflow-anchor:none]">
                      {groupSlice.items.map((product, idx) => (
                        <ProductCard key={product.id} product={product} index={idx} />
                      ))}
                    </div>

                    {groupSlice.hasMore && (
                      <div className="mt-6 flex items-center justify-center [overflow-anchor:none]">
                        <button
                          type="button"
                          onClick={(e: MouseEvent<HTMLButtonElement>) => {
                            e.currentTarget.blur();
                            pendingLoadMoreScrollYRef.current = window.scrollY;
                            updateParams({ more: more + 1 });
                          }}
                          className="inline-flex items-center gap-2 border border-[#141414] bg-white px-6 py-2.5 text-xs font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
                        >
                          <Plus className="h-3.5 w-3.5" />
                          <span>{t.catalog.loadMore}</span>
                          <span className="text-[#8C734B] tabular-nums">
                            (+{groupSlice.nextBatchCount})
                          </span>
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
