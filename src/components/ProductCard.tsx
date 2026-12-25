import { Link, useLocation } from 'react-router-dom';
import { ArrowUpLeft, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import type { Product } from '../types/catalog';
import { getBrandLogo } from '../data/brands';
import { useLanguage } from '../context/LanguageContext';
import { buildWhatsAppUrl, formatPrice } from '../utils/catalogLogic';
import { WhatsAppIcon } from './SocialIcons';

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { lang, t, pathFor } = useLanguage();
  const location = useLocation();
  const name = lang === 'ar' ? product.nameAr : product.nameEn;
  const size = lang === 'ar' ? product.sizeAr : product.sizeEn;
  const priceText = formatPrice(product.priceJod, lang);
  const detailUrl = pathFor(`products/${product.id}`);
  const linkState = { from: `${location.pathname}${location.search}` };
  const whatsappUrl = buildWhatsAppUrl(product, lang);
  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;
  const brandLogo = getBrandLogo(product.brand);

  return (
    <motion.article
      initial={{ y: 10 }}
      whileInView={{ y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.3, delay: Math.min((index % 12) * 0.02, 0.12), ease: [0.16, 1, 0.3, 1] }}
      className="group flex flex-col rounded-xl overflow-hidden bg-white border border-[#E6E2DA] transition-transform duration-300 hover:-translate-y-0.5 hover:border-[#BFA882]"
    >
      <Link
        to={detailUrl}
        state={linkState}
        className="relative block aspect-square w-full overflow-hidden bg-white p-4"
      >
        <img
          src={product.image}
          alt={name}
          loading={index < 6 ? 'eager' : 'lazy'}
          decoding={index < 6 ? 'sync' : 'async'}
          referrerPolicy="no-referrer"
          className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col justify-between border-t border-[#E6E2DA] p-5">
        <div>
          <div className="mb-2 flex flex-wrap items-center gap-2 text-xs text-[#6B6760] tracking-wide">
            {brandLogo ? (
              <img
                src={brandLogo}
                alt={product.brand}
                className="h-4 w-auto max-w-[64px] object-contain"
              />
            ) : (
              <span className="font-semibold text-[#141414]">{product.brand}</span>
            )}
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{product.model}</span>
            {product.isSpecialOffer && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-medium text-[#8C734B]">{t.catalog.specialOfferLabel}</span>
              </>
            )}
          </div>

          <Link to={detailUrl} state={linkState} className="block">
            <h3 className="text-base font-semibold leading-snug text-[#141414] transition-colors group-hover:text-[#8C734B] line-clamp-2">
              {name}
            </h3>
          </Link>

          <p className="mt-2 text-xs text-[#6B6760] tabular-nums">
            {size}
            {product.originEn && (
              <>
                <span className="mx-1.5" aria-hidden="true">
                  ·
                </span>
                <span>{lang === 'ar' ? product.originAr : product.originEn}</span>
              </>
            )}
          </p>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#F0ECE4] pt-4">
          <span
            className={`text-sm font-semibold tabular-nums ${
              product.priceJod !== null ? 'text-[#141414]' : 'text-[#6B6760]'
            }`}
          >
            {priceText}
          </span>

          <div className="flex items-center gap-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${t.catalog.inquireWhatsApp}: ${name}`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E6E2DA] text-[#141414] transition-colors hover:border-[#141414] hover:bg-[#141414] hover:text-[#F7F5F0]"
            >
              <WhatsAppIcon className="h-4 w-4" />
            </a>
            <Link
              to={detailUrl}
              state={linkState}
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#141414] border border-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F7F5F0] whitespace-nowrap shrink-0"
            >
              <span>{t.catalog.viewDetails}</span>
              <ArrowIcon className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
