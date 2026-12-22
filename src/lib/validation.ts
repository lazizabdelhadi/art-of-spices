import { SIDI_BEL_ABBES_MUNICIPALITIES } from "@/config/delivery";
import { SITE_CONFIG } from "@/config/site";
import { OrderFormInput } from "@/types/store";

/**
 * Normalizes and validates Algerian mobile/landline phone numbers.
 * Accepts:
 *  - 05XXXXXXXX / 06XXXXXXXX / 07XXXXXXXX (10 digits)
 *  - +2135XXXXXXXX / 2135XXXXXXXX / 002135XXXXXXXX
 */
export function normalizeAlgerianPhone(raw: string): string {
  const cleaned = raw.replace(/[\s\-().]/g, "");
  if (cleaned.startsWith("+213")) {
    return "0" + cleaned.slice(4);
  }
  if (cleaned.startsWith("00213")) {
    return "0" + cleaned.slice(5);
  }
  if (cleaned.startsWith("213") && cleaned.length === 12) {
    return "0" + cleaned.slice(3);
  }
  return cleaned;
}

export function isValidAlgerianPhone(raw: string): boolean {
  const normalized = normalizeAlgerianPhone(raw);
  return /^(05|06|07)\d{8}$/.test(normalized);
}

export function sanitizeText(value: string, maxLength = 300): string {
  return value
    .replace(/[<>]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

export function generateOrderId(): string {
  const now = new Date();
  const y = now.getFullYear().toString().slice(-2);
  const m = String(now.getMonth() + 1).padStart(2, "0");
  const d = String(now.getDate()).padStart(2, "0");
  const randomPart = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `AOS-${y}${m}${d}-${randomPart}`;
}

export function formatPriceDzd(amount: number | null): string {
  if (amount === null || Number.isNaN(amount)) {
    return "يُحدد عند التأكيد";
  }
  return `${amount.toLocaleString("en-US")} DA`;
}

export function validateOrderInput(input: OrderFormInput): {
  valid: boolean;
  errors: Record<string, string>;
} {
  const errors: Record<string, string> = {};

  if (!input.fullName || sanitizeText(input.fullName).length < 3) {
    errors.fullName = "يرجى إدخال الاسم الكامل (3 أحرف على الأقل).";
  }

  if (!input.phone || !isValidAlgerianPhone(input.phone)) {
    errors.phone =
      "يرجى إدخال رقم هاتف جزائري صحيح يبدأ بـ 05 أو 06 أو 07 (10 أرقام).";
  }

  if (input.wilaya !== SITE_CONFIG.wilayaFixed) {
    errors.wilaya = `التوصيل متاح حالياً لولاية ${SITE_CONFIG.wilayaFixed} فقط.`;
  }

  if (
    !input.municipality ||
    !SIDI_BEL_ABBES_MUNICIPALITIES.includes(
      input.municipality as (typeof SIDI_BEL_ABBES_MUNICIPALITIES)[number]
    )
  ) {
    errors.municipality = "يرجى اختيار البلدية من القائمة.";
  }

  if (!input.address || sanitizeText(input.address).length < 6) {
    errors.address = "يرجى إدخال العنوان بالتفصيل لتسهيل التوصيل.";
  }

  if (!input.productName || sanitizeText(input.productName).length < 2) {
    errors.productId = "يرجى تحديد المنتج المطلوب.";
  }

  if (!Number.isInteger(input.quantity) || input.quantity < 1 || input.quantity > 50) {
    errors.quantity = "يرجى تحديد كمية صحيحة (من 1 إلى 50).";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
