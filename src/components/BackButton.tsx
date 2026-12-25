import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';

interface BackButtonProps {
  onClick: () => void;
  variant?: 'dark' | 'light';
  ariaLabel?: string;
}

export function BackButton({ onClick, variant = 'dark', ariaLabel }: BackButtonProps) {
  const { lang, t } = useLanguage();
  const BackIcon = lang === 'ar' ? ArrowRight : ArrowLeft;
  const label = ariaLabel ?? t.catalog.back;

  const variantClass =
    variant === 'dark'
      ? 'border-[#BFA882]/45 bg-[#181818]/90 text-[#F7F5F0] hover:border-[#BFA882] hover:bg-[#BFA882] hover:text-[#111111] focus-visible:outline-[#BFA882]'
      : 'border-[#D4CEC3] bg-[#F7F5F0] text-[#141414] hover:border-[#141414] hover:bg-[#141414] hover:text-[#F7F5F0] focus-visible:outline-[#141414]';

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      title={label}
      className={`group inline-flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 shrink-0 ${variantClass}`}
    >
      <BackIcon className="h-4 w-4 transition-transform duration-200 group-hover:-translate-x-0.5 rtl:group-hover:translate-x-0.5" />
    </button>
  );
}
