import { useId } from 'react';
import { Camera, MapPin } from 'lucide-react';
import { BUSINESS } from '../data/business';
import { useLanguage } from '../context/LanguageContext';

export function ShowroomPlaceholder() {
  const { lang, t } = useLanguage();
  const uid = useId().replace(/:/g, '');

  return (
    <div className="relative flex min-h-[340px] sm:min-h-[420px] flex-col justify-between overflow-hidden border border-[#2E2D2A] bg-[#161616] p-7 sm:p-10 text-[#F7F5F0]">
      {/* Translucent champagne lighting + fine blueprint vectors */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-16 -end-16 h-64 w-64 rounded-full blur-3xl animate-bg-pulse"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.22) 0%, rgba(140,115,75,0.06) 60%, transparent 80%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-20 -start-16 h-56 w-56 rounded-full blur-3xl animate-bg-float"
        style={{
          background: 'radial-gradient(circle, rgba(229,211,179,0.12) 0%, transparent 75%)',
        }}
      />
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
        viewBox="0 0 640 420"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`sr-${uid}`} width="36" height="36" patternUnits="userSpaceOnUse">
            <path d="M36 0 H0 V36" stroke="#BFA882" strokeOpacity="0.09" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="1" fill="#E5D3B3" fillOpacity="0.16" />
          </pattern>
        </defs>
        <rect width="640" height="420" fill={`url(#sr-${uid})`} />
        <g className="animate-bg-spin" style={{ transformOrigin: '520px 210px' }}>
          <circle cx="520" cy="210" r="150" stroke="#BFA882" strokeOpacity="0.2" strokeWidth="1" />
          <circle
            cx="520"
            cy="210"
            r="100"
            stroke="#E5D3B3"
            strokeOpacity="0.22"
            strokeWidth="0.9"
            strokeDasharray="4 7"
          />
          <polygon
            points="520,126 604,210 520,294 436,210"
            stroke="#BFA882"
            strokeOpacity="0.18"
            strokeWidth="0.9"
          />
        </g>
        <path d="M-20 330 C 180 220, 390 360, 660 220" stroke="#BFA882" strokeOpacity="0.26" strokeWidth="1.3" />
        <path d="M-20 352 C 190 242, 400 382, 660 242" stroke="#E5D3B3" strokeOpacity="0.13" strokeWidth="0.8" />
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
          className="inline-flex items-center gap-2 border border-[#BFA882]/50 bg-[#111111]/60 px-4 py-2 text-xs font-medium text-[#BFA882] transition-colors hover:bg-[#BFA882] hover:text-[#111111]"
        >
          <MapPin className="h-3.5 w-3.5" />
          <span>{t.showroom.visitCta}</span>
        </a>
      </div>
    </div>
  );
}
