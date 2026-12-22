import { SITE_CONFIG } from "@/config/site";

/**
 * Official municipalities (Baladiyat / Communes) of Wilaya of Sidi Bel Abbès.
 */
export const SIDI_BEL_ABBES_MUNICIPALITIES = [
  "سيدي بلعباس",
  "سيدي لحسن",
  "سيدي خالد",
  "سيدي يعقوب",
  "سيدي علي بوسيدي",
  "سيدي علي بن يوب",
  "سيدي حمادوش",
  "سيدي شعيب",
  "سيدي ابراهيم",
  "سيدي دحو الزائر",
  "تلاغ",
  "سفيزف",
  "بن باديس",
  "عين البرد",
  "مصطفى بن إبراهيم",
  "مولاي سليسن",
  "رأس الماء",
  "مرين",
  "تنيرة",
  "تلموني",
  "زروالة",
  "تسالة",
  "سهالة ثورة",
  "المسيد",
  "لمطار",
  "بوجبهة البرج",
  "حاسي دحو",
  "حاسي زهانة",
  "طابية",
  "عين تندامين",
  "عين قادة",
  "عين الثريد",
  "أمرناس",
  "بلعربي",
  "بن عشيبة شلية",
  "بئر الحمام",
  "بوخنيفيس",
  "شيطوان بليلة",
  "ضواية",
  "الحصيبة",
  "مقدرة",
  "مزاورو",
  "مكدرة",
  "وادي السبع",
  "وادي سفيون",
  "وادي تاوريرة",
  "رجم دموش",
  "تافيسور",
  "تغاليمت",
  "تيزي",
  "بدرابين المقراني",
  "العمارنة",
] as const;

export type SidiBelAbbesMunicipality = (typeof SIDI_BEL_ABBES_MUNICIPALITIES)[number];

/**
 * Centralized Delivery Configuration for ART OF SPICES.
 *
 * IMPORTANT:
 * Do NOT invent a fixed delivery fee here unless confirmed by the store owner.
 * Leave `defaultFeeDzd` as `null` to display "يُحدد حسب البلدية / عند تأكيد الطلب",
 * or enter numeric DZD fees below (e.g., `defaultFeeDzd: 300`, or per-municipality overrides).
 */
export const DELIVERY_CONFIG: {
  wilaya: string;
  noticeAr: string;
  defaultFeeDzd: number | null;
  municipalityFees: Partial<Record<SidiBelAbbesMunicipality, number | null>>;
} = {
  wilaya: SITE_CONFIG.wilayaFixed,
  noticeAr: "التوصيل متوفر إلى جميع بلديات ولاية سيدي بلعباس.",
  defaultFeeDzd: null,
  municipalityFees: {
    // Example overrides once business pricing is finalized:
    // "سيدي بلعباس": 200,
    // "سيدي لحسن": 250,
    // "تلاغ": 400,
  },
};

export function getDeliveryFeeForMunicipality(municipality: string): number | null {
  if (!municipality) {
    return DELIVERY_CONFIG.defaultFeeDzd;
  }
  const override =
    DELIVERY_CONFIG.municipalityFees[municipality as SidiBelAbbesMunicipality];
  if (typeof override === "number" && override >= 0) {
    return override;
  }
  return DELIVERY_CONFIG.defaultFeeDzd;
}

export interface OrderPricingSummary {
  subtotalDzd: number | null;
  deliveryFeeDzd: number | null;
  totalDzd: number | null;
  hasUnpricedItems: boolean;
}

export function calculateOrderTotals(
  unitPriceDzd: number | null,
  quantity: number,
  municipality: string
): OrderPricingSummary {
  const safeQty = Math.max(1, Math.floor(quantity || 1));
  const deliveryFeeDzd = getDeliveryFeeForMunicipality(municipality);

  if (unitPriceDzd === null || Number.isNaN(unitPriceDzd)) {
    return {
      subtotalDzd: null,
      deliveryFeeDzd,
      totalDzd: null,
      hasUnpricedItems: true,
    };
  }

  const subtotalDzd = unitPriceDzd * safeQty;
  const totalDzd =
    deliveryFeeDzd !== null ? subtotalDzd + deliveryFeeDzd : subtotalDzd;

  return {
    subtotalDzd,
    deliveryFeeDzd,
    totalDzd,
    hasUnpricedItems: false,
  };
}
