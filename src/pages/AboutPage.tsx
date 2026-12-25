import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CATEGORIES } from '../data/categories';
import { PRODUCTS } from '../data/catalog';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../utils/catalogLogic';
import { ShowroomPlaceholder } from '../components/ShowroomPlaceholder';
import { SectionBackground } from '../components/SectionBackground';
import { PageHead } from '../components/PageHead';
import { WhatsAppIcon } from '../components/SocialIcons';

export function AboutPage() {
  const { lang, t, pathFor } = useLanguage();
  const ArrowDir = lang === 'ar' ? ArrowLeft : ArrowRight;
  const whatsappUrl = buildWhatsAppUrl(undefined, lang);

  return (
    <>
      <PageHead
        titleAr="من نحن وصالة العرض | عالم الغازات والأفران بلت إن"
        titleEn="About & Amman Showroom | World Gases & Ovens Built-in"
        descriptionAr="تعرف على صالة عرض عالم الغازات والأفران بلت إن في عمّان، شارع عباد بن بشر 3، المتخصصة في أفران البلت إن والطباخات والميكرويفات المدمجة."
        descriptionEn="Learn about World Gases and Ovens Built-in showroom on Abbad Ben Beshr Street 3, Amman, specializing in built-in ovens, cooktops, and microwaves."
      />

      <section className="relative overflow-hidden bg-[#111111] text-[#F7F5F0] pt-32 pb-16">
        <SectionBackground variant="header-arcs" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
            {t.showroom.kicker}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0]">
            {lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#E6E2DA]/85">
            {t.showroom.body}
          </p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F7F5F0] py-16 sm:py-24">
        <SectionBackground variant="collections-tessellation" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 space-y-16">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white border border-[#E6E2DA] rounded-xl p-7">
                <img
                  src={BUSINESS.logos.text}
                  alt={lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
                  className="h-16 w-auto object-contain"
                />
                <p className="mt-5 text-sm leading-relaxed text-[#45413C]">
                  {lang === 'ar'
                    ? 'في عالم الغازات والأفران بلت إن، نلتزم بتوفير أجهزة مطبخ مدمجة تجمع بين المتانة والأمان العالي والتصميم المعماري المتناسق للمطابخ الحديثة.'
                    : 'At World Gases and Ovens Built-in, we focus on equipping modern kitchens with built-in appliances engineered for safety, durability, and clean cabinetry integration.'}
                </p>

                <ul className="mt-6 space-y-3 border-t border-[#F0ECE4] pt-6 text-sm text-[#141414]">
                  {t.showroom.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#8C734B] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-white border border-[#E6E2DA] rounded-xl p-7 space-y-4">
                <p className="text-xs font-semibold text-[#8C734B]">{t.contact.addressLabel}</p>
                <p className="text-base font-semibold text-[#141414]">
                  {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={BUSINESS.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#141414] px-5 py-3 text-xs font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B]"
                  >
                    <MapPin className="h-4 w-4" />
                    <span>{t.contact.mapsBtn}</span>
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg border border-[#141414] px-5 py-3 text-xs font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
                  >
                    <WhatsAppIcon className="h-4 w-4" />
                    <span>{t.contact.whatsappBtn}</span>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <ShowroomPlaceholder />
            </div>
          </div>

          {/* Categories summary */}
          <div className="border-t border-[#E6E2DA] pt-14">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#141414]">
              {t.collections.title}
            </h2>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CATEGORIES.map((cat) => {
                const count = PRODUCTS.filter((p) => p.categoryId === cat.id).length;
                return (
                  <Link
                    key={cat.id}
                    to={pathFor(`categories/${cat.slug}`)}
                    className="group flex flex-col justify-between bg-white border border-[#E6E2DA] rounded-xl p-6 hover:border-[#141414] transition-colors"
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8C734B] tabular-nums">
                        <span>{cat.code}</span>
                        <span>
                          {count > 0
                            ? `${count} ${t.collections.productsCount}`
                            : t.collections.upcomingLabel}
                        </span>
                      </div>
                      <h3 className="mt-3 font-display text-lg font-semibold text-[#141414] group-hover:text-[#8C734B]">
                        {lang === 'ar' ? cat.nameAr : cat.nameEn}
                      </h3>
                      <p className="mt-2.5 text-xs leading-relaxed text-[#524E48]">
                        {lang === 'ar' ? cat.descriptionAr : cat.descriptionEn}
                      </p>
                    </div>
                    <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#141414]">
                      <span>{t.collections.exploreCta}</span>
                      <ArrowDir className="h-3.5 w-3.5" />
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
