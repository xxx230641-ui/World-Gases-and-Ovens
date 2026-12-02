import { Camera, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export function ShowroomPlaceholder() {
  const { lang, t } = useLanguage();

  return (
    <div className="relative flex min-h-[340px] sm:min-h-[420px] flex-col justify-between border border-[#2E2D2A] bg-[#181818] p-7 sm:p-10 text-[#F7F5F0]">
      <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
        <div className="flex items-center gap-2.5 text-xs text-[#BFA882]">
          <Camera className="h-4 w-4 shrink-0" />
          <span>{t.showroom.kicker}</span>
        </div>
        <span className="text-xs text-[#A8A9AD] tabular-nums">
          {lang === 'ar' ? BUSINESS.addressAr : BUSINESS.addressEn}
        </span>
      </div>

      <div className="my-8 max-w-lg">
        <h3 className="font-display text-xl sm:text-2xl font-medium leading-snug text-[#F7F5F0]">
          {t.showroom.placeholderTitle}
        </h3>
        <p className="mt-3 text-sm leading-relaxed text-[#A8A9AD]">
          {t.showroom.placeholderNote}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
        <span className="text-xs text-[#A8A9AD]">
          {lang === 'ar'
            ? 'عالم الغازات والأفران بلت إن · عمّان'
            : 'World Gases and Ovens Built-in · Amman'}
        </span>
        <a
          href={BUSINESS.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#BFA882]/50 px-4 py-2 text-xs font-medium text-[#BFA882] transition-colors hover:bg-[#BFA882] hover:text-[#111111]"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{t.showroom.visitCta}</span>
        </a>
      </div>
    </div>
  );
}
