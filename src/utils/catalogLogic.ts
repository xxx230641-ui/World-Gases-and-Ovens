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

export const CATEGORY_PAGE_SIZE = 12;

export interface PaginationResult<T> {
  items: T[];
  totalItems: number;
  totalPages: number;
  currentPage: number;
  loadedUntilPage: number;
  startItemIndex: number;
  endItemIndex: number;
  hasMore: boolean;
  remainingCount: number;
  nextBatchCount: number;
}

export function paginateProducts<T>(
  items: readonly T[],
  page = 1,
  morePages = 0,
  pageSize = CATEGORY_PAGE_SIZE
): PaginationResult<T> {
  const safePageSize = Math.max(1, Math.floor(Number.isFinite(pageSize) ? pageSize : CATEGORY_PAGE_SIZE));
  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / safePageSize));
  const requestedPage = Number.isFinite(page) ? Math.floor(page) : 1;
  const currentPage = Math.min(totalPages, Math.max(1, requestedPage));
  const safeMore = Math.max(0, Number.isFinite(morePages) ? Math.floor(morePages) : 0);
  const loadedUntilPage = Math.min(totalPages, currentPage + safeMore);

  if (totalItems === 0) {
    return {
      items: [],
      totalItems: 0,
      totalPages: 1,
      currentPage: 1,
      loadedUntilPage: 1,
      startItemIndex: 0,
      endItemIndex: 0,
      hasMore: false,
      remainingCount: 0,
      nextBatchCount: 0,
    };
  }

  const startZero = (currentPage - 1) * safePageSize;
  const endZero = Math.min(totalItems, loadedUntilPage * safePageSize);
  const remainingCount = Math.max(0, totalItems - endZero);

  return {
    items: items.slice(startZero, endZero),
    totalItems,
    totalPages,
    currentPage,
    loadedUntilPage,
    startItemIndex: startZero + 1,
    endItemIndex: endZero,
    hasMore: loadedUntilPage < totalPages,
    remainingCount,
    nextBatchCount: Math.min(safePageSize, remainingCount),
  };
}

export type PaginationToken = number | 'ellipsis';

export function getPaginationTokens(totalPages: number, activePage: number): PaginationToken[] {
  const safeTotal = Math.max(1, Math.floor(totalPages));
  const safeActive = Math.min(safeTotal, Math.max(1, Math.floor(activePage)));

  if (safeTotal <= 7) {
    return Array.from({ length: safeTotal }, (_, i) => i + 1);
  }

  const pages = new Set<number>([1, safeTotal, safeActive]);
  if (safeActive <= 3) {
    pages.add(2);
    pages.add(3);
    pages.add(4);
  } else if (safeActive >= safeTotal - 2) {
    pages.add(safeTotal - 1);
    pages.add(safeTotal - 2);
    pages.add(safeTotal - 3);
  } else {
    pages.add(safeActive - 1);
    pages.add(safeActive + 1);
  }

  const sorted = Array.from(pages)
    .filter((p) => p >= 1 && p <= safeTotal)
    .sort((a, b) => a - b);

  const tokens: PaginationToken[] = [];
  for (let i = 0; i < sorted.length; i += 1) {
    if (i > 0 && sorted[i] - sorted[i - 1] > 1) {
      tokens.push('ellipsis');
    }
    tokens.push(sorted[i]);
  }
  return tokens;
}

export interface CategoryQueryState {
  query: string;
  brand: string;
  onlyOffers: boolean;
  sortBy: SortOrder;
  page: number;
  more: number;
}

export function parseCategoryQueryState(params: URLSearchParams): CategoryQueryState {
  const rawSort = params.get('sort');
  const sortBy: SortOrder =
    rawSort === 'price-asc' || rawSort === 'price-desc' ? rawSort : 'featured';
  const rawPage = Number(params.get('page') || '1');
  const rawMore = Number(params.get('more') || '0');

  return {
    query: params.get('q') || '',
    brand: params.get('brand') || 'all',
    onlyOffers: params.get('offers') === '1',
    sortBy,
    page: Number.isFinite(rawPage) && rawPage >= 1 ? Math.floor(rawPage) : 1,
    more: Number.isFinite(rawMore) && rawMore >= 0 ? Math.floor(rawMore) : 0,
  };
}

export function buildCategorySearchParams(state: CategoryQueryState): URLSearchParams {
  const next = new URLSearchParams();
  if (state.query.trim()) {
    next.set('q', state.query);
  }
  if (state.brand && state.brand !== 'all') {
    next.set('brand', state.brand);
  }
  if (state.onlyOffers) {
    next.set('offers', '1');
  }
  if (state.sortBy !== 'featured') {
    next.set('sort', state.sortBy);
  }
  if (state.page > 1) {
    next.set('page', String(state.page));
  }
  if (state.more > 0) {
    next.set('more', String(state.more));
  }
  return next;
}

export function computeProgressivePageState(
  currentPage: number,
  targetPage: number,
  totalPages: number
): { page: number; more: number } {
  const safeTotal = Math.max(1, Math.floor(Number.isFinite(totalPages) ? totalPages : 1));
  const safeStart = Math.min(safeTotal, Math.max(1, Math.floor(Number.isFinite(currentPage) ? currentPage : 1)));
  const safeTarget = Math.min(safeTotal, Math.max(1, Math.floor(Number.isFinite(targetPage) ? targetPage : 1)));

  if (safeTarget >= safeStart) {
    return {
      page: safeStart,
      more: safeTarget - safeStart,
    };
  }

  return {
    page: safeTarget,
    more: 0,
  };
}
