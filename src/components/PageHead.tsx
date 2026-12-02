import { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';

interface PageHeadProps {
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
}

export function PageHead({
  titleAr,
  titleEn,
  descriptionAr,
  descriptionEn,
}: PageHeadProps) {
  const { lang } = useLanguage();

  useEffect(() => {
    const title = lang === 'ar' ? titleAr : titleEn;
    const desc = lang === 'ar' ? descriptionAr : descriptionEn;
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', desc);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
  }, [lang, titleAr, titleEn, descriptionAr, descriptionEn]);

  return null;
}
