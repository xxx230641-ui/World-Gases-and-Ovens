import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../utils/catalogLogic';
import { SectionBackground } from '../components/SectionBackground';
import { PageHead } from '../components/PageHead';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from '../components/SocialIcons';

export function ContactPage() {
  const { lang, t } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(undefined, lang);

  return (
    <>
      <PageHead
        titleAr="تواصل معنا والموقع | عالم الغازات والأفران بلت إن"
        titleEn="Contact & Location | World Gases & Ovens Built-in"
        descriptionAr="تواصل مع معرض عالم الغازات والأفران بلت إن في عمّان، شارع عباد بن بشر 3، عبر الهاتف أو واتساب أو خرائط جوجل."
        descriptionEn="Contact World Gases and Ovens Built-in showroom on Abbad Ben Beshr Street 3, Amman via phone, WhatsApp, or Google Maps."
      />

      <section className="relative overflow-hidden bg-[#111111] text-[#F7F5F0] pt-32 pb-16">
        <SectionBackground variant="header-contours" interactive />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
            {t.contact.kicker}
          </p>
          <h1 className="mt-3 font-display text-3xl sm:text-5xl font-semibold text-[#F7F5F0]">
            {t.contact.title}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-[#E6E2DA]/85">{t.contact.subtitle}</p>
        </div>
      </section>

      <section className="relative overflow-hidden bg-[#F7F5F0] py-16 sm:py-24">
        <SectionBackground variant="contact-contours" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8 grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-5">
            <div className="bg-white border border-[#E6E2DA] rounded-xl p-7">
              <p className="text-xs font-semibold text-[#8C734B]">{t.contact.addressLabel}</p>
              <h2 className="mt-2 font-display text-xl font-semibold text-[#141414]">
                {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
              </h2>
              <a
                href={BUSINESS.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#141414] underline underline-offset-4 hover:text-[#8C734B]"
              >
                <MapPin className="h-4 w-4" />
                <span>{t.contact.mapsBtn}</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="bg-white border border-[#E6E2DA] rounded-xl p-7">
              <p className="text-xs font-semibold text-[#8C734B]">
                {t.contact.phonePrimaryLabel}
              </p>
              <a
                href={BUSINESS.phonePrimaryHref}
                dir="ltr"
                className="mt-2 inline-flex items-center gap-2.5 text-xl font-semibold text-[#141414] tabular-nums hover:text-[#8C734B]"
              >
                <Phone className="h-4 w-4 text-[#8C734B]" />
                <span>{BUSINESS.phonePrimary}</span>
              </a>

              <p className="mt-6 text-xs font-semibold text-[#8C734B]">
                {t.contact.phoneSecondaryLabel}
              </p>
              <a
                href={BUSINESS.phoneSecondaryHref}
                dir="ltr"
                className="mt-2 inline-flex items-center gap-2.5 text-lg font-medium text-[#141414] tabular-nums hover:text-[#8C734B]"
              >
                <Phone className="h-4 w-4 text-[#8C734B]" />
                <span>{BUSINESS.phoneSecondary}</span>
              </a>

              <div className="mt-7 pt-6 border-t border-[#F0ECE4]">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-lg bg-[#141414] px-6 py-3.5 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </div>
            </div>

            <div className="bg-white border border-[#E6E2DA] rounded-xl p-7">
              <p className="text-xs font-semibold text-[#8C734B]">{t.contact.socialLabel}</p>
              <div className="mt-4 flex flex-col gap-3">
                <a
                  href={BUSINESS.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-3 text-base font-semibold text-[#141414] hover:text-[#8C734B]"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#141414]">
                    <FacebookIcon className="h-4 w-4" />
                  </span>
                  <span>facebook.com/kitchensjo</span>
                  <ExternalLink className="h-3.5 w-3.5 text-[#6B6760]" />
                </a>

                <div className="inline-flex items-center gap-3 text-sm text-[#6B6760]">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#6B6760]">
                    <InstagramIcon className="h-4 w-4" />
                  </span>
                  <span>{t.contact.instagramPending}</span>
                </div>
              </div>

              <p className="mt-6 text-xs font-semibold text-[#8C734B]">{t.contact.hoursLabel}</p>
              <p className="mt-2 text-sm text-[#524E48]">{t.contact.hoursValue}</p>
            </div>
          </div>

          {/* Resilient Location Card (works with zero third-party script failures) */}
          <div className="lg:col-span-6 bg-[#181818] text-[#F7F5F0] border border-[#2E2D2A] rounded-xl p-8 sm:p-10 flex flex-col justify-between min-h-[420px]">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#BFA882]">
                {lang === 'ar' ? 'خريطة المعرض · عمّان' : 'Showroom Location · Amman'}
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold">
                {lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
              </h2>
              <p className="mt-3 text-base text-[#E6E2DA]">
                {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
              </p>
            </div>

            <div className="my-8 border-y border-white/10 py-6 space-y-2 text-sm text-[#A8A9AD]">
              <p>
                {lang === 'ar'
                  ? 'انقر أدناه لفتح الاتجاهات الدقيقة مباشرة عبر خرائط جوجل.'
                  : 'Open direct turn-by-turn directions to our Amman showroom on Google Maps.'}
              </p>
              <p className="tabular-nums text-xs text-[#BFA882]">31.9118° N · 35.9381° E</p>
            </div>

            <a
              href={BUSINESS.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-[#F7F5F0] px-6 py-4 text-sm font-semibold text-[#111111] transition-colors hover:bg-[#BFA882]"
            >
              <MapPin className="h-4 w-4" />
              <span>{t.contact.mapsBtn}</span>
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
