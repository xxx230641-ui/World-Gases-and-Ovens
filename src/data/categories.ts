import type { CategoryMeta, CategorySlug } from '../types/catalog';

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'ovens',
    slug: 'ovens',
    code: '01',
    nameAr: 'أفران بلت إن غاز وكهرباء',
    nameEn: 'Built-in Gas & Electric Ovens',
    shortNameAr: 'الأفران',
    shortNameEn: 'Ovens',
    taglineAr: 'أفران بلت إن غاز وكهرباء',
    taglineEn: 'Built-in Gas & Electric Ovens',
    descriptionAr:
      'تشكيلة متكاملة من أفران البلت إن بعرض 90 سم، مصممة بالستانلس ستيل وزجاج السيكوريت المقاوم مع مراوح توزيع الحرارة وأنظمة الأمان الكامل.',
    descriptionEn:
      'A curated collection of 90 cm built-in gas and electric ovens engineered with stainless steel, tempered securit glass, convection fans, and full safety systems.',
    editorialHeadingAr: 'فن الطهي المعماري',
    editorialHeadingEn: 'The Art of Precision Baking & Roasting',
    editorialBodyAr:
      'تمثل الأفران المدمجة القلب النابض للمطبخ العصري؛ حيث تندمج الواجهات الزجاجية الداكنة والستانلس ستيل المصقول داخل الخزائن بانسيابية تامة، مع شاشات تحكم إلكترونية دقيقة وتوزيع متوازن للحرارة.',
    editorialBodyEn:
      'Integrated seamlessly within bespoke cabinetry, our built-in ovens pair dark tempered securit glass and brushed stainless steel with multi-fan heat distribution and intuitive digital controls.',
    heroImage: '/images/editorial/editorial-dark.webp',
    heroFallbackImage: '/images/editorial/editorial-dark.jpg',
    imageAttribution: 'Architectural Kitchen Interior · CC BY-SA 4.0',
  },
  {
    id: 'cooktops',
    slug: 'cooktops',
    code: '02',
    nameAr: 'طباخات غاز وكهرباء بلت إن',
    nameEn: 'Built-in Gas & Electric Cooktops',
    shortNameAr: 'الطباخات',
    shortNameEn: 'Cooktops',
    taglineAr: 'مواقد غاز وسيراميك بلت إن',
    taglineEn: 'Built-in Gas & Vitroceramic Cooktops',
    descriptionAr:
      'مسطحات طهي بلت إن بعرض 60 سم و90 سم بـ 4 و5 شعلات ومناصب سكب ثقيلة، متوفرة بخيارات الستانلس ستيل والزجاج الأسود والأبيض والفيتر وسيراميك والمشتركة.',
    descriptionEn:
      '60 cm and 90 cm built-in hobs featuring 4 and 5 burners with heavy cast-iron pan supports across stainless steel, black and white glass, vitroceramic, and gas-electric hybrid surfaces.',
    editorialHeadingAr: 'تحكم فوري باللهب والحرارة',
    editorialHeadingEn: 'Direct Flame & Surface Precision',
    editorialBodyAr:
      'من شعلات التوربو عالية الكفاءة إلى الأسطح الزجاجية والفيتر وسيراميك سهلة التنظيف، صُممت مواقد البلت إن لتمنح مساحة العمل المعمارية كفاءة يومية وإشعالاً ذاتياً آمناً.',
    editorialBodyEn:
      'From high-output turbo gas burners to flush black glass and vitroceramic zones, each cooktop balances responsive thermal power with clean architectural integration.',
    heroImage: '/images/editorial/burner-macro.webp',
    heroFallbackImage: '/images/editorial/burner-macro.jpg',
    imageAttribution: 'Precision Gas Burner Detail · CC BY-SA 4.0',
  },
  {
    id: 'hoods',
    slug: 'hoods',
    code: '03',
    nameAr: 'شفاطات مطبخ وشفاطات جزيرة',
    nameEn: 'Kitchen & Island Hoods',
    shortNameAr: 'شفاطات',
    shortNameEn: 'Hoods',
    taglineAr: 'أنظمة تهوية وشفط مدمجة',
    taglineEn: 'Architectural Kitchen & Island Extraction',
    descriptionAr:
      'شفاطات مطبخ جدارية ومدمجة وشفاطات جزيرة مصممة للحفاظ على نقاء الهواء وتكامل الخطوط المعمارية فوق مسطح الطهي.',
    descriptionEn:
      'Wall-mounted, integrated, and island extraction hoods engineered for quiet airflow performance and clean architectural ceiling alignment.',
    editorialHeadingAr: 'هواء نقي وخطوط معمارية هادئة',
    editorialHeadingEn: 'Silent Extraction & Clean Air Architecture',
    editorialBodyAr:
      'تتكامل أنظمة الشفط الجدارية وشفاطات الجزيرة فوق مسطحات الطهي لتجديد الهواء بهدوء وحماية الخزائن المحيطة مع إضاءة عملية لسطح العمل.',
    editorialBodyEn:
      'Paired directly above built-in hobs and central kitchen islands, modern extraction hoods clear cooking vapors quietly while preserving clean sightlines.',
    heroImage: null,
    heroFallbackImage: null,
    imageAttribution: 'Category photography awaiting verified showroom or manufacturer media',
  },
  {
    id: 'microwaves',
    slug: 'microwaves',
    code: '04',
    nameAr: 'مايكرويفات بلت إن',
    nameEn: 'Built-in Microwaves',
    shortNameAr: 'مايكرويفات',
    shortNameEn: 'Microwaves',
    taglineAr: 'أجهزة ميكرويف بلت إن بسعات متعددة',
    taglineEn: 'Integrated Built-in Microwaves',
    descriptionAr:
      'ميكرويفات مدمجة (بلت إن) بسعات متنوعة من 25 إلى 48 لتراً، بتصاميم عصرية باللون الأسود والستيل والأبيض مع شاشات إلكترونية وتحكم باللمس أو قرص دوار لتكامل مثالي مع الفرن.',
    descriptionEn:
      'Integrated built-in microwaves from 25L to 48L in black, stainless steel, and white finishes with digital screens and sleek touch or rotary controls designed to pair seamlessly with your oven.',
    editorialHeadingAr: 'تكامل رأسي في تصميم المطبخ',
    editorialHeadingEn: 'Seamless Cabinet Integration',
    editorialBodyAr:
      'تصطف أجهزة الميكرويف المدمجة بتناغم لوني ومعماري باللون الأسود أو الستانلس ستيل أو الأبيض فوق الأفران المدمجة لتوفير مساحات التحضير والحفاظ على صفاء الخطوط التصميمية.',
    editorialBodyEn:
      'Designed to align cleanly beside or above your built-in oven in black, stainless steel, or white, keeping countertops unobstructed while expanding culinary versatility.',
    heroImage: '/images/editorial/hero-quartz.webp',
    heroFallbackImage: '/images/editorial/hero-quartz.jpg',
    imageAttribution: 'Contemporary Integrated Kitchen · CC BY-SA 4.0',
  },
  {
    id: 'coolers',
    slug: 'coolers',
    code: '05',
    nameAr: 'كولرات بلت إن',
    nameEn: 'Built-in Coolers',
    shortNameAr: 'كولرات',
    shortNameEn: 'Coolers',
    taglineAr: 'مبردات مياه مدمجة للمطابخ',
    taglineEn: 'Integrated Kitchen Water Coolers',
    descriptionAr:
      'كولرات مياه مدمجة (بلت إن) مصممة لتوفير المياه الباردة والساخنة بتناغم كامل داخل خزائن المطبخ دون إشغال مساحات إضافية.',
    descriptionEn:
      'Built-in kitchen water coolers designed to fit discreetly within architectural cabinetry while keeping countertops clear.',
    editorialHeadingAr: 'اندماج عملي لمياه الشرب اليومية',
    editorialHeadingEn: 'Discreet Hydration Integration',
    editorialBodyAr:
      'حلول تبريد مدمجة تتوافق مع تصميم المطابخ الحديثة وتتيح الوصول اليومي المريح للمياه داخل التجهيزات المعمارية.',
    editorialBodyEn:
      'Flush cabinetry integration brings daily hydration solutions seamlessly into modern residential and executive kitchens.',
    heroImage: null,
    heroFallbackImage: null,
    imageAttribution: 'Category photography awaiting verified showroom or manufacturer media',
  },
  {
    id: 'dishwashers',
    slug: 'dishwashers',
    code: '06',
    nameAr: 'جلايات صحون بلت إن',
    nameEn: 'Built-in Dishwashers',
    shortNameAr: 'جلايات',
    shortNameEn: 'Dishwashers',
    taglineAr: 'غسالات صحون مدمجة بالكامل',
    taglineEn: 'Fully Integrated Built-in Dishwashers',
    descriptionAr:
      'جلايات صحون مدمجة (بلت إن) تختفي بسلاسة خلف واجهات الخزائن الخشبية لتجمع بين الهدوء والكفاءة العالية في العناية بالأواني.',
    descriptionEn:
      'Integrated dishwashers engineered to disappear behind bespoke cabinet doors with quiet wash cycles and flexible interior racking.',
    editorialHeadingAr: 'أداء صامت خلف واجهات الخزائن',
    editorialHeadingEn: 'Concealed Precision Care',
    editorialBodyAr:
      'تحافظ الجلايات المدمجة على امتداد واجهات المطبخ دون انقطاع بصري مع أداء تنظيف هادئ يلائم المساحات المفتوحة.',
    editorialBodyEn:
      'Designed to preserve uninterrupted kitchen millwork while delivering quiet, thorough dish care for open-plan homes.',
    heroImage: null,
    heroFallbackImage: null,
    imageAttribution: 'Category photography awaiting verified showroom or manufacturer media',
  },
  {
    id: 'washers',
    slug: 'washers',
    code: '07',
    nameAr: 'غسالات ملابس بلت إن',
    nameEn: 'Built-in Washing Machines',
    shortNameAr: 'غسالات',
    shortNameEn: 'Washing Machines',
    taglineAr: 'غسالات مدمجة تحت الرخام والخزائن',
    taglineEn: 'Integrated Under-Counter Laundry Systems',
    descriptionAr:
      'غسالات بلت إن مخصصة للتركيب المدمج تحت أسطح العمل وداخل غرف الغسيل والمطابخ العصرية بتوازن واهتزاز منخفض.',
    descriptionEn:
      'Built-in front-loading washing machines tailored for concealed under-counter kitchen and utility cabinetry installations.',
    editorialHeadingAr: 'تنظيم مدمج للعناية بالمنسوجات',
    editorialHeadingEn: 'Architectural Laundry Integration',
    editorialBodyAr:
      'تسمح الغسالات المدمجة بإخفاء أجهزة الغسيل خلف أبواب الخزائن المعيارية للحفاظ على المظهر الهادئ للمنزل.',
    editorialBodyEn:
      'Seamless under-counter mounting lets laundry appliances sit cleanly behind standard cabinet fronts.',
    heroImage: null,
    heroFallbackImage: null,
    imageAttribution: 'Category photography awaiting verified showroom or manufacturer media',
  },
  {
    id: 'refrigerators',
    slug: 'refrigerators',
    code: '08',
    nameAr: 'ثلاجات بلت إن',
    nameEn: 'Built-in Refrigerators',
    shortNameAr: 'ثلاجات',
    shortNameEn: 'Refrigerators',
    taglineAr: 'أنظمة تبريد وحفظ مدمجة',
    taglineEn: 'Integrated Built-in Refrigeration',
    descriptionAr:
      'ثلاجات مدمجة (بلت إن) تندمج بالكامل مع وحدات المطبخ الطولية لتوفير حفظ متوازن للأطعمة مع صفاء معماري كامل.',
    descriptionEn:
      'Flush-column and under-counter built-in refrigerators crafted to merge invisibly with bespoke kitchen cabinetry.',
    editorialHeadingAr: 'حفظ احترافي خلف الخزائن الطولية',
    editorialHeadingEn: 'Seamless Tall-Column Preservation',
    editorialBodyAr:
      'ترتقي الثلاجات المدمجة بجماليات المطبخ المعماري من خلال محاذاتها التامة مع وحدات التخزين والأفران الطولية.',
    editorialBodyEn:
      'Flush column alignment integrates refrigeration cleanly alongside tall oven and pantry cabinetry.',
    heroImage: null,
    heroFallbackImage: null,
    imageAttribution: 'Category photography awaiting verified showroom or manufacturer media',
  },
];

export const CATEGORY_MAP: Record<CategorySlug, CategoryMeta> = {
  ovens: CATEGORIES[0],
  cooktops: CATEGORIES[1],
  hoods: CATEGORIES[2],
  microwaves: CATEGORIES[3],
  coolers: CATEGORIES[4],
  dishwashers: CATEGORIES[5],
  washers: CATEGORIES[6],
  refrigerators: CATEGORIES[7],
};

export function isCategorySlug(value: string | undefined): value is CategorySlug {
  return (
    value === 'ovens' ||
    value === 'cooktops' ||
    value === 'hoods' ||
    value === 'microwaves' ||
    value === 'coolers' ||
    value === 'dishwashers' ||
    value === 'washers' ||
    value === 'refrigerators'
  );
}
