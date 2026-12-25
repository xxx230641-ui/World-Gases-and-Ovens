import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

export function NotFoundPage() {
  const { lang, t, pathFor } = useLanguage();

  return (
    <section className="min-h-[75vh] bg-[#F7F5F0] flex flex-col items-center justify-center px-4 text-center pt-24">
      <p className="text-xs font-semibold tracking-wider text-[#8C734B] tabular-nums">404</p>
      <h1 className="mt-3 font-display text-3xl sm:text-4xl font-semibold text-[#141414]">
        {lang === 'ar' ? 'الصفحة غير موجودة' : 'Page Not Found'}
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#6B6760]">
        {lang === 'ar'
          ? 'يمكنك العودة إلى الصفحة الرئيسية أو استكشاف أقسام أجهزة المطبخ المدمجة.'
          : 'Return to the homepage or explore our built-in kitchen appliance collections.'}
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link
          to={pathFor('')}
          className="rounded-lg bg-[#141414] px-6 py-3 text-sm font-semibold text-[#F7F5F0] transition-colors hover:bg-[#8C734B]"
        >
          {t.nav.home}
        </Link>
        <Link
          to={pathFor('products')}
          className="rounded-lg border border-[#141414] px-6 py-3 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0]"
        >
          {t.nav.products}
        </Link>
      </div>
    </section>
  );
}
