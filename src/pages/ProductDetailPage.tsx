import { useState } from 'react';
import { Link, useLocation, useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Maximize2, Phone, X } from 'lucide-react';
import { PRODUCTS } from '../data/catalog';
import { CATEGORY_MAP } from '../data/categories';
import { getBrandLogo } from '../data/brands';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, formatPrice, getRelatedProducts } from '../utils/catalogLogic';
import { ProductCard } from '../components/ProductCard';
import { SectionBackground } from '../components/SectionBackground';
import { PageHead } from '../components/PageHead';
import { WhatsAppIcon } from '../components/SocialIcons';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const { lang, t, pathFor } = useLanguage();
  const [zoomOpen, setZoomOpen] = useState(false);

  const product = PRODUCTS.find((p) => p.id === id || p.slug === id);
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const backFromState = (location.state as { from?: string } | null)?.from;

  if (!product) {
    return (
      <section className="min-h-[70vh] bg-[#F7F5F0] pt-36 pb-20 px-4 text-center">
        <h1 className="font-display text-3xl font-semibold text-[#141414]">
          {t.catalog.noResultsTitle}
        </h1>
        <p className="mt-3 text-sm text-[#6B6760]">{t.catalog.noResultsBody}</p>
        <Link
          to={pathFor('products')}
          className="mt-8 inline-flex items-center gap-2 bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F7F5F0]"
        >
          <span>{t.selectedProducts.viewAll}</span>
        </Link>
      </section>
    );
  }

  const category = CATEGORY_MAP[product.categoryId];
  const name = lang === 'ar' ? product.nameAr : product.nameEn;
  const description = lang === 'ar' ? product.descriptionAr : product.descriptionEn;
  const priceText = formatPrice(product.priceJod, lang);
  const whatsappUrl = buildWhatsAppUrl(product, lang);
  const related = getRelatedProducts(PRODUCTS, product, 3);
  const brandLogo = getBrandLogo(product.brand);

  const hasHistory = typeof window !== 'undefined' && (window.history.state?.idx ?? 0) > 0;
  const categoryTarget =
    backFromState && backFromState.includes(`/categories/${category.slug}`)
      ? backFromState
      : pathFor(`categories/${category.slug}`);

  const handleBack = () => {
    if (hasHistory) {
      navigate(-1);
    } else if (backFromState) {
      navigate(backFromState);
    } else {
      navigate(pathFor(`categories/${category.slug}`));
    }
  };

  return (
    <>
      <PageHead
        titleAr={`${product.nameAr} | عالم الغازات والأفران بلت إن`}
        titleEn={`${product.nameEn} | World Gases & Ovens Built-in`}
        descriptionAr={product.descriptionAr}
        descriptionEn={product.descriptionEn}
      />

      <section className="relative overflow-x-clip bg-[#F7F5F0] pt-24 sm:pt-28 pb-20">
        <SectionBackground variant="catalog-blueprint" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          {/* Unified Architectural Top Bar: Elevated Back Button + Breadcrumbs */}
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#E6E2DA] bg-white px-4 py-3">
            <button
              type="button"
              onClick={handleBack}
              className="group inline-flex items-center gap-2.5 bg-[#141414] ps-1.5 pe-4 py-1.5 text-xs font-semibold text-[#F7F5F0] transition-colors duration-200 hover:bg-[#8C734B]"
            >
              <span className="inline-flex h-6 w-6 items-center justify-center bg-white/15 text-[#BFA882] transition-colors group-hover:bg-[#141414]/20 group-hover:text-white">
                <BackIcon className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
              </span>
              <span>{hasHistory ? t.catalog.backToResults : t.catalog.back}</span>
            </button>

            <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-[#6B6760]">
              <Link to={pathFor('')} className="hover:text-[#141414] transition-colors">
                {t.nav.home}
              </Link>
              <span aria-hidden="true">/</span>
              <Link to={categoryTarget} className="hover:text-[#141414] transition-colors">
                {lang === 'ar' ? category.nameAr : category.nameEn}
              </Link>
              <span aria-hidden="true">/</span>
              <span className="text-[#141414] font-medium">{product.model}</span>
            </nav>
          </div>

          {/* Contiguous Product Showcase + Inquiry Module */}
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 items-start">
            {/* Sticky Gallery Left */}
            <div className="lg:col-span-6 lg:sticky lg:top-24 bg-white border border-[#E6E2DA] p-6 sm:p-10">
              <div className="relative aspect-square w-full overflow-hidden bg-white">
                <img
                  src={product.image}
                  alt={name}
                  className="h-full w-full object-contain"
                />
                <button
                  type="button"
                  onClick={() => setZoomOpen(true)}
                  aria-label={lang === 'ar' ? 'تكبير صورة المنتج' : 'Zoom product photograph'}
                  className="absolute bottom-2 end-2 inline-flex h-10 w-10 items-center justify-center border border-[#E6E2DA] bg-white/95 text-[#141414] hover:border-[#141414] transition-colors"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Contiguous Details & Inquiry Module Right */}
            <div className="lg:col-span-6 bg-white border border-[#E6E2DA] p-6 sm:p-10">
              <div className="flex flex-wrap items-center gap-3 text-xs text-[#6B6760]">
                {brandLogo ? (
                  <Link
                    to={pathFor(`products?brand=${encodeURIComponent(product.brand)}`)}
                    aria-label={product.brand}
                    className="inline-flex items-center border border-[#E6E2DA] bg-white px-2.5 py-1.5 hover:border-[#141414] transition-colors"
                  >
                    <img
                      src={brandLogo}
                      alt={product.brand}
                      className="h-5 w-auto max-w-[96px] object-contain"
                    />
                  </Link>
                ) : (
                  <span className="font-semibold text-[#141414]">{product.brand}</span>
                )}
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{product.model}</span>
                {product.originEn && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{lang === 'ar' ? product.originAr : product.originEn}</span>
                  </>
                )}
                {product.isSpecialOffer && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span className="font-semibold text-[#8C734B]">{t.catalog.specialOfferLabel}</span>
                  </>
                )}
              </div>

              <h1 className="mt-3 font-display text-2xl sm:text-3xl font-semibold leading-snug text-[#141414]">
                {name}
              </h1>

              <div className="mt-5 border-y border-[#F0ECE4] py-4 flex items-baseline justify-between gap-4">
                <span className="text-xs text-[#6B6760]">{t.catalog.priceLabel}</span>
                <span className="font-display text-2xl font-semibold text-[#141414] tabular-nums">
                  {priceText}
                </span>
              </div>

              <p className="mt-6 text-base leading-relaxed text-[#45413C]">{description}</p>

              {/* Primary Inquiry CTAs */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2.5 bg-[#141414] px-6 py-4 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.catalog.inquireWhatsApp}</span>
                </a>
                <a
                  href={BUSINESS.phonePrimaryHref}
                  dir="ltr"
                  className="inline-flex items-center justify-center gap-2 border border-[#141414] px-6 py-4 text-sm font-semibold text-[#141414] tabular-nums transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
                >
                  <Phone className="h-4 w-4" />
                  <span>{BUSINESS.phonePrimary}</span>
                </a>
              </div>

              {/* Technical Specifications Table */}
              <div className="mt-10 border-t border-[#E6E2DA] pt-8">
                <h2 className="font-display text-lg font-semibold text-[#141414]">
                  {t.catalog.specsTitle}
                </h2>
                <dl className="mt-4 divide-y divide-[#F0ECE4] border-y border-[#F0ECE4]">
                  {product.specs.map((spec) => (
                    <div
                      key={`${spec.labelEn}-${spec.valueEn}`}
                      className="flex items-center justify-between gap-4 py-3 text-sm"
                    >
                      <dt className="text-[#6B6760]">
                        {lang === 'ar' ? spec.labelAr : spec.labelEn}
                      </dt>
                      <dd className="font-medium text-[#141414] text-end tabular-nums">
                        {lang === 'ar' ? spec.valueAr : spec.valueEn}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={handleBack}
                  className="inline-flex items-center gap-2 border border-[#D4CEC3] bg-[#F7F5F0] px-4 py-2.5 text-xs font-semibold text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-[#F7F5F0]"
                >
                  <BackIcon className="h-3.5 w-3.5" />
                  <span>{hasHistory ? t.catalog.backToResults : t.catalog.backToCategory}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Related Products */}
          {related.length > 0 && (
            <div className="mt-20 border-t border-[#E6E2DA] pt-14">
              <h2 className="font-display text-2xl font-semibold text-[#141414]">
                {t.catalog.relatedTitle}
              </h2>
              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((item, idx) => (
                  <ProductCard key={item.id} product={item} index={idx} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Lightbox Modal */}
      {zoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          role="dialog"
          aria-modal="true"
          onClick={() => setZoomOpen(false)}
        >
          <button
            type="button"
            onClick={() => setZoomOpen(false)}
            aria-label={t.nav.menuClose}
            className="absolute top-6 end-6 inline-flex h-11 w-11 items-center justify-center bg-white/10 text-white hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
          <img
            src={product.image}
            alt={name}
            className="max-h-[88vh] max-w-[92vw] object-contain bg-white p-2"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
