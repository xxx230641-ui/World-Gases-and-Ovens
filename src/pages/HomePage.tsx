import { Link } from 'react-router-dom';
import { ArrowDown, ArrowLeft, ArrowRight, ExternalLink, MapPin, Phone } from 'lucide-react';
import { motion } from 'motion/react';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/catalog';
import { BRANDS } from '../data/brands';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../utils/catalogLogic';
import { ProductCard } from '../components/ProductCard';
import { ShowroomPlaceholder } from '../components/ShowroomPlaceholder';
import { CategoryVisualPlaceholder } from '../components/CategoryVisualPlaceholder';
import { SectionBackground } from '../components/SectionBackground';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';
import { PageHead } from '../components/PageHead';

export function HomePage() {
  const { lang, t, pathFor } = useLanguage();
  const ArrowDir = lang === 'ar' ? ArrowLeft : ArrowRight;

  const selectedProducts = PRODUCTS.filter((p) => p.isFeatured).slice(0, 6);
  const whatsappUrl = buildWhatsAppUrl(undefined, lang);

  return (
    <>
      <PageHead
        titleAr="عالم الغازات والأفران بلت إن | أجهزة مطبخ مدمجة فاخرة في عمّان"
        titleEn="World Gases & Ovens Built-in | Luxury Built-in Kitchen Appliances in Amman"
        descriptionAr="صالة عرض عالم الغازات والأفران بلت إن في عمّان، شارع عباد بن بشر 3. أفران بلت إن غاز وكهرباء، طباخات سطحية، شفاطات، وميكرويفات مدمجة."
        descriptionEn="World Gases and Ovens Built-in showroom in Amman, Jordan. Built-in gas and electric ovens, cooktops, hoods, microwaves, and integrated appliances."
      />

      {/* 1. CINEMATIC HERO */}
      <section className="relative min-h-[100svh] w-full overflow-hidden bg-[#111111] text-[#F7F5F0] flex items-end">
        <motion.div
          initial={{ scale: 1.05, opacity: 0.85 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 bg-[#0E0E0E]"
        >
          <img
            src="/assets/aistudio/260e74f22231cd8a5610425e15158216_35a12146.jpg"
            alt=""
            aria-hidden="true"
            className="hidden lg:block absolute inset-0 h-full w-full object-cover object-center opacity-20 blur-2xl scale-110"
          />
          <div className="relative h-full w-full lg:ms-auto lg:w-[58%] xl:w-[54%]">
            <img
              src="/assets/aistudio/260e74f22231cd8a5610425e15158216_35a12146.jpg"
              alt={
                lang === 'ar'
                  ? 'مطبخ معماري حديث بأجهزة مدمجة'
                  : 'Contemporary architectural kitchen with built-in hood and cooktop'
              }
              fetchPriority="high"
              className="h-full w-full object-cover object-center"
            />
            <div className="hidden lg:block absolute inset-y-0 start-0 w-44 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-[#0E0E0E] via-[#0E0E0E]/70 to-transparent" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0D0D0D]/95 via-[#0D0D0D]/60 to-[#0D0D0D]/40" />
          <div className="absolute inset-0 rtl:bg-gradient-to-l ltr:bg-gradient-to-r from-[#0D0D0D]/85 via-[#0D0D0D]/35 to-transparent" />
        </motion.div>
        <SectionBackground variant="hero-filigree" interactive />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-8 pt-28 pb-16 sm:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-3xl"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-8 bg-[#D8C39E]" aria-hidden="true" />
              <span className="text-xs sm:text-sm font-medium tracking-wide text-[#E5D3B3]">
                {t.hero.kicker}
              </span>
            </div>

            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-semibold leading-[1.15] tracking-tight text-[#F7F5F0]">
              {t.hero.title}
            </h1>

            <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#E6E2DA]">
              {t.hero.subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#collections-section"
                className="inline-flex items-center gap-2.5 rounded-lg bg-[#F7F5F0] px-7 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#BFA882] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowDir className="h-4 w-4" />
              </a>
              <a
                href="#contact-section"
                className="inline-flex items-center gap-2.5 rounded-lg border border-[#F7F5F0]/45 bg-[#111111]/40 px-7 py-3.5 text-sm font-medium text-[#F7F5F0] transition-colors hover:border-[#BFA882] hover:text-[#BFA882] whitespace-nowrap shrink-0"
              >
                <span>{t.hero.ctaSecondary}</span>
              </a>
            </div>
          </motion.div>

          <a
            href="#collections-section"
            className="mt-12 inline-flex items-center gap-2 text-xs font-medium text-[#E6E2DA] hover:text-[#BFA882] transition-colors"
          >
            <ArrowDown className="h-4 w-4" />
            <span>{t.hero.scrollHint}</span>
          </a>
        </div>
      </section>

      {/* 2. DISCOVER OUR COLLECTIONS — ALL 9 CATEGORIES */}
      <section id="collections-section" className="relative overflow-hidden bg-[#F7F5F0] py-20 sm:py-28">
        <SectionBackground variant="collections-tessellation" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wider text-[#8C734B]">
              {t.collections.kicker}
            </p>
            <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
              {t.collections.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#524E48]">
              {t.collections.subtitle}
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORIES.map((category, idx) => {
              const count = PRODUCTS.filter((p) => p.categoryId === category.id).length;
              return (
                <motion.div
                  key={category.id}
                  initial={{ y: 12 }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, amount: 'some' }}
                  transition={{ duration: 0.45, delay: Math.min(idx * 0.04, 0.16), ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={pathFor(`categories/${category.slug}`)}
                    className="group flex h-full flex-col rounded-xl bg-[#111111] text-[#F7F5F0] overflow-hidden border border-[#E6E2DA] hover:border-[#BFA882] transition-colors"
                  >
                    <div className="relative aspect-[4/3] w-full overflow-hidden">
                      {category.heroImage ? (
                        <>
                          <img
                            src={category.heroImage}
                            alt={lang === 'ar' ? category.nameAr : category.nameEn}
                            decoding="async"
                            className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-105 ${category.heroImagePositionClass ?? 'object-center'}`}
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#111111] via-[#111111]/30 to-transparent" />
                        </>
                      ) : (
                        <CategoryVisualPlaceholder category={category} variant="card" />
                      )}
                    </div>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-2 text-xs text-[#BFA882] tabular-nums">
                          <span>{category.code}</span>
                          <span aria-hidden="true">·</span>
                          <span>
                            {count > 0
                              ? `${count} ${t.collections.productsCount}`
                              : t.collections.upcomingLabel}
                          </span>
                        </div>
                        <h3 className="mt-2 font-display text-xl font-semibold text-[#F7F5F0] group-hover:text-[#BFA882] transition-colors">
                          {lang === 'ar' ? category.nameAr : category.nameEn}
                        </h3>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#A8A9AD] line-clamp-3">
                          {lang === 'ar' ? category.descriptionAr : category.descriptionEn}
                        </p>
                      </div>

                      <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#F7F5F0] group-hover:text-[#BFA882]">
                        <span>{t.collections.exploreCta}</span>
                        <ArrowDir className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1 rtl:group-hover:-translate-x-1" />
                      </div>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. THE ART OF COOKING */}
      <section className="relative overflow-hidden bg-[#111111] text-[#F7F5F0] py-20 sm:py-28">
        <SectionBackground variant="atelier-arcs" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <motion.div
              initial={{ y: 12 }}
              whileInView={{ y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-5 flex flex-col justify-center"
            >
              <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
                {t.artOfCooking.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#F7F5F0]">
                {t.artOfCooking.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#E6E2DA]/85">
                {t.artOfCooking.body}
              </p>
              <div className="mt-8 border-t border-white/10 pt-6 flex items-center gap-6 text-xs text-[#A8A9AD] tabular-nums">
                <span>90 {lang === 'ar' ? 'سم عرض معياري' : 'cm Standard Width'}</span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'ar' ? 'ستيل + سيكوريت' : 'Steel & Securit Glass'}</span>
              </div>
              <div className="mt-8">
                <Link
                  to={pathFor('categories/ovens')}
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#F7F5F0] px-6 py-3.5 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#BFA882] whitespace-nowrap"
                >
                  <span>{t.artOfCooking.cta}</span>
                  <ArrowDir className="h-4 w-4" />
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ scale: 0.99 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-7 overflow-hidden rounded-xl bg-[#181818] border border-white/10"
            >
              <img
                src="/assets/aistudio/408734385f3428f023d6479e9007c13c_547dd5be.jpg"
                alt={t.artOfCooking.title}
                decoding="async"
                className="h-full max-h-[540px] w-full object-cover object-[center_78%]"
              />
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. MODERN KITCHEN DESIGN */}
      <section className="relative overflow-hidden bg-[#EAE5DC] text-[#141414] py-20 sm:py-28">
        <SectionBackground variant="modern-flow" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl border border-[#D4CEC3] bg-[#141414]">
                <img
                  src="/assets/aistudio/1846d1819b2928762a4d311d4a601741_3280bdf6.jpg"
                  alt={lang === 'ar' ? 'موقد طهي غاز زجاجي أسود بخمس شعلات' : 'Five-burner black glass built-in gas cooktop'}
                  decoding="async"
                  className="h-full min-h-[280px] max-h-[460px] w-full object-cover object-center"
                />
              </div>
              <div className="overflow-hidden rounded-xl border border-[#D4CEC3] bg-[#141414]">
                <img
                  src="/assets/aistudio/1a5ca83fe7519ab2f5f7e818608e4308_3256f2cc.jpg"
                  alt={lang === 'ar' ? 'ميكرويف ستانلس ستيل داخل مطبخ حديث' : 'Stainless steel microwave in a modern dark-cabinet kitchen'}
                  decoding="async"
                  className="h-full min-h-[280px] max-h-[460px] w-full object-cover object-center"
                />
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center">
              <p className="text-xs font-semibold tracking-wider text-[#8C734B]">
                {t.modernKitchen.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#141414]">
                {t.modernKitchen.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#45413C]">
                {t.modernKitchen.body}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={pathFor('categories/cooktops')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B] whitespace-nowrap"
                >
                  <span>{t.modernKitchen.ctaCooktops}</span>
                  <ArrowDir className="h-4 w-4" />
                </Link>
                <Link
                  to={pathFor('categories/microwaves')}
                  className="inline-flex items-center gap-2 rounded-lg border border-[#141414] px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0] whitespace-nowrap"
                >
                  <span>{t.modernKitchen.ctaMicrowaves}</span>
                  <ArrowDir className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED PRODUCTS */}
      <section className="relative overflow-hidden bg-[#F7F5F0] py-20 sm:py-28">
        <SectionBackground variant="catalog-blueprint" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C734B]">
                {t.selectedProducts.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
                {t.selectedProducts.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base text-[#524E48]">
                {t.selectedProducts.subtitle}
              </p>
            </div>
            <Link
              to={pathFor('categories/ovens')}
              className="inline-flex items-center gap-2 rounded-lg border border-[#141414] px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0] whitespace-nowrap shrink-0"
            >
              <span>{t.artOfCooking.cta}</span>
              <ArrowDir className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {selectedProducts.map((product, index) => (
              <ProductCard key={product.id} product={product} index={index} />
            ))}
          </div>
        </div>
      </section>

      {/* 6. OUR SHOWROOM */}
      <section className="relative overflow-hidden bg-[#111111] text-[#F7F5F0] py-20 sm:py-28">
        <SectionBackground variant="showroom-constellation" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
                {t.showroom.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold leading-tight text-[#F7F5F0]">
                {t.showroom.title}
              </h2>
              <p className="mt-5 text-base leading-relaxed text-[#E6E2DA]/85">
                {t.showroom.body}
              </p>

              <ul className="mt-6 space-y-3 border-t border-white/10 pt-6 text-sm text-[#E6E2DA]">
                {t.showroom.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#BFA882] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to={pathFor('about')}
                  className="inline-flex items-center gap-2 rounded-lg bg-[#F7F5F0] px-6 py-3 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#BFA882] whitespace-nowrap"
                >
                  <span>{t.showroom.aboutCta}</span>
                  <ArrowDir className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ShowroomPlaceholder />
            </div>
          </div>
        </div>
      </section>

      {/* 7. BRANDS — AUTHENTIC OFFICIAL BRAND LOGOS */}
      <section className="relative overflow-hidden bg-[#F7F5F0] py-20 sm:py-24 border-b border-[#E6E2DA]">
        <SectionBackground variant="brands-chevron" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#8C734B]">
                {t.brands.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
                {t.brands.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm sm:text-base text-[#524E48]">
                {t.brands.subtitle}
              </p>
            </div>
            <Link
              to={pathFor('brands')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#141414] underline underline-offset-4 hover:text-[#8C734B] whitespace-nowrap shrink-0"
            >
              <span>{t.brands.viewAll}</span>
              <ArrowDir className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {BRANDS.slice(0, 10).map((brand) => {
              const count = PRODUCTS.filter((p) => p.brand === brand.id).length;
              return (
                <Link
                  key={brand.id}
                  to={pathFor(`products?brand=${encodeURIComponent(brand.id)}`)}
                  className="group flex flex-col justify-between rounded-xl border border-[#E6E2DA] bg-white p-4 transition-colors hover:border-[#141414]"
                >
                  <div className="flex h-16 w-full items-center justify-center bg-white px-2">
                    <img
                      src={brand.logo}
                      alt={`${brand.name} logo`}
                      decoding="async"
                      className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="mt-3 border-t border-[#F0ECE4] pt-2.5 flex items-center justify-between gap-2 text-[11px] text-[#6B6760] tabular-nums">
                    <span className="font-medium text-[#141414]">
                      {lang === 'ar' ? brand.nameAr : brand.name}
                    </span>
                    <span>
                      {count} {lang === 'ar' ? 'موديل' : 'models'}
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CONTACT */}
      <section id="contact-section" className="relative overflow-hidden bg-[#EAE5DC] text-[#141414] py-20 sm:py-24">
        <SectionBackground variant="contact-contours" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-xs font-semibold tracking-wider text-[#8C734B]">
                {t.contact.kicker}
              </p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
                {t.contact.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#45413C]">
                {t.contact.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg bg-[#141414] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B] whitespace-nowrap"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-[#141414] px-6 py-3.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0] whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4" />
                  <span>{t.contact.mapsBtn}</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-xl bg-white border border-[#D4CEC3] p-6">
                <p className="text-xs text-[#6B6760]">{t.contact.addressLabel}</p>
                <p className="mt-2 text-base font-semibold text-[#141414]">
                  {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
                </p>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C734B] hover:text-[#141414]"
                >
                  <span>{t.contact.mapsBtn}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="rounded-xl bg-white border border-[#D4CEC3] p-6">
                <p className="text-xs text-[#6B6760]">{t.contact.phonePrimaryLabel}</p>
                <a
                  href={BUSINESS.phonePrimaryHref}
                  dir="ltr"
                  className="mt-2 block text-lg font-semibold text-[#141414] tabular-nums hover:text-[#8C734B]"
                >
                  {BUSINESS.phonePrimary}
                </a>
                <p className="mt-4 text-xs text-[#6B6760]">{t.contact.phoneSecondaryLabel}</p>
                <a
                  href={BUSINESS.phoneSecondaryHref}
                  dir="ltr"
                  className="mt-1 block text-base font-medium text-[#141414] tabular-nums hover:text-[#8C734B]"
                >
                  {BUSINESS.phoneSecondary}
                </a>
              </div>

              <div className="rounded-xl bg-white border border-[#D4CEC3] p-6">
                <p className="text-xs text-[#6B6760]">{t.contact.socialLabel}</p>
                <div className="mt-3 space-y-2.5">
                  <a
                    href={BUSINESS.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 text-sm font-semibold text-[#141414] hover:text-[#8C734B]"
                  >
                    <FacebookIcon className="h-4 w-4 text-[#141414] shrink-0" />
                    <span>facebook.com/kitchensjo</span>
                    <ExternalLink className="h-3.5 w-3.5 text-[#6B6760]" />
                  </a>
                  <div className="flex items-center gap-2.5 text-xs text-[#6B6760]">
                    <InstagramIcon className="h-4 w-4 shrink-0" />
                    <span>{t.contact.instagramPending}</span>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#D4CEC3] p-6">
                <p className="text-xs text-[#6B6760]">{t.contact.hoursLabel}</p>
                <p className="mt-2 text-sm leading-relaxed text-[#45413C]">
                  {t.contact.hoursValue}
                </p>
                <a
                  href={BUSINESS.phonePrimaryHref}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#8C734B] hover:text-[#141414]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span dir="ltr" className="tabular-nums">{BUSINESS.phonePrimary}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
