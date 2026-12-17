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

  if (variant === 'hero') {
    return (
      <div className="relative h-full w-full bg-[#111111] overflow-hidden flex items-center justify-center">
        <svg
          aria-hidden="true"
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 1200 520"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <path
            d="M-40 375 C 280 220, 660 420, 1240 205"
            stroke="#BFA882"
            strokeOpacity="0.2"
            strokeWidth="1.1"
          />
          <circle cx="600" cy="235" r="180" stroke="#BFA882" strokeOpacity="0.12" strokeWidth="0.95" />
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
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 360 270"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        {category.id === 'hoods' && (
          <path
            d="M148 40 h64 v36 l64 48 H84 l64 -48 Z"
            stroke="#BFA882"
            strokeOpacity="0.22"
            strokeWidth="1"
          />
        )}
        {(category.id === 'coolers' || category.id === 'refrigerators') && (
          <polygon
            points="180,56 226,102 180,148 134,102"
            stroke="#BFA882"
            strokeOpacity="0.2"
            strokeWidth="1"
          />
        )}
        {(category.id === 'dishwashers' || category.id === 'washers' || category.id === 'dryers') && (
          <circle cx="180" cy="106" r="52" stroke="#BFA882" strokeOpacity="0.2" strokeWidth="1" />
        )}

        <path
          d="M-20 192 C 95 130, 220 218, 380 140"
          stroke="#BFA882"
          strokeOpacity="0.2"
          strokeWidth="1"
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
