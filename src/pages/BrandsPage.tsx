import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { PRODUCTS } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';
import { SectionBackground } from '../components/SectionBackground';
import { PageHead } from '../components/PageHead';

export function BrandsPage() {
  const { lang, t, pathFor } = useLanguage();
  const ArrowDir = lang === 'ar' ? ArrowLeft : ArrowRight;

  return (
    <>
      <PageHead
        titleAr="العلامات التجارية | عالم الغازات والأفران بلت إن"
        titleEn="Brands | World Gases & Ovens Built-in"
        descriptionAr="تصفح العلامات التجارية المتوفرة في صالة عرض عالم الغازات والأفران بلت إن: ELBA، CONTI، Blumatic، MAIELER، A-TEC وغيرها."
        descriptionEn="Explore verified appliance brands available at World Gases and Ovens Built-in: ELBA, CONTI, Blumatic, MAIELER, A-TEC, and more."
      />

      <section className="relative overflow-hidden bg-[#111111] text-[#F7F5F0] pt-32 pb-16">
        <SectionBackground variant="header-prism" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
            {t.brands.kicker}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0]">
            {t.brands.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#E6E2DA]/85">{t.brands.subtitle}</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F7F5F0] py-16 sm:py-24">
        <SectionBackground variant="brands-chevron" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {BRANDS.map((brand) => {
              const items = PRODUCTS.filter((p) => p.brand === brand.id);
              return (
                <Link
                  key={brand.id}
                  to={pathFor(`products?brand=${encodeURIComponent(brand.id)}`)}
                  className="group flex flex-col justify-between bg-white border border-[#E6E2DA] rounded-xl p-7 transition-colors hover:border-[#141414]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 border-b border-[#F0ECE4] pb-5">
                      <div className="h-16 flex-1 flex items-center bg-white">
                        <img
                          src={brand.logo}
                          alt={`${brand.name} official logo`}
                          loading="lazy"
                          className="max-h-14 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <span className="text-xs text-[#6B6760] tabular-nums shrink-0">
                        {items.length} {lang === 'ar' ? 'منتج' : 'models'}
                      </span>
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-2">
                      <h2 className="font-display text-lg font-semibold text-[#141414] group-hover:text-[#8C734B] transition-colors">
                        {lang === 'ar' ? brand.nameAr : brand.name}
                      </h2>
                      {brand.originEn && (
                        <span className="text-xs text-[#8C734B]">
                          {lang === 'ar' ? brand.originAr : brand.originEn}
                        </span>
                      )}
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#524E48]">
                      {lang === 'ar' ? brand.summaryAr : brand.summaryEn}
                    </p>
                  </div>

                  <div className="mt-6 inline-flex items-center gap-2 border-t border-[#F0ECE4] pt-4 text-xs font-semibold text-[#141414]">
                    <span>
                      {lang === 'ar' ? `عرض منتجات ${brand.name}` : `Explore ${brand.name}`}
                    </span>
                    <ArrowDir className="h-3.5 w-3.5" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
