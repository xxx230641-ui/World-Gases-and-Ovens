import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCategoryWhatsAppUrl,
  buildWhatsAppUrl,
  filterProducts,
  formatPrice,
  getRelatedProducts,
  getUniqueBrands,
  localizedPath,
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
  assert.equal(CATEGORIES.length, 8);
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

  assert.equal(PRODUCTS.length, 144);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'ovens').length, 47);
  assert.equal(PRODUCTS.filter((p) => p.categoryId === 'microwaves').length, 27);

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


