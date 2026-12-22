export type ProductCategory =
  | "التوابل الأساسية"
  | "الأعشاب الطبيعية"
  | "خلطات التوابل"
  | "التوابل الشرقية"
  | "منتجات خاصة";

export interface ProductItem {
  id: string;
  nameAr: string;
  nameEn: string;
  category: ProductCategory;
  shortDescription: string;
  /**
   * Price in DZD (DA). Keep `null` until configured by the store owner.
   * Never invent placeholder prices in the UI — unpriced items display
   * a configurable inquiry label instead of a fabricated number.
   */
  priceDzd: number | null;
  originalPriceDzd?: number | null;
  /**
   * Optional real image path under /public/images/.
   * When null, a custom ART OF SPICES botanical/spice emblem card is rendered
   * instead of generic stock photography.
   */
  image: string | null;
  badge?: string;
  accentColor: string;
  isFeatured?: boolean;
  isSpecialOffer?: boolean;
}

export interface BundleImage {
  src: string;
  alt: string;
  label: string;
  caption: string;
}

export interface RamadanBundleConfig {
  id: string;
  nameAr: string;
  nameEn: string;
  headlineAr: string;
  descriptionAr: string;
  badgeAr: string;
  originalPriceDzd: number;
  priceDzd: number;
  savingsDzd: number;
  savingsLabelAr: string;
  visibleContentsAr: string[];
  images: BundleImage[];
}

export interface CartItem {
  id: string;
  nameAr: string;
  nameEn: string;
  unitPriceDzd: number | null;
  quantity: number;
  image: string | null;
  isBundle?: boolean;
}

export interface OrderFormInput {
  fullName: string;
  phone: string;
  wilaya: string;
  municipality: string;
  address: string;
  productId: string;
  productName: string;
  quantity: number;
  notes: string;
  items?: Array<{
    id: string;
    nameAr: string;
    quantity: number;
    unitPriceDzd: number | null;
  }>;
  /** Anti-bot honeypot field — must remain empty */
  website?: string;
  /** Client-generated idempotency token for duplicate submission protection */
  clientRequestId: string;
}

export interface OrderSubmissionResponse {
  ok: boolean;
  configured: boolean;
  orderId?: string;
  message: string;
  errorCode?: string;
  details?: Record<string, string>;
}
