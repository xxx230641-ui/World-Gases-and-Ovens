import { Camera, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export function ShowroomPlaceholder() {
  const { lang, t } = useLanguage();

  return (
    <div className="relative flex min-h-[340px] sm:min-h-[420px] flex-col justify-between overflow-hidden rounded-xl border border-[#2E2D2A] bg-[#161616] p-7 sm:p-10 text-[#F7F5F0]">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <circle cx="525" cy="210" r="140" stroke="#BFA882" strokeOpacity="0.13" strokeWidth="0.95" />
        <path d="M-20 335 C 185 235, 395 355, 660 225" stroke="#BFA882" strokeOpacity="0.18" strokeWidth="1.1" />
      </svg>

      <div className="relative z-10 flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5 text-xs text-[#BFA882]">
          <Camera className="h-4 w-4 shrink-0" />
          <span>{t.showroom.kicker}</span>
        </div>
        <span className="text-xs text-[#A8A9AD] tabular-nums">
          {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
        </span>
      </div>

      <div className="relative z-10 my-8 max-w-lg">
        <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug text-[#F7F5F0]">
          {t.showroom.placeholderTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#A8A9AD]">
          {t.showroom.placeholderNote}
        </p>
      </div>

      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <span className="text-xs text-[#A8A9AD]">
          {lang === 'ar'
            ? 'عالم الغازات والأفران بلت إن · عمّان'
            : 'World Gases and Ovens Built-in · Amman'}
        </span>
        <a
          href={BUSINESS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-lg border border-[#BFA882]/50 bg-[#111111]/60 px-4 py-2 text-xs font-medium text-[#BFA882] transition-colors hover:bg-[#BFA882] hover:text-[#111111]"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{t.showroom.visitCta}</span>
        </a>
      </div>
    </div>
  );
}
