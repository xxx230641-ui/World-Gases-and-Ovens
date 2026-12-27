import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCategorySearchParams,
  buildCategoryWhatsAppUrl,
  buildWhatsAppUrl,
  CATEGORY_PAGE_SIZE,
  computeProgressivePageState,
  filterProducts,
  formatPrice,
  getPaginationTokens,
  getRelatedProducts,
  getUniqueBrands,
  localizedPath,
  paginateProducts,
  parseCategoryQueryState,
  parsePriceJod,
} from './catalogLogic';
import { PRODUCTS } from '../data/catalog';
import { CATEGORIES } from '../data/categories';
import type { Product } from '../types/catalog';

const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 'oven-1',
    slug: 'oven-1',
    categoryId: 'ovens',
    nameAr: 'فرن بلت ان كهرباء إيلبا',
    nameEn: 'ELBA Built-in Electric Oven',
    brand: 'ELBA',
    model: 'ELIO 910',
    image: '/images/ovens/a.jpg',
    priceJod: 735,
    isFeatured: true,
    isSpecialOffer: false,
    sizeAr: '90 سم',
    sizeEn: '90 cm',
    descriptionAr: 'فرن كهربائي مع شاشة ديجيتال',
    descriptionEn: 'Electric oven with digital screen',
    specs: [],
  },
  {
    id: 'oven-2',
    slug: 'oven-2',
    categoryId: 'ovens',
    nameAr: 'فرن بلت ان كونتي',
    nameEn: 'CONTI Built-in Oven',
    brand: 'CONTI',
    model: 'OGK 9101 IX',
    image: '/images/ovens/b.jpg',
    priceJod: 545,
    isFeatured: false,
    isSpecialOffer: false,
    sizeAr: '90 سم',
    sizeEn: '90 cm',
    descriptionAr: 'فرن بلت ان غاز',
    descriptionEn: 'Built-in gas oven',
    specs: [],
  },
  {
    id: 'hob-1',
    slug: 'hob-1',
    categoryId: 'cooktops',
    nameAr: 'غاز بلت ان ايطالي',
    nameEn: 'Italian Built-in Gas Hob',
    brand: 'Italian Built-in',
    model: 'COOKTOPS-6',
    image: '/images/cooktops/c.jpg',
    priceJod: 99,
    isFeatured: false,
    isSpecialOffer: true,
    sizeAr: '90 سم',
    sizeEn: '90 cm',
    descriptionAr: 'عرض خاص',
    descriptionEn: 'Special offer',
    specs: [],
  },
  {
    id: 'hob-2',
    slug: 'hob-2',
    categoryId: 'cooktops',
    nameAr: 'موقد طهي بلت ان كونتي',
    nameEn: 'Conti Built-in Hob',
    brand: 'CONTI',
    model: 'COOKTOPS-4',
    image: '/images/cooktops/d.jpg',
    priceJod: null,
    isFeatured: false,
    isSpecialOffer: false,
    sizeAr: '90 سم',
    sizeEn: '90 cm',
    descriptionAr: '5 عيون مناصب سكب',
    descriptionEn: '5 burners cast iron',
    specs: [],
  },
];

test('parsePriceJod parses Arabic and English strings and handles empty values', () => {
  assert.equal(parsePriceJod('620 دينار'), 620);
  assert.equal(parsePriceJod('735 JD'), 735);
  assert.equal(parsePriceJod(''), null);
  assert.equal(parsePriceJod(null), null);
});

test('filterProducts isolates categories and searches model/brand accurately', () => {
  const ovens = filterProducts(SAMPLE_PRODUCTS, { categoryId: 'ovens' });
  assert.equal(ovens.length, 2);
  assert.ok(ovens.every((p) => p.categoryId === 'ovens'));

  const searchModel = filterProducts(SAMPLE_PRODUCTS, { query: 'ELIO 910' });
  assert.equal(searchModel.length, 1);
  assert.equal(searchModel[0].id, 'oven-1');

  const offers = filterProducts(SAMPLE_PRODUCTS, { onlySpecialOffers: true });
  assert.equal(offers.length, 1);
  assert.equal(offers[0].id, 'hob-1');
});

test('filterProducts price sorting places null prices at the end', () => {
  const asc = filterProducts(SAMPLE_PRODUCTS, { sortBy: 'price-asc' });
  assert.deepEqual(
    asc.map((p) => p.id),
    ['hob-1', 'oven-2', 'oven-1', 'hob-2']
  );

  const desc = filterProducts(SAMPLE_PRODUCTS, { sortBy: 'price-desc' });
  assert.deepEqual(
    desc.map((p) => p.id),
    ['oven-1', 'oven-2', 'hob-1', 'hob-2']
  );
});

test('getRelatedProducts returns only items from same category excluding current', () => {
  const related = getRelatedProducts(SAMPLE_PRODUCTS, SAMPLE_PRODUCTS[0], 4);
  assert.equal(related.length, 1);
  assert.equal(related[0].id, 'oven-2');
});

test('getUniqueBrands returns sorted unique brands scoped by category', () => {
  assert.deepEqual(getUniqueBrands(SAMPLE_PRODUCTS, 'ovens'), ['CONTI', 'ELBA']);
});

test('buildWhatsAppUrl and buildCategoryWhatsAppUrl encode inquiry messages accurately', () => {
  const arUrl = buildWhatsAppUrl(SAMPLE_PRODUCTS[0], 'ar');
  assert.ok(arUrl.startsWith('https://wa.me/962795155953?text='));
  assert.ok(decodeURIComponent(arUrl).includes('ELIO 910'));
  assert.ok(decodeURIComponent(arUrl).includes('فرن بلت ان كهرباء إيلبا'));

  const enUrl = buildWhatsAppUrl(SAMPLE_PRODUCTS[0], 'en');
  assert.ok(decodeURIComponent(enUrl).includes('ELBA Built-in Electric Oven'));

  const catUrl = buildCategoryWhatsAppUrl('Kitchen & Island Hoods', 'en');
  assert.ok(decodeURIComponent(catUrl).includes('Kitchen & Island Hoods'));
});

test('formatPrice and localizedPath format cleanly', () => {
  assert.equal(formatPrice(620, 'ar'), '620 د.أ');
  assert.equal(formatPrice(null, 'ar'), 'السعر عند الاستفسار');
  assert.equal(formatPrice(null, 'en'), 'Price Upon Inquiry');
  assert.equal(localizedPath('ar', 'categories/ovens'), '/ar/categories/ovens');
  assert.equal(localizedPath('en'), '/en');
});

test('microwaves catalog contains exactly the 27 new verified microwave products', () => {
  const microwaves = PRODUCTS.filter((p) => p.categoryId === 'microwaves');
  assert.equal(microwaves.length, 27);
  assert.ok(microwaves.every((p) => p.id.startsWith('mw-')));
  assert.ok(microwaves.every((p) => p.image.startsWith('/assets/aistudio/') && p.image.endsWith('.jpg')));
  assert.equal(
    microwaves.some((p) => p.id.startsWith('microwaves-') || p.image.includes('/images/microwaves/')),
    false
  );

  const lg = microwaves.find((p) => p.id === 'mw-04');
  assert.ok(lg);
  assert.equal(lg.brand, 'LG');
  assert.equal(lg.priceJod, null);

  const startingOffer = microwaves.find((p) => p.id === 'mw-05');
  assert.ok(startingOffer);
  assert.equal(startingOffer.priceJod, 99);
  assert.equal(startingOffer.isSpecialOffer, true);

  const conti44 = microwaves.find((p) => p.id === 'mw-08');
  assert.ok(conti44);
  assert.equal(conti44.brand, 'CONTI');
  assert.equal(conti44.priceJod, 399);

  const elba38 = microwaves.find((p) => p.id === 'mw-12');
  assert.ok(elba38);
  assert.equal(elba38.brand, 'ELBA');
  assert.equal(elba38.priceJod, 375);

  // Ensure non-microwave categories remain intact
  assert.equal(CATEGORIES.length, 9);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'ovens').length, 47);
  assert.ok(PRODUCTS.filter((p) => p.categoryId === 'cooktops').length > 0);
});

test('ovens catalog contains exactly the 47 new verified built-in oven products', () => {
  const ovens = PRODUCTS.filter((p) => p.categoryId === 'ovens');
  assert.equal(ovens.length, 47);
  assert.ok(ovens.every((p) => /^ov-\d{2}$/.test(p.id)));
  assert.ok(ovens.every((p) => p.image.startsWith('/assets/aistudio/') && p.image.endsWith('.jpg')));
  assert.equal(
    ovens.some(
      (p) =>
        p.id.startsWith('ovens-') ||
        p.image.includes('/images/ovens/')
    ),
    false
  );

  const lof = ovens.find((p) => p.id === 'ov-23');
  assert.ok(lof);
  assert.equal(lof.brand, 'LOFRATELLI');
  assert.equal(lof.priceJod, 475);

  const elbaTop = ovens.find((p) => p.id === 'ov-44');
  assert.ok(elbaTop);
  assert.equal(elbaTop.brand, 'ELBA');
  assert.equal(elbaTop.priceJod, 999);
  assert.equal(elbaTop.isFeatured, true);

  const qalbKabir = ovens.find((p) => p.id === 'ov-35');
  assert.ok(qalbKabir);
  assert.equal(qalbKabir.brand, 'ELBA');
  assert.equal(qalbKabir.priceJod, 799);

  const contiFeatured = ovens.find((p) => p.id === 'ov-06');
  assert.ok(contiFeatured);
  assert.equal(contiFeatured.brand, 'CONTI');
  assert.equal(contiFeatured.priceJod, 750);
  assert.equal(contiFeatured.isFeatured, true);

  const aristonSilver = ovens.find((p) => p.id === 'ov-15');
  assert.ok(aristonSilver);
  assert.equal(aristonSilver.brand, 'ARISTON');
  assert.equal(aristonSilver.priceJod, 440);
});

test('cooktops catalog contains exactly the 70 new verified built-in cooktop products', () => {
  const cooktops = PRODUCTS.filter((p) => p.categoryId === 'cooktops');
  assert.equal(cooktops.length, 70);
  assert.ok(cooktops.every((p) => /^ct-\d{2}$/.test(p.id)));
  assert.ok(cooktops.every((p) => p.image.startsWith('/assets/aistudio/') && p.image.endsWith('.jpg')));
  assert.equal(
    cooktops.some(
      (p) =>
        p.id.startsWith('cooktops-') ||
        p.image.includes('/images/cooktops/')
    ),
    false
  );

  assert.equal(PRODUCTS.length, 266);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'ovens').length, 47);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'hoods').length, 35);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'microwaves').length, 27);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'coolers').length, 4);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'dryers').length, 11);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'refrigerators').length, 72);

  const ceramicAtec = cooktops.find((p) => p.id === 'ct-05');
  assert.ok(ceramicAtec);
  assert.equal(ceramicAtec.brand, 'A-TEC');
  assert.equal(ceramicAtec.priceJod, 375);

  const elbaFeatured = cooktops.find((p) => p.id === 'ct-09');
  assert.ok(elbaFeatured);
  assert.equal(elbaFeatured.brand, 'ELBA');
  assert.equal(elbaFeatured.priceJod, 399);
  assert.equal(elbaFeatured.isFeatured, true);

  const atecHybrid = cooktops.find((p) => p.id === 'ct-45');
  assert.ok(atecHybrid);
  assert.equal(atecHybrid.brand, 'A-TEC');
  assert.equal(atecHybrid.priceJod, 255);

  const elbaCeramicTop = cooktops.find((p) => p.id === 'ct-48');
  assert.ok(elbaCeramicTop);
  assert.equal(elbaCeramicTop.brand, 'ELBA');
  assert.equal(elbaCeramicTop.priceJod, 475);
  assert.equal(elbaCeramicTop.isFeatured, true);

  const thomson60 = cooktops.find((p) => p.id === 'ct-64');
  assert.ok(thomson60);
  assert.equal(thomson60.brand, 'THOMSON');
  assert.equal(thomson60.sizeAr, '60 سم');
  assert.equal(thomson60.priceJod, 145);
  assert.equal(thomson60.originEn, 'Made in Italy');

  const atecLast = cooktops.find((p) => p.id === 'ct-70');
  assert.ok(atecLast);
  assert.equal(atecLast.brand, 'A-TEC');
  assert.equal(atecLast.priceJod, 169);
});

test('paginateProducts slices 12 items per page, supports progressive Load More, and clamps bounds', () => {
  const cooktops = PRODUCTS.filter((p) => p.categoryId === 'cooktops');
  assert.equal(CATEGORY_PAGE_SIZE, 12);

  // Page 1 initial load -> 12 items out of 70 across 6 pages
  const p1 = paginateProducts(cooktops, 1, 0);
  assert.equal(p1.items.length, 12);
  assert.equal(p1.totalItems, 70);
  assert.equal(p1.totalPages, 6);
  assert.equal(p1.currentPage, 1);
  assert.equal(p1.loadedUntilPage, 1);
  assert.equal(p1.startItemIndex, 1);
  assert.equal(p1.endItemIndex, 12);
  assert.equal(p1.hasMore, true);
  assert.equal(p1.remainingCount, 58);
  assert.equal(p1.nextBatchCount, 12);

  // Click Load More once from Page 1 -> 24 items (1..24)
  const p1More = paginateProducts(cooktops, 1, 1);
  assert.equal(p1More.items.length, 24);
  assert.equal(p1More.currentPage, 1);
  assert.equal(p1More.loadedUntilPage, 2);
  assert.equal(p1More.startItemIndex, 1);
  assert.equal(p1More.endItemIndex, 24);
  assert.equal(p1More.remainingCount, 46);

  // Last page (Page 6) -> 10 remaining items (61..70)
  const p6 = paginateProducts(cooktops, 6, 0);
  assert.equal(p6.items.length, 10);
  assert.equal(p6.startItemIndex, 61);
  assert.equal(p6.endItemIndex, 70);
  assert.equal(p6.hasMore, false);
  assert.equal(p6.remainingCount, 0);
  assert.equal(p6.nextBatchCount, 0);

  // Out-of-range page clamps safely
  const clamped = paginateProducts(cooktops, 99, 5);
  assert.equal(clamped.currentPage, 6);
  assert.equal(clamped.loadedUntilPage, 6);
  assert.equal(clamped.items.length, 10);

  // Empty array handled gracefully
  const empty = paginateProducts([], 2, 1);
  assert.equal(empty.items.length, 0);
  assert.equal(empty.totalPages, 1);
  assert.equal(empty.hasMore, false);
});

test('getPaginationTokens returns compact page numbers and ellipsis when pages exceed 7', () => {
  assert.deepEqual(getPaginationTokens(6, 2), [1, 2, 3, 4, 5, 6]);
  assert.deepEqual(getPaginationTokens(10, 1), [1, 2, 3, 4, 'ellipsis', 10]);
  assert.deepEqual(getPaginationTokens(10, 5), [1, 'ellipsis', 4, 5, 6, 'ellipsis', 10]);
  assert.deepEqual(getPaginationTokens(10, 9), [1, 'ellipsis', 7, 8, 9, 10]);
});

test('parseCategoryQueryState and buildCategorySearchParams preserve filter, sort, page, and load-more state', () => {
  const defaultParams = buildCategorySearchParams({
    query: '',
    brand: 'all',
    onlyOffers: false,
    sortBy: 'featured',
    page: 1,
    more: 0,
  });
  assert.equal(defaultParams.toString(), '');

  const built = buildCategorySearchParams({
    query: '90 ',
    brand: 'A-TEC',
    onlyOffers: true,
    sortBy: 'price-asc',
    page: 2,
    more: 1,
  });
  const parsed = parseCategoryQueryState(built);
  assert.deepEqual(parsed, {
    query: '90 ',
    brand: 'A-TEC',
    onlyOffers: true,
    sortBy: 'price-asc',
    page: 2,
    more: 1,
  });
});

test('dryers category contains all 11 verified dryers and all 9 category showcase images are wired', () => {
  const dryersCat = CATEGORIES.find((c) => c.id === 'dryers');
  assert.ok(dryersCat);
  assert.equal(dryersCat.nameAr, 'النشافات');
  assert.equal(dryersCat.heroImage, '/assets/aistudio/0c912bc3a941c0aee44503fdc9f2c5fa_dd221cd8.jpg');

  const dryers = PRODUCTS.filter((p) => p.categoryId === 'dryers');
  assert.equal(dryers.length, 11);
  assert.equal(dryers[0].id, 'dr-01');
  assert.equal(dryers[0].brand, 'IT WASH');
  assert.equal(dryers[0].priceJod, 390);
  assert.equal(dryers[0].originEn, 'Made in Italy');

  const lgDryer = dryers.find((d) => d.id === 'dr-07');
  assert.ok(lgDryer);
  assert.equal(lgDryer.brand, 'LG');
  assert.equal(lgDryer.priceJod, 809);

  const sharpDryer = dryers.find((d) => d.id === 'dr-05');
  assert.ok(sharpDryer);
  assert.equal(sharpDryer.brand, 'SHARP');
  assert.equal(sharpDryer.priceJod, 399);

  const skyworthDryer = dryers.find((d) => d.id === 'dr-04');
  assert.ok(skyworthDryer);
  assert.equal(skyworthDryer.brand, 'SKYWORTH');
  assert.equal(skyworthDryer.priceJod, 299);

  const expectedHeroBySlug: Record<string, string> = {
    ovens: '/assets/aistudio/408734385f3428f023d6479e9007c13c_547dd5be.jpg',
    cooktops: '/assets/aistudio/1846d1819b2928762a4d311d4a601741_3280bdf6.jpg',
    hoods: '/assets/aistudio/260e74f22231cd8a5610425e15158216_35a12146.jpg',
    microwaves: '/assets/aistudio/1a5ca83fe7519ab2f5f7e818608e4308_3256f2cc.jpg',
    coolers: '/assets/aistudio/5448cd1fa04738faac91ffcc965aac13_eef6ee73.jpg',
    dishwashers: '/assets/aistudio/d23b82ae7d5f09f74a61be968b28ff10_70cd0187.jpg',
    washers: '/assets/aistudio/455618f598873ee1d5637e985503cb57_31174925.jpg',
    refrigerators: '/assets/aistudio/32395b6b330b13857a49153ea275cce9_1ce8fd2c.jpg',
    dryers: '/assets/aistudio/0c912bc3a941c0aee44503fdc9f2c5fa_dd221cd8.jpg',
  };
  for (const [slug, heroPath] of Object.entries(expectedHeroBySlug)) {
    assert.equal(CATEGORIES.find((c) => c.id === slug)?.heroImage, heroPath);
  }
});

test('hoods catalog contains all 35 verified hoods and coolers catalog contains all 4 verified built-in coolers', () => {
  const hoods = PRODUCTS.filter((p) => p.categoryId === 'hoods');
  assert.equal(hoods.length, 35);
  assert.ok(hoods.every((p) => /^hd-\d{2}$/.test(p.id)));
  assert.ok(hoods.every((p) => p.image.startsWith('/assets/aistudio/') && p.image.endsWith('.jpg')));
  assert.equal(new Set(hoods.map((p) => p.id)).size, 35);
  assert.equal(new Set(hoods.map((p) => p.image)).size, 35);

  const blumaticIsland = hoods.find((p) => p.id === 'hd-01');
  assert.ok(blumaticIsland);
  assert.equal(blumaticIsland.brand, 'BLUMATIC');
  assert.equal(blumaticIsland.priceJod, 350);
  assert.equal(blumaticIsland.originEn, undefined);

  const silverlineCurved = hoods.find((p) => p.id === 'hd-23');
  assert.ok(silverlineCurved);
  assert.equal(silverlineCurved.brand, 'SILVERLINE');
  assert.equal(silverlineCurved.priceJod, 65);
  assert.equal(silverlineCurved.specs.some((s) => s.labelEn === 'Suction Power'), false);

  const fafBuiltIn = hoods.find((p) => p.id === 'hd-28');
  assert.ok(fafBuiltIn);
  assert.equal(fafBuiltIn.brand, 'FAF');
  assert.equal(fafBuiltIn.priceJod, 90);
  assert.equal(fafBuiltIn.originEn, 'Made in Italy');

  const maielerBuiltIn = hoods.find((p) => p.id === 'hd-34');
  assert.ok(maielerBuiltIn);
  assert.equal(maielerBuiltIn.brand, 'MAIELER');
  assert.equal(maielerBuiltIn.priceJod, 155);
  assert.equal(maielerBuiltIn.originEn, 'Made in Italy');

  const milano = hoods.find((p) => p.id === 'hd-27');
  assert.ok(milano);
  assert.equal(milano.brand, 'MILANO');
  assert.equal(milano.priceJod, 125);

  const hoodsPaged = paginateProducts(hoods, 1, 0);
  assert.equal(hoodsPaged.totalPages, 3);
  assert.equal(hoodsPaged.items.length, 12);

  const coolers = PRODUCTS.filter((p) => p.categoryId === 'coolers');
  assert.equal(coolers.length, 4);
  assert.ok(coolers.every((p) => /^cl-\d{2}$/.test(p.id)));
  assert.ok(coolers.every((p) => p.image.startsWith('/assets/aistudio/') && p.image.endsWith('.jpg')));
  assert.deepEqual(
    coolers.map((c) => [c.brand, c.priceJod]),
    [
      ['WATERPLUS', 275],
      ['WATERPLUS', 199],
      ['MAIELER', 275],
      ['USFILTERS', 225],
    ]
  );
  assert.equal(coolers.find((c) => c.id === 'cl-03')?.originEn, 'Made in Italy');
  assert.equal(coolers.find((c) => c.id === 'cl-01')?.originEn, undefined);
});

test('computeProgressivePageState appends pages forward, clamps bounds, and resets on backward jump', () => {
  assert.deepEqual(computeProgressivePageState(1, 2, 6), { page: 1, more: 1 });
  assert.deepEqual(computeProgressivePageState(1, 3, 6), { page: 1, more: 2 });
  assert.deepEqual(computeProgressivePageState(2, 4, 6), { page: 2, more: 2 });
  assert.deepEqual(computeProgressivePageState(1, 1, 6), { page: 1, more: 0 });
  assert.deepEqual(computeProgressivePageState(1, 99, 6), { page: 1, more: 5 });
  assert.deepEqual(computeProgressivePageState(3, 1, 6), { page: 1, more: 0 });
  assert.deepEqual(computeProgressivePageState(4, 2, 6), { page: 2, more: 0 });
});

test('refrigerators catalog contains all 72 verified refrigerator products with unique ids and images', () => {
  const fridges = PRODUCTS.filter((p) => p.categoryId === 'refrigerators');
  assert.equal(fridges.length, 72);
  assert.ok(fridges.every((p) => /^rf-\d{2}$/.test(p.id)));
  assert.ok(fridges.every((p) => p.image.startsWith('/assets/aistudio/') && p.image.endsWith('.jpg')));
  assert.equal(new Set(fridges.map((p) => p.id)).size, 72);
  assert.equal(new Set(fridges.map((p) => p.image)).size, 72);

  const lgSpecial = fridges.find((p) => p.id === 'rf-01');
  assert.ok(lgSpecial);
  assert.equal(lgSpecial.brand, 'LG');
  assert.equal(lgSpecial.priceJod, null);
  assert.equal(lgSpecial.isSpecialOffer, true);

  const whirlpoolTwin = fridges.find((p) => p.id === 'rf-03');
  assert.ok(whirlpoolTwin);
  assert.equal(whirlpoolTwin.brand, 'WHIRLPOOL');
  assert.equal(whirlpoolTwin.priceJod, null);
  assert.equal(whirlpoolTwin.isSpecialOffer, true);

  const samsungSpecial = fridges.find((p) => p.id === 'rf-30');
  assert.ok(samsungSpecial);
  assert.equal(samsungSpecial.brand, 'SAMSUNG');
  assert.equal(samsungSpecial.priceJod, null);
  assert.equal(samsungSpecial.isSpecialOffer, true);

  const sharpFlagship = fridges.find((p) => p.id === 'rf-50');
  assert.ok(sharpFlagship);
  assert.equal(sharpFlagship.brand, 'SHARP');
  assert.equal(sharpFlagship.priceJod, 1699);

  const conti413 = fridges.find((p) => p.id === 'rf-68');
  assert.ok(conti413);
  assert.equal(conti413.brand, 'CONTI');
  assert.equal(conti413.priceJod, 329);

  const superChefTwin = fridges.find((p) => p.id === 'rf-72');
  assert.ok(superChefTwin);
  assert.equal(superChefTwin.brand, 'SUPERCHEF');
  assert.equal(superChefTwin.priceJod, null);
  assert.equal(superChefTwin.isSpecialOffer, true);

  const paged = paginateProducts(fridges, 1, 0);
  assert.equal(paged.totalPages, 6);
  assert.equal(paged.items.length, 12);
});





