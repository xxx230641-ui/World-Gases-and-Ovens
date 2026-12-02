import type { CategorySlug, Language, Product } from '../types/catalog';
import { BUSINESS } from '../data/business';

export type SortOrder = 'featured' | 'price-asc' | 'price-desc';

export interface ProductFilterOptions {
  categoryId?: CategorySlug | 'all';
  brand?: string;
  query?: string;
  onlySpecialOffers?: boolean;
  sortBy?: SortOrder;
}

export function parsePriceJod(raw: string | number | null | undefined): number | null {
  if (typeof raw === 'number') {
    return Number.isFinite(raw) && raw > 0 ? raw : null;
  }
  if (!raw) return null;
  const match = String(raw).match(/(\d+(?:\.\d+)?)/);
  if (!match) return null;
  const num = Number(match[1]);
  return Number.isFinite(num) && num > 0 ? num : null;
}

export function formatPrice(priceJod: number | null, lang: Language): string {
  if (priceJod === null) {
    return lang === 'ar' ? 'السعر عند الاستفسار' : 'Price Upon Inquiry';
  }
  return lang === 'ar' ? `${priceJod} د.أ` : `${priceJod} JOD`;
}

export function filterProducts(
  products: readonly Product[],
  options: ProductFilterOptions = {}
): Product[] {
  const {
    categoryId = 'all',
    brand = 'all',
    query = '',
    onlySpecialOffers = false,
    sortBy = 'featured',
  } = options;

  const normalizedQuery = query.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (categoryId !== 'all' && product.categoryId !== categoryId) {
      return false;
    }
    if (brand !== 'all' && product.brand.toLowerCase() !== brand.toLowerCase()) {
      return false;
    }
    if (onlySpecialOffers && !product.isSpecialOffer) {
      return false;
    }
    if (normalizedQuery) {
      const haystack = [
        product.id,
        product.nameAr,
        product.nameEn,
        product.brand,
        product.model,
        product.sizeAr,
        product.sizeEn,
        product.descriptionAr,
        product.descriptionEn,
      ]
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(normalizedQuery)) {
        return false;
      }
    }
    return true;
  });

  if (sortBy === 'featured') {
    return [...filtered].sort((a, b) => {
      const aScore = (a.isFeatured ? 2 : 0) + (a.isSpecialOffer ? 1 : 0);
      const bScore = (b.isFeatured ? 2 : 0) + (b.isSpecialOffer ? 1 : 0);
      return bScore - aScore;
    });
  }

  return [...filtered].sort((a, b) => {
    if (a.priceJod === null && b.priceJod === null) return 0;
    if (a.priceJod === null) return 1;
    if (b.priceJod === null) return -1;
    return sortBy === 'price-asc' ? a.priceJod - b.priceJod : b.priceJod - a.priceJod;
  });
}

export function getRelatedProducts(
  products: readonly Product[],
  current: Product,
  limit = 4
): Product[] {
  const sameCategory = products.filter(
    (p) => p.categoryId === current.categoryId && p.id !== current.id
  );
  const scored = sameCategory.map((p) => ({
    product: p,
    score:
      (p.brand === current.brand ? 3 : 0) +
      (p.priceJod !== null ? 1 : 0) +
      (p.isFeatured ? 1 : 0),
  }));
  scored.sort((a, b) => b.score - a.score);
  return scored.slice(0, limit).map((item) => item.product);
}

export function getUniqueBrands(
  products: readonly Product[],
  categoryId?: CategorySlug | 'all'
): string[] {
  const scoped =
    categoryId && categoryId !== 'all'
      ? products.filter((p) => p.categoryId === categoryId)
      : products;
  return Array.from(new Set(scoped.map((p) => p.brand))).sort((a, b) =>
    a.localeCompare(b)
  );
}

export function buildWhatsAppUrl(
  product?: Pick<Product, 'nameAr' | 'nameEn' | 'model' | 'brand'>,
  lang: Language = 'ar'
): string {
  let message: string;
  if (!product) {
    message =
      lang === 'ar'
        ? 'مرحباً، أود الاستفسار عن أجهزة المطبخ المدمجة المتوفرة لديكم في معرض عمّان.'
        : 'Hello, I would like to inquire about the built-in kitchen appliances available at your Amman showroom.';
  } else if (lang === 'ar') {
    message = `مرحباً، أود الاستفسار عن المنتج ${product.nameAr} (العلامة: ${product.brand} · الموديل: ${product.model}). هل يمكن تزويدي بالمزيد من التفاصيل؟`;
  } else {
    message = `Hello, I would like to inquire about ${product.nameEn} (Brand: ${product.brand} · Model: ${product.model}). Could you share more details?`;
  }
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function buildCategoryWhatsAppUrl(categoryName: string, lang: Language = 'ar'): string {
  const message =
    lang === 'ar'
      ? `مرحباً، أود الاستفسار عن الموديلات المتوفرة لديكم في قسم ${categoryName} في معرض عمّان.`
      : `Hello, I would like to inquire about currently available models in the ${categoryName} collection at your Amman showroom.`;
  return `${BUSINESS.whatsappBaseUrl}?text=${encodeURIComponent(message)}`;
}

export function localizedPath(lang: Language, subpath = ''): string {
  const clean = subpath.replace(/^\/+/, '');
  return clean ? `/${lang}/${clean}` : `/${lang}`;
}
