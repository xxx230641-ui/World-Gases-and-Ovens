import { useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Phone, RotateCcw, Search } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES, CATEGORY_MAP, isCategorySlug } from '../data/categories';
import { PRODUCTS } from '../data/catalog';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import {
  buildCategoryWhatsAppUrl,
  filterProducts,
  getUniqueBrands,
  type SortOrder,
} from '../utils/catalogLogic';
import { ProductCard } from '../components/ProductCard';
import { CategoryVisualPlaceholder } from '../components/CategoryVisualPlaceholder';
import { SectionBackground } from '../components/SectionBackground';
import { WhatsAppIcon } from '../components/SocialIcons';
import { PageHead } from '../components/PageHead';

export function CategoryPage() {
  const { slug } = useParams<{ slug: string }>();
  const { lang, t, pathFor } = useLanguage();
  const [query, setQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [onlyOffers, setOnlyOffers] = useState(false);
  const [sortBy, setSortBy] = useState<SortOrder>('featured');

  if (!isCategorySlug(slug)) {
    return <Navigate to={pathFor('categories/ovens')} replace />;
  }

  const category = CATEGORY_MAP[slug];
  const categoryName = lang === 'ar' ? category.nameAr : category.nameEn;

  const categoryProducts = useMemo(
    () => PRODUCTS.filter((p) => p.categoryId === slug),
    [slug]
  );
  const brands = useMemo(() => getUniqueBrands(PRODUCTS, slug), [slug]);
  const hasOffersInCategory = useMemo(
    () => categoryProducts.some((p) => p.isSpecialOffer),
    [categoryProducts]
  );

  const filtered = useMemo(
    () =>
      filterProducts(PRODUCTS, {
        categoryId: slug,
        brand: selectedBrand,
        query,
        onlySpecialOffers: onlyOffers,
        sortBy,
      }),
    [slug, selectedBrand, query, onlyOffers, sortBy]
  );

  const otherCategories = CATEGORIES.filter((c) => c.id !== slug);
  const ArrowDir = lang === 'ar' ? ArrowLeft : ArrowRight;
  const categoryWhatsappUrl = buildCategoryWhatsAppUrl(categoryName, lang);

  const resetAll = () => {
    setQuery('');
    setSelectedBrand('all');
    setOnlyOffers(false);
    setSortBy('featured');
  };

  return (
    <>
      <PageHead
        titleAr={`${category.nameAr} | عالم الغازات والأفران بلت إن`}
        titleEn={`${category.nameEn} | World Gases & Ovens Built-in`}
        descriptionAr={category.descriptionAr}
        descriptionEn={category.descriptionEn}
      />

      {/* Category Hero */}
      <section className="relative min-h-[56vh] w-full overflow-hidden bg-[#111111] text-[#F7F5F0] flex items-end pt-24">
        <motion.div
          key={category.id}
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          {category.heroImage ? (
            <>
              <img
                src={category.heroImage}
                alt={categoryName}
                className="h-full w-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/65 to-[#111111]/45" />
            </>
          ) : (
            <CategoryVisualPlaceholder category={category} variant="hero" />
          )}
        </motion.div>
        {category.heroImage && <SectionBackground variant="hero-filigree" interactive />}

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pb-14 pt-12">
          <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-2 text-xs text-[#A8A9AD]">
            <Link to={pathFor('')} className="hover:text-[#F7F5F0]">
              {t.nav.home}
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[#BFA882]">{categoryName}</span>
          </nav>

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
      <section className="relative overflow-hidden bg-[#F7F5F0] py-14 sm:py-20">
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
              <div className="bg-white border border-[#E6E2DA] p-4 sm:p-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12 items-center">
                  <div className="md:col-span-5 relative">
                    <label htmlFor="cat-search" className="sr-only">
                      {t.catalog.searchPlaceholder}
                    </label>
                    <Search className="pointer-events-none absolute top-1/2 -translate-y-1/2 start-3.5 h-4 w-4 text-[#6B6760]" />
                    <input
                      id="cat-search"
                      type="search"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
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
                      value={selectedBrand}
                      onChange={(e) => setSelectedBrand(e.target.value)}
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
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOrder)}
                      className="flex-1 min-w-[160px] border border-[#D4CEC3] bg-[#F7F5F0] px-3 py-2.5 text-sm text-[#141414] focus:border-[#141414] focus:outline-none"
                    >
                      <option value="featured">{t.catalog.sortFeatured}</option>
                      <option value="price-asc">{t.catalog.sortPriceAsc}</option>
                      <option value="price-desc">{t.catalog.sortPriceDesc}</option>
                    </select>

                    {hasOffersInCategory && (
                      <button
                        type="button"
                        onClick={() => setOnlyOffers((v) => !v)}
                        className={`px-3.5 py-2.5 text-xs font-medium border transition-colors whitespace-nowrap shrink-0 ${
                          onlyOffers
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
                    <strong className="text-[#141414]">{filtered.length}</strong> /{' '}
                    {categoryProducts.length}
                  </span>

                  {(query || selectedBrand !== 'all' || onlyOffers || sortBy !== 'featured') && (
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
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {filtered.map((product, index) => (
                    <ProductCard key={product.id} product={product} index={index} />
                  ))}
                </div>
              )}
            </>
          )}

          {/* Other Collections — All Remaining Verified Categories */}
          <div className="mt-20 border-t border-[#E6E2DA] pt-14">
            <h2 className="font-display text-2xl font-semibold text-[#141414]">
              {t.catalog.otherCategories}
            </h2>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {otherCategories.map((other) => {
                const count = PRODUCTS.filter((p) => p.categoryId === other.id).length;
                return (
                  <Link
                    key={other.id}
                    to={pathFor(`categories/${other.slug}`)}
                    className="group flex items-stretch border border-[#E6E2DA] bg-white overflow-hidden hover:border-[#141414] transition-colors"
                  >
                    <div className="w-28 sm:w-32 bg-[#141414] shrink-0 overflow-hidden">
                      {other.heroImage ? (
                        <img
                          src={other.heroImage}
                          alt={lang === 'ar' ? other.nameAr : other.nameEn}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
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
