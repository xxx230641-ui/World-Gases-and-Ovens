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
      <div className="relative h-full w-full bg-[#151515] overflow-hidden flex items-center justify-center">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(191,168,130,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(191,168,130,0.18) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="relative z-10 flex flex-col items-center text-center px-6 opacity-40">
          <ImageIcon className="h-10 w-10 text-[#BFA882]" />
          <p className="mt-3 text-xs tracking-wider text-[#BFA882] tabular-nums">
            {category.code} · {t.collections.placeholderLabel}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#161616] flex flex-col justify-between p-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(191,168,130,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(191,168,130,0.22) 1px, transparent 1px)',
          backgroundSize: '32px 32px',
        }}
      />
      <div className="relative z-10 flex items-center justify-between text-[11px] text-[#BFA882] tabular-nums">
        <span>{category.code}</span>
        <ImageIcon className="h-4 w-4 text-[#BFA882]/80" />
      </div>
      <div className="relative z-10 border-t border-white/10 pt-3">
        <p className="text-[11px] text-[#A8A9AD]">{t.collections.placeholderLabel}</p>
        <p className="mt-0.5 text-sm font-medium text-[#E6E2DA] truncate">{title}</p>
      </div>
    </div>
  );
}
