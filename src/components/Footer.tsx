import { Link } from 'react-router-dom';
import { MapPin, Phone } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { CATEGORIES } from '../data/categories';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl } from '../utils/catalogLogic';
import { FacebookIcon, InstagramIcon, WhatsAppIcon } from './SocialIcons';

export function Footer() {
  const { lang, t, pathFor } = useLanguage();
  const whatsappUrl = buildWhatsAppUrl(undefined, lang);

  return (
    <footer className="bg-[#111111] text-[#E6E2DA] border-t border-white/10">
      <div className="mx-auto max-w-7xl px-4 sm:px-8 py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <Link to={pathFor('')} className="inline-flex items-center gap-3">
              <img
                src={BUSINESS.logos.mark}
                alt={lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
                className="h-10 w-10 rounded-full bg-white p-0.5 object-cover"
              />
              <span className="font-display text-lg font-semibold text-[#F7F5F0]">
                {lang === 'ar' ? BUSINESS.nameAr : BUSINESS.nameEn}
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-[#A8A9AD]">{t.footer.tagline}</p>

            {/* Official Social Brand Icons with Balanced Proportions */}
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t.contact.whatsappBtn}
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#181818] text-[#E6E2DA] hover:border-[#BFA882] hover:text-[#BFA882] transition-colors"
              >
                <WhatsAppIcon className="h-4 w-4" />
              </a>
              <a
                href={BUSINESS.facebookUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook · @kitchensjo"
                className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#181818] text-[#E6E2DA] hover:border-[#BFA882] hover:text-[#BFA882] transition-colors"
              >
                <FacebookIcon className="h-4 w-4" />
              </a>
              <span
                title={t.contact.instagramPending}
                aria-label={t.contact.instagramPending}
                className="inline-flex h-10 items-center gap-2 rounded-lg border border-white/10 bg-[#161616] px-3 text-[11px] text-[#A8A9AD]"
              >
                <InstagramIcon className="h-4 w-4 shrink-0" />
                <span>{lang === 'ar' ? 'قريباً' : 'Soon'}</span>
              </span>
            </div>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#BFA882]">
              {t.footer.navTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <Link to={pathFor('')} className="hover:text-[#F7F5F0] transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to={pathFor('brands')} className="hover:text-[#F7F5F0] transition-colors">
                  {t.nav.brands}
                </Link>
              </li>
              <li>
                <Link to={pathFor('about')} className="hover:text-[#F7F5F0] transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to={pathFor('contact')} className="hover:text-[#F7F5F0] transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#BFA882]">
              {t.footer.collectionsTitle}
            </h3>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-sm">
              {CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={pathFor(`categories/${cat.slug}`)}
                    className="hover:text-[#F7F5F0] transition-colors"
                  >
                    {lang === 'ar' ? cat.nameAr : cat.nameEn}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-wider text-[#BFA882]">
              {t.footer.contactTitle}
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={BUSINESS.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 hover:text-[#BFA882] transition-colors"
                >
                  <MapPin className="mt-0.5 h-4 w-4 text-[#BFA882] shrink-0" />
                  <span>{lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.phonePrimaryHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 tabular-nums hover:text-[#BFA882] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#BFA882] shrink-0" />
                  <span>{BUSINESS.phonePrimary}</span>
                </a>
              </li>
              <li>
                <a
                  href={BUSINESS.phoneSecondaryHref}
                  dir="ltr"
                  className="inline-flex items-center gap-2.5 tabular-nums hover:text-[#BFA882] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#BFA882] shrink-0" />
                  <span>{BUSINESS.phoneSecondary}</span>
                </a>
              </li>
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#BFA882] hover:text-[#F7F5F0] transition-colors"
                >
                  <WhatsAppIcon className="h-4 w-4 shrink-0" />
                  <span>{t.contact.whatsappBtn}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A8A9AD] sm:flex-row sm:items-center">
          <p>{t.footer.rights}</p>
          <p className="tabular-nums">
            {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
          </p>
        </div>
      </div>
    </footer>
  );
}
