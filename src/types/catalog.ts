export type Language = 'ar' | 'en';

export type CategorySlug =
  | 'ovens'
  | 'cooktops'
  | 'hoods'
  | 'microwaves'
  | 'coolers'
  | 'dishwashers'
  | 'washers'
  | 'refrigerators'
  | 'dryers';

export interface ProductSpec {
  labelAr: string;
  labelEn: string;
  valueAr: string;
  valueEn: string;
}

export interface Product {
  id: string;
  slug: string;
  categoryId: CategorySlug;
  nameAr: string;
  nameEn: string;
  brand: string;
  model: string;
  originAr?: string;
  originEn?: string;
  image: string;
  priceJod: number | null;
  isFeatured?: boolean;
  isSpecialOffer?: boolean;
  sizeAr: string;
  sizeEn: string;
  descriptionAr: string;
  descriptionEn: string;
  specs: ProductSpec[];
}

export interface CategoryMeta {
  id: CategorySlug;
  slug: CategorySlug;
  code: string;
  nameAr: string;
  nameEn: string;
  shortNameAr: string;
  shortNameEn: string;
  taglineAr: string;
  taglineEn: string;
  descriptionAr: string;
  descriptionEn: string;
  editorialHeadingAr: string;
  editorialHeadingEn: string;
  editorialBodyAr: string;
  editorialBodyEn: string;
  heroImage: string | null;
  heroImagePositionClass?: string;
  heroFallbackImage: string | null;
  imageAttribution: string;
}

export interface BrandMeta {
  id: string;
  name: string;
  nameAr: string;
  logo: string;
  originAr?: string;
  originEn?: string;
  summaryAr: string;
  summaryEn: string;
}
