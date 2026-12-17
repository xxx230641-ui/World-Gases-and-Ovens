import { useLayoutEffect, useMemo, useRef, type MouseEvent } from 'react';
import { Link, Navigate, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Phone,
  Plus,
  RotateCcw,
  Search,
} from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, CATEGORY_MAP, isCategorySlug } from '../data/categories';
import { PRODUCTS } from '../data/catalog';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import {
  buildCategorySearchParams,
  buildCategoryWhatsAppUrl,
  CATEGORY_PAGE_SIZE,
  filterProducts,
  getPaginationTokens,
  getUniqueBrands,
  paginateProducts,
  parseCategoryQueryState,
  type CategoryQueryState,
  type SortOrder,
} from '../utils/catalogLogic';
import { ProductCard } from '../components/ProductCard';
import { CategoryVisualPlaceholder } from '../components/CategoryVisualPlaceholder';
import { SectionBackground } from '../components/SectionBackground';
import { WhatsAppIcon } from '../components/SocialIcons';
import { PageHead } from '../components/PageHead';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { lang, t, pathFor } = useLanguage();
  const catalogTopRef = useRef<HTMLDivElement>(null);
  const pendingLoadMoreScrollYRef = useRef<number | null>(null);

  const validSlug = isCategorySlug(slug);
  const safeSlug = validSlug ? slug : 'ovens';

  const urlState = useMemo(() => parseCategoryQueryState(searchParams), [searchParams]);

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((p) => p.categoryId === safeSlug),
    [safeSlug]
  );
  const brands = useMemo(() => getUniqueBrands(PRODUCTS, safeSlug), [safeSlug]);
  const hasOffersInCategory = useMemo(
    () => categoryProducts.some((p) => p.isSpecialOffer),
    [categoryProducts]
  );

  const filtered = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        categoryId: safeSlug,
        brand: urlState.brand,
        query: urlState.query,
        onlySpecialOffers: urlState.onlyOffers,
        sortBy: urlState.sortBy,
      }),
    [safeSlug, urlState.brand, urlState.query, urlState.onlyOffers, urlState.sortBy]
  );

  const pagination = useMemo(
    () => paginateProducts(filtered, urlState.page, urlState.more, CATEGORY_PAGE_SIZE),
    [filtered, urlState.page, urlState.more]
  );

  const paginationTokens = useMemo(
    () => getPaginationTokens(pagination.totalPages, pagination.loadedUntilPage),
    [pagination.totalPages, pagination.loadedUntilPage]
  );

  useLayoutEffect(() => {
    if (pendingLoadMoreScrollYRef.current === null) return;
    const lockedY = pendingLoadMoreScrollYRef.current;
    pendingLoadMoreScrollYRef.current = null;
    window.scrollTo({ top: lockedY, behavior: 'instant' as ScrollBehavior });
    const rafId = window.requestAnimationFrame(() => {
      window.scrollTo({ top: lockedY, behavior: 'instant' as ScrollBehavior });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [pagination.items.length, urlState.more]);

  if (!validSlug) {
    return <Navigate to={pathFor('categories/ovens')} replace />;
  }

  const category = CATEGORY_MAP[safeSlug];
  const categoryName = lang === 'ar' ? category.nameAr : category.nameEn;
  const otherCategories = CATEGORIES.filter((c) => c.id !== safeSlug);
  const ArrowDir = lang === 'ar' ? ArrowLeft : ArrowRight;
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const PrevPageIcon = lang === 'ar' ? ChevronRight : ChevronLeft;
  const NextPageIcon = lang === 'ar' ? ChevronLeft : ChevronRight;
  const categoryWhatsappUrl = buildCategoryWhatsAppUrl(categoryName, lang);

  const updateUrlState = (
    patch: Partial<CategoryQueryState>,
    options: { replace?: boolean; scrollToGrid?: boolean } = {}
  ) => {
    const nextState: CategoryQueryState = {
      ...urlState,
      ...patch,
    };
    setSearchParams(buildCategorySearchParams(nextState), {
      replace: options.replace ?? false,
    });
    if (options.scrollToGrid) {
      window.requestAnimationFrame(() => {
        catalogTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    }
  };

  const handleLoadMore = (e: MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.blur();
    pendingLoadMoreScrollYRef.current = window.scrollY;
    updateUrlState({ more: urlState.more + 1 }, { replace: true });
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

  const hasActiveFilters = Boolean(
    urlState.query.trim() ||
      urlState.brand !== 'all' ||
      urlState.onlyOffers ||
      urlState.sortBy !== 'featured'
  );

  return (
    <>
      <PageHead
        titleAr={`${category.nameAr} | عالم الغازات والأفران بلت إن`}
        titleEn={`${category.nameEn} | World Gases & Ovens Built-in`}
        descriptionAr={category.descriptionAr}
        descriptionEn={category.descriptionEn}
      />

      {/* Category Hero with Top Sub-Navigation Bar */}
      <section className="relative min-h-[54vh] w-full overflow-hidden bg-[#111111] text-[#F7F5F0] flex flex-col justify-between pt-16 sm:pt-18">
        <motion.div
          key={category.id}
          initial={{ scale: 1.04, opacity: 0.88 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {category.heroImage ? (
            <>
              <img
                src={category.heroImage}
                alt={categoryName}
                className={`h-full w-full object-cover ${category.heroImagePositionClass ?? 'object-center'}`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/72 to-[#111111]/55" />
            </>
          ) : (
            <CategoryVisualPlaceholder category={category} variant="hero" />
          )}
        </motion.div>
        {category.heroImage && <SectionBackground variant="hero-filigree" interactive />}

        {/* Top Architectural Sub-Header: Refined Back Button + Breadcrumb */}
        <div className="relative z-10 w-full border-b border-white/10 bg-[#111111]/70 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 sm:px-8 py-3">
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

            <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#C8C3BA]">
              <Link to={pathFor('')} className="hover:text-[#F7F5F0] transition-colors">
                {t.nav.home}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#BFA882] font-medium">{categoryName}</span>
            </nav>
          </div>
        </div>

        {/* Hero Title & Summary */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pb-12 pt-16 sm:pb-14 sm:pt-20">
          <p className="text-xs font-semibold tracking-wider text-[#BFA882] tabular-nums">
            {category.code} · {lang === 'ar' ? category.taglineAr : category.taglineEn}{' '}
            {categoryProducts.length > 0
              ? `· ${categoryProducts.length} ${t.collections.productsCount}`
              : ''}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0]">
            {categoryName}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#E6E2DA]/90">
            {lang === 'ar' ? category.descriptionAr : category.descriptionEn}
          </p>
        </div>
      </section>

      {/* Unique Editorial Chapter */}
      <section className="relative overflow-hidden bg-[#EAE5DC] text-[#141414] border-b border-[#D4CEC3] py-12">
        <SectionBackground variant="modern-flow" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 gap-6 lg:grid-cols-12 items-center">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-[#141414]">
              {lang === 'ar' ? category.editorialHeadingAr : category.editorialHeadingEn}
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="text-sm sm:text-base leading-relaxed text-[#45413C]">
              {lang === 'ar' ? category.editorialBodyAr : category.editorialBodyEn}
            </p>
          </div>
        </div>
      </section>

      {/* Category Products OR Professional Placeholder */}
      <section className="relative overflow-hidden bg-[#F7F5F0] py-14 sm:py-20 [overflow-anchor:none]">
        <SectionBackground variant="catalog-blueprint" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          {categoryProducts.length === 0 ? (
            <div className="border border-[#E6E2DA] bg-white p-10 sm:p-16 text-center max-w-3xl mx-auto">
              <p className="text-xs font-semibold tracking-wider text-[#8C734B] tabular-nums">
                {category.code} · {categoryName}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-[#141414]">
                {t.catalog.emptyCategoryTitle}
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#524E48]">
                {t.catalog.emptyCategoryBody}
              </p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href={categoryWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 bg-[#141414] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.catalog.emptyCategoryCta}</span>
                </a>
                <a
                  href={BUSINESS.phonePrimaryHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2 border border-[#141414] px-6 py-3.5 text-sm font-semibold text-[#141414] tabular-nums transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BUSINESS.phonePrimary}</span>
                </a>
              </div>
            </div>
          ) : (
            <>
              <div
                ref={catalogTopRef}
                id="category-catalog-start"
                className="scroll-mt-24 bg-white border border-[#E6E2DA] p-4 sm:p-6"
              >
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 relative">
                    <label htmlFor="cat-search" className="sr-only">
                      {t.catalog.searchPlaceholder}
                    </label>
                    <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[#6B6760]" />
                    <input
                      id="cat-search"
                      type="search"
                      value={urlState.query}
                      onChange={(e) =>
                        updateUrlState({ query: e.target.value, page: 1, more: 0 }, { replace: true })
                      }
                      placeholder={t.catalog.searchPlaceholder}
                      className="w-full border border-[#D4CEC3] bg-[#F7F5F0] py-2.5 ps-10 pe-3 text-sm text-[#141414] placeholder:text-[#7D786F] focus:border-[#141414] focus:outline-none"
                    />
                  </div>

                  <div className="md:col-span-3">
                    <label htmlFor="cat-brand" className="sr-only">
                      {t.catalog.brandLabel}
                    </label>
                    <select
                      id="cat-brand"
                      value={urlState.brand}
                      onChange={(e) =>
                        updateUrlState({ brand: e.target.value, page: 1, more: 0 }, { replace: true })
                      }
                      className="w-full border border-[#D4CEC3] bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                    >
                      <option value="all">{t.catalog.allBrands}</option>
                      {brands.map((b) => (
                        <option key={b} value={b}>
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-4 flex flex-wrap items-center justify-between gap-3">
                    <label htmlFor="cat-sort" className="sr-only">
                      Sort
                    </label>
                    <select
                      id="cat-sort"
                      value={urlState.sortBy}
                      onChange={(e) =>
                        updateUrlState(
                          { sortBy: e.target.value as SortOrder, page: 1, more: 0 },
                          { replace: true }
                        )
                      }
                      className="flex-1 min-w-[160px] border border-[#D4CEC3] bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                    >
                      <option value="featured">{t.catalog.sortFeatured}</option>
                      <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                      <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                    </select>

                    {hasOffersInCategory && (
                      <button
                        type="button"
                        onClick={() =>
                          updateUrlState(
                            { onlyOffers: !urlState.onlyOffers, page: 1, more: 0 },
                            { replace: true }
                          )
                        }
                        className={`px-3.5 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                          urlState.onlyOffers
                            ? 'bg-[#141414] text-[#F7F5F0] border-[#141414]'
                            : 'bg-[#F7F5F0] text-[#141414] border-[#D4CEC3] hover:border-[#141414]'
                        }`}
                      >
                        {t.catalog.specialOffersOnly}
                      </button>
                    )}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4 text-xs text-[#6B6760]">
                  <span className="tabular-nums">
                    {t.catalog.resultsLabel}:{' '}
                    <strong className="text-[#141414]">
                      {filtered.length > 0
                        ? `${pagination.startItemIndex}–${pagination.endItemIndex}`
                        : 0}
                    </strong>{' '}
                    {t.catalog.ofLabel}{' '}
                    <strong className="text-[#141414]">{filtered.length}</strong>
                    {filtered.length !== categoryProducts.length && (
                      <span className="text-[#8C734B]"> ({categoryProducts.length})</span>
                    )}
                  </span>

                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={resetAll}
                      className="inline-flex items-center gap-1.5 font-medium text-[#141414] hover:text-[#8C734B]"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      <span>{t.catalog.resetFilters}</span>
                    </button>
                  )}
                </div>
              </div>

              {filtered.length === 0 ? (
                <div className="mt-12 border border-[#E6E2DA] bg-white p-12 text-center">
                  <h3 className="text-lg font-semibold text-[#141414]">
                    {t.catalog.noResultsTitle}
                  </h3>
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
                <>
                  <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 [overflow-anchor:none]">
                    {pagination.items.map((product, index) => (
                      <ProductCard key={product.id} product={product} index={index} />
                    ))}
                  </div>

                  {(pagination.totalPages > 1 || pagination.hasMore) && (
                    <div className="mt-12 border border-[#E6E2DA] bg-white px-3.5 py-5 sm:px-8 sm:py-6 [overflow-anchor:none]">
                      <div className="flex flex-col items-center gap-6">
                        {/* Range status & Load More CTA */}
                        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 w-full">
                          <div className="text-xs text-[#6B6760] tabular-nums">
                            <span>
                              {t.catalog.resultsLabel}:{' '}
                              <strong className="text-[#141414]">
                                {pagination.startItemIndex}–{pagination.endItemIndex}
                              </strong>{' '}
                              {t.catalog.ofLabel}{' '}
                              <strong className="text-[#141414]">{pagination.totalItems}</strong>
                            </span>
                            <span className="mx-2 text-[#D4CEC3]" aria-hidden="true">
                              ·
                            </span>
                            <span>
                              {t.catalog.pageLabel}{' '}
                              <strong className="text-[#141414]">{pagination.loadedUntilPage}</strong>{' '}
                              {t.catalog.ofLabel}{' '}
                              <strong className="text-[#141414]">{pagination.totalPages}</strong>
                            </span>
                          </div>

                          {pagination.hasMore && (
                            <button
                              type="button"
                              onClick={handleLoadMore}
                              className="inline-flex items-center justify-center gap-2 bg-[#141414] px-6 py-3 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B] w-full sm:w-auto"
                            >
                              <Plus className="h-3.5 w-3.5" />
                              <span>{t.catalog.loadMore}</span>
                              <span className="text-[#D4CEC3] tabular-nums">
                                (+{pagination.nextBatchCount})
                              </span>
                            </button>
                          )}
                        </div>

                        {/* Numbered Pagination (1, 2, 3, 4...) */}
                        {pagination.totalPages > 1 && (
                          <nav
                            aria-label="Pagination"
                            className="flex flex-wrap items-center justify-center gap-1 sm:gap-2 border-t border-[#F0ECE4] pt-5 w-full"
                          >
                            <button
                              type="button"
                              disabled={pagination.currentPage <= 1}
                              onClick={() =>
                                updateUrlState(
                                  { page: pagination.currentPage - 1, more: 0 },
                                  { replace: false, scrollToGrid: true }
                                )
                              }
                              aria-label={t.catalog.prevPage}
                              className="inline-flex h-9 sm:h-10 items-center gap-1 border border-[#D4CEC3] bg-[#F7F5F0] px-2 sm:px-3 text-xs font-medium text-[#141414] transition-colors hover:border-[#141414] disabled:opacity-40 disabled:pointer-events-none"
                            >
                              <PrevPageIcon className="h-3.5 w-3.5" />
                              <span className="hidden sm:inline">{t.catalog.prevPage}</span>
                            </button>

                            {paginationTokens.map((token, idx) =>
                              token === 'ellipsis' ? (
                                <span
                                  key={`ellipsis-${idx}`}
                                  aria-hidden="true"
                                  className="inline-flex h-9 sm:h-10 min-w-5 sm:min-w-8 items-center justify-center text-xs text-[#6B6760]"
                                >
                                  …
                                </span>
                              ) : (
                                (() => {
                                  const isInActiveRange =
                                    token >= pagination.currentPage &&
                                    token <= pagination.loadedUntilPage;
                                  return (
                                    <button
                                      key={token}
                                      type="button"
                                      onClick={() =>
                                        updateUrlState(
                                          { page: token, more: 0 },
                                          { replace: false, scrollToGrid: true }
                                        )
                                      }
                                      aria-current={isInActiveRange ? 'page' : undefined}
                                      className={`inline-flex h-9 sm:h-10 min-w-[30px] sm:min-w-10 items-center justify-center border px-1.5 sm:px-3 text-xs font-semibold tabular-nums transition-colors ${
                                        isInActiveRange
                                          ? 'border-[#141414] bg-[#141414] text-[#F7F5F0]'
                                          : 'border-[#D4CEC3] bg-white text-[#141414] hover:border-[#141414]'
                                      }`}
                                    >
                                      {token}
                                    </button>
                                  );
                                })()
                              )
                            )}

                            <button
                              type="button"
                              disabled={pagination.loadedUntilPage >= pagination.totalPages}
                              onClick={() =>
                                updateUrlState(
                                  {
                                    page: Math.min(
                                      pagination.totalPages,
                                      pagination.loadedUntilPage + 1
                                    ),
                                    more: 0,
                                  },
                                  { replace: false, scrollToGrid: true }
                                )
                              }
                              aria-label={t.catalog.nextPage}
                              className="inline-flex h-9 sm:h-10 items-center gap-1 border border-[#D4CEC3] bg-[#F7F5F0] px-2 sm:px-3 text-xs font-medium text-[#141414] transition-colors hover:border-[#141414] disabled:opacity-40 disabled:pointer-events-none"
                            >
                              <span className="hidden sm:inline">{t.catalog.nextPage}</span>
                              <NextPageIcon className="h-3.5 w-3.5" />
                            </button>
                          </nav>
                        )}
                      </div>
                    </div>
                  )}
                </>
              )}
            </>
          )}

          {/* Other Collections — All 8 Remaining Categories */}
          <div className="mt-20 border-t border-[#E6E2DA] pt-14">
            <h2 className="font-display text-2xl font-semibold text-[#141414]">
              {t.catalog.otherCategories}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {otherCategories.map((other) => {
                const count = PRODUCTS.filter((p) => p.categoryId === other.id).length;
                return (
                  <Link
                    key={other.id}
                    to={pathFor(`categories/${other.slug}`)}
                    className="group flex items-stretch border border-[#E6E2DA] bg-white overflow-hidden hover:border-[#141414] transition-colors"
                  >
                    <div className="w-24 sm:w-28 bg-[#141414] shrink-0 overflow-hidden">
                      {other.heroImage ? (
                        <img
                          src={other.heroImage}
                          alt={lang === 'ar' ? other.nameAr : other.nameEn}
                          loading="lazy"
                          className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${other.heroImagePositionClass ?? 'object-center'}`}
                        />
                      ) : (
                        <CategoryVisualPlaceholder category={other} variant="card" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col justify-center p-4 min-w-0">
                      <p className="text-[11px] text-[#8C734B] tabular-nums">
                        {other.code} ·{' '}
                        {count > 0 ? `${count} ${t.collections.productsCount}` : t.collections.upcomingLabel}
                      </p>
                      <h3 className="mt-1 font-display text-base font-semibold text-[#141414] group-hover:text-[#8C734B] transition-colors truncate">
                        {lang === 'ar' ? other.nameAr : other.nameEn}
                      </h3>
                      <div className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#141414]">
                        <span>{t.collections.exploreCta}</span>
                        <ArrowDir className="h-3.5 w-3.5" />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
