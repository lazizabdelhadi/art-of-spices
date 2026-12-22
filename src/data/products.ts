import { SITE_CONFIG } from "@/config/site";
import { ProductCategory, ProductItem, RamadanBundleConfig } from "@/types/store";

export const PRODUCT_CATEGORIES: ReadonlyArray<{
  id: "all" | ProductCategory;
  label: string;
}> = [
  { id: "all", label: "الكل" },
  { id: "التوابل الأساسية", label: "التوابل الأساسية" },
  { id: "الأعشاب الطبيعية", label: "الأعشاب الطبيعية" },
  { id: "خلطات التوابل", label: "خلطات التوابل" },
  { id: "التوابل الشرقية", label: "التوابل الشرقية" },
  { id: "منتجات خاصة", label: "منتجات خاصة" },
];

/**
 * Primary Commercial Feature — Ramadan Spice Bundle
 * Uses ONLY the real product photographs provided in public/images/.
 * Discount note: 2200 DA -> 2000 DA = 200 DA savings (~9.09% discount).
 */
export const RAMADAN_BUNDLE: RamadanBundleConfig = {
  id: "ramadan-spice-bundle",
  nameAr: "تجميعة التوابل الرمضانية",
  nameEn: "Ramadan Spice Collection",
  headlineAr: "حضّروا لرمضان بنكهة مختلفة!",
  descriptionAr:
    "كل ما تحتاجونه من التوابل والخلطات في تجميعة واحدة، لتكون أطباقكم الرمضانية أكثر تميزاً.",
  badgeAr: "عرض خاص بمناسبة رمضان",
  originalPriceDzd: 2200,
  priceDzd: 2000,
  savingsDzd: 200,
  savingsLabelAr: "وفّر 200 دج",
  visibleContentsAr: [
    "فلفل أسود",
    "كمون",
    "كركم",
    "زنجبيل",
    "زعفران",
    "قرفة مطحونة",
    "رأس الحانوت",
    "كروية",
    "قصبر",
    "ثوم مرحي",
    "فلفل أحمر / عكري",
    "كيري حريرة",
  ],
  images: [
    {
      src: SITE_CONFIG.assets.ramadanPackagesImage,
      alt: "تجميعة التوابل الرمضانية من ART OF SPICES — عبوة الأكياس الملونة",
      label: "عبوة الأكياس المنظمة",
      caption: "تغليف عملي بأكياس محكمة الغلق تحفظ نضارة ولون كل نوع من التوابل",
    },
    {
      src: SITE_CONFIG.assets.ramadanJarsImage,
      alt: "تجميعة التوابل الرمضانية من ART OF SPICES — علب التوابل المرصوفة",
      label: "مجموعة العلب الجاهزة",
      caption: "علب شفافة مرقّمة ومُعنونة باسم كل تابل لسهولة التنظيم في المطبخ",
    },
  ],
};

/**
 * Centralized Product Catalog
 *
 * Store owners can edit names, descriptions, categories, images, and `priceDzd`
 * directly in this file.
 *
 * IMPORTANT:
 * Individual spice prices & exact gram weights are NOT invented here — set
 * `priceDzd` to a number (e.g. `350`) when ready to publish fixed unit prices.
 */
export const PRODUCTS: ProductItem[] = [
  {
    id: "ramadan-spice-bundle",
    nameAr: RAMADAN_BUNDLE.nameAr,
    nameEn: RAMADAN_BUNDLE.nameEn,
    category: "منتجات خاصة",
    shortDescription:
      "التجميعة الكاملة لأطباق رمضان من التوابل والخلطات الأساسية والشرقية بتغليف أنيق ومحكم.",
    priceDzd: RAMADAN_BUNDLE.priceDzd,
    originalPriceDzd: RAMADAN_BUNDLE.originalPriceDzd,
    image: SITE_CONFIG.assets.ramadanPackagesImage,
    badge: RAMADAN_BUNDLE.badgeAr,
    accentColor: "#D98222",
    isFeatured: true,
    isSpecialOffer: true,
  },
  {
    id: "ramadan-jars-edition",
    nameAr: "تجميعة العلب الشفافة الرمضانية",
    nameEn: "Organized Jars Set",
    category: "منتجات خاصة",
    shortDescription:
      "مجموعة العلب المنظمة الجاهزة للترتيب المباشر على رف المطبخ، تضم أهم التوابل اليومية والرمضانية.",
    priceDzd: RAMADAN_BUNDLE.priceDzd,
    originalPriceDzd: RAMADAN_BUNDLE.originalPriceDzd,
    image: SITE_CONFIG.assets.ramadanJarsImage,
    badge: "عرض خاص بمناسبة رمضان",
    accentColor: "#E8AA35",
    isFeatured: true,
    isSpecialOffer: true,
  },
  {
    id: "black-pepper",
    nameAr: "فلفل أسود",
    nameEn: "Black Pepper",
    category: "التوابل الأساسية",
    shortDescription:
      "نكهة حادة وعطرية لا غنى عنها في تتبيل اللحوم والشوربات والأطباق اليومية.",
    priceDzd: null,
    image: null,
    accentColor: "#D8BE99",
    isFeatured: true,
  },
  {
    id: "turmeric",
    nameAr: "كركم ذهبي",
    nameEn: "Golden Turmeric",
    category: "التوابل الأساسية",
    shortDescription:
      "لون ذهبي دافئ وطعم متوازن يضفي إشراقة ونكهة أصيلة على الطواجن والأرز.",
    priceDzd: null,
    image: null,
    accentColor: "#E8AA35",
    isFeatured: true,
  },
  {
    id: "cumin",
    nameAr: "كمون",
    nameEn: "Cumin",
    category: "التوابل الأساسية",
    shortDescription:
      "رائحة نفاذة ودافئة مثالية للمشويات والحمص والأسماك والأطباق التقليدية.",
    priceDzd: null,
    image: null,
    accentColor: "#D98222",
    isFeatured: true,
  },
  {
    id: "ras-el-hanout",
    nameAr: "رأس الحانوت",
    nameEn: "Ras El Hanout",
    category: "خلطات التوابل",
    shortDescription:
      "خلطة مغاربية عريقة تجمع توازناً غنياً من التوابل العطرية لأشهى الأطباق التقليدية.",
    priceDzd: null,
    image: null,
    badge: "خلطة تقليدية",
    accentColor: "#D98222",
    isFeatured: true,
  },
  {
    id: "harira-curry-blend",
    nameAr: "كيري حريرة",
    nameEn: "Harira Spice Blend",
    category: "خلطات التوابل",
    shortDescription:
      "توليفة مخصصة لشوربة الحريرة تمنحها قواماً عطرياً وعمقاً مميزاً على مائدة رمضان.",
    priceDzd: null,
    image: null,
    badge: "لأطباق رمضان",
    accentColor: "#E8AA35",
    isFeatured: true,
  },
  {
    id: "saffron",
    nameAr: "زعفران",
    nameEn: "Saffron",
    category: "التوابل الشرقية",
    shortDescription:
      "تاج التوابل الشرقية بنفحاته الزهرية الفاخرة ولونه الكهرماني الغني.",
    priceDzd: null,
    image: null,
    accentColor: "#D98222",
    isFeatured: true,
  },
  {
    id: "cinnamon-ground",
    nameAr: "قرفة مطحونة",
    nameEn: "Ground Cinnamon",
    category: "التوابل الشرقية",
    shortDescription:
      "حلاوة دافئة ورائحة خشبية مثالية للحلويات الرمضانية والطواجن الحلوة والمالحة.",
    priceDzd: null,
    image: null,
    accentColor: "#D8BE99",
    isFeatured: false,
  },
  {
    id: "coriander-herb",
    nameAr: "قصبر مجفف",
    nameEn: "Coriander",
    category: "الأعشاب الطبيعية",
    shortDescription:
      "أعشاب وتوابل طبيعية عطرية تمنح الشوربات والتتبيلات لمسة منعشة ومتوازنة.",
    priceDzd: null,
    image: null,
    accentColor: "#657447",
    isFeatured: false,
  },
  {
    id: "caraway",
    nameAr: "كروية",
    nameEn: "Caraway",
    category: "الأعشاب الطبيعية",
    shortDescription:
      "حبوب وبودرة كروية طبيعية أساسية في تحضير الحريرة، الصلصات، والمعجنات.",
    priceDzd: null,
    image: null,
    accentColor: "#657447",
    isFeatured: false,
  },
  {
    id: "ginger",
    nameAr: "زنجبيل مطحون",
    nameEn: "Ground Ginger",
    category: "التوابل الشرقية",
    shortDescription:
      "نكهة دافئة لاذعة توازن التتبيلات والمشروبات الساخنة وأطباق الدجاج.",
    priceDzd: null,
    image: null,
    accentColor: "#E8AA35",
    isFeatured: false,
  },
];
