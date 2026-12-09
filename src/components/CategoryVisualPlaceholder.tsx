import { useId } from 'react';
import { ImageIcon } from 'lucide-react';
import type { CategoryMeta } from '../types/catalog';
import { useLanguage } from '../context/LanguageContext';

interface CategoryVisualPlaceholderProps {
  category: CategoryMeta;
  variant?: 'card' | 'hero';
}

export function CategoryVisualPlaceholder({
  category,
  variant = 'card',
}: CategoryVisualPlaceholderProps) {
  const { lang, t } = useLanguage();
  const title = lang === 'ar' ? category.nameAr : category.nameEn;
  const uid = useId().replace(/:/g, '');

  if (variant === 'hero') {
    return (
      <div className="relative h-full w-full bg-[#111111] overflow-hidden flex items-center justify-center">
        {/* Warm Radial Ambient Depth */}
        <div
          aria-hidden="true"
          className="absolute -top-20 end-[10%] h-[360px] w-[360px] rounded-full blur-3xl animate-bg-pulse"
          style={{
            background:
              'radial-gradient(circle, rgba(191,168,130,0.22) 0%, rgba(140,115,75,0.08) 55%, transparent 76%)',
          }}
        />
        <div
          aria-hidden="true"
          className="absolute -bottom-24 start-[14%] h-[300px] w-[300px] rounded-full blur-3xl animate-bg-float"
          style={{
            background: 'radial-gradient(circle, rgba(229,211,179,0.12) 0%, transparent 72%)',
          }}
        />

        {/* Geometric Architectural Artwork */}
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <pattern id={`cvp-hero-${uid}`} width="48" height="48" patternUnits="userSpaceOnUse">
              <path
                d="M48 0 H0 V48"
                stroke="#BFA882"
                strokeOpacity="0.1"
                strokeWidth="0.8"
              />
              <circle cx="24" cy="24" r="1" fill="#BFA882" fillOpacity="0.18" />
            </pattern>
          </defs>
          <rect width="1200" height="520" fill={`url(#cvp-hero-${uid})`} />

          {/* Flowing Curved Ribbons */}
          <path
            d="M-40 380 C 260 220, 620 440, 1240 200"
            stroke="#BFA882"
            strokeOpacity="0.28"
            strokeWidth="1.4"
          />
          <path
            d="M-40 415 C 280 255, 640 475, 1240 235"
            stroke="#E5D3B3"
            strokeOpacity="0.14"
            strokeWidth="0.9"
            strokeDasharray="6 8"
          />

          {/* Orbital Concentric Rings & Faceted Octagonal Star */}
          <g className="animate-bg-spin" style={{ transformOrigin: '600px 230px' }}>
            <circle cx="600" cy="230" r="196" stroke="#BFA882" strokeOpacity="0.2" strokeWidth="1.1" />
            <circle
              cx="600"
              cy="230"
              r="146"
              stroke="#E5D3B3"
              strokeOpacity="0.2"
              strokeWidth="1"
              strokeDasharray="4 10"
            />
          </g>
          <g className="animate-bg-spin-reverse" style={{ transformOrigin: '600px 230px' }}>
            <polygon
              points="600,110 720,230 600,350 480,230"
              stroke="#BFA882"
              strokeOpacity="0.26"
              strokeWidth="1.1"
            />
            <rect
              x="515"
              y="145"
              width="170"
              height="170"
              stroke="#E5D3B3"
              strokeOpacity="0.14"
              strokeWidth="0.9"
            />
          </g>
        </svg>

        <div className="relative z-10 flex flex-col items-center text-center px-6 opacity-75">
          <ImageIcon className="h-9 w-9 text-[#BFA882]" />
          <p className="mt-3 text-xs tracking-wider text-[#BFA882] tabular-nums">
            {category.code} · {t.collections.placeholderLabel}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#141414] flex flex-col justify-between p-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute -top-10 -end-10 h-36 w-36 rounded-full blur-2xl"
        style={{
          background:
            'radial-gradient(circle, rgba(191,168,130,0.28) 0%, rgba(140,115,75,0.08) 60%, transparent 80%)',
        }}
      />
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 360 270"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <defs>
          <pattern id={`cvp-card-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
            <circle cx="12" cy="12" r="1" fill="#BFA882" fillOpacity="0.18" />
          </pattern>
        </defs>
        <rect width="360" height="270" fill={`url(#cvp-card-${uid})`} />

        {/* Category-specific geometric silhouette */}
        {category.id === 'hoods' && (
          <path
            d="M148 36 h64 v38 l68 52 H80 l68 -52 Z M104 140 h152"
            stroke="#BFA882"
            strokeOpacity="0.34"
            strokeWidth="1.2"
          />
        )}
        {(category.id === 'coolers' || category.id === 'refrigerators') && (
          <>
            <polygon
              points="180,48 232,100 180,152 128,100"
              stroke="#BFA882"
              strokeOpacity="0.32"
              strokeWidth="1.2"
            />
            <polygon
              points="180,68 212,100 180,132 148,100"
              stroke="#E5D3B3"
              strokeOpacity="0.22"
              strokeWidth="0.9"
            />
          </>
        )}
        {(category.id === 'dishwashers' || category.id === 'washers') && (
          <>
            <circle cx="180" cy="106" r="56" stroke="#BFA882" strokeOpacity="0.3" strokeWidth="1.2" />
            <circle
              cx="180"
              cy="106"
              r="36"
              stroke="#E5D3B3"
              strokeOpacity="0.24"
              strokeWidth="1"
              strokeDasharray="6 6"
            />
          </>
        )}

        {/* Dual Flowing Curve Motif */}
        <path
          d="M-20 190 C 90 120, 220 220, 380 135"
          stroke="#BFA882"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
        <path
          d="M-20 206 C 95 136, 225 236, 380 151"
          stroke="#E5D3B3"
          strokeOpacity="0.16"
          strokeWidth="0.8"
        />
      </svg>

      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#BFA882] tabular-nums">
        <span>{category.code}</span>
        <ImageIcon className="h-4 w-4 text-[#BFA882]/85" />
      </div>
      <div className="relative z-10 border-t border-white/15 pt-3">
        <p className="text-[11px] text-[#A8A9AD]">{t.collections.placeholderLabel}</p>
        <p className="mt-0.5 text-sm font-medium text-[#E6E2DA] truncate">{title}</p>
      </div>
    </div>
  );
}
