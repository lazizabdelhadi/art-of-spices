import { NextRequest, NextResponse } from "next/server";
import { getDeliveryFeeForMunicipality } from "@/config/delivery";
import { PRODUCTS, RAMADAN_BUNDLE } from "@/data/products";
import {
  generateOrderId,
  normalizeAlgerianPhone,
  sanitizeText,
  validateOrderInput,
} from "@/lib/validation";
import { OrderFormInput, OrderSubmissionResponse } from "@/types/store";

/**
 * In-memory duplicate request guard (short TTL) to protect against
 * accidental double-clicks or rapid duplicate submissions in the same instance.
 */
const recentRequestIds = new Map<string, { orderId: string; timestamp: number }>();
const DEDUP_TTL_MS = 1000 * 60 * 5;

function cleanupExpiredRequests() {
  const now = Date.now();
  for (const [key, entry] of recentRequestIds.entries()) {
    if (now - entry.timestamp > DEDUP_TTL_MS) {
      recentRequestIds.delete(key);
    }
  }
}

function resolveAuthoritativeUnitPrice(productId: string): number | null {
  if (productId === RAMADAN_BUNDLE.id) {
    return RAMADAN_BUNDLE.priceDzd;
  }
  const found = PRODUCTS.find((p) => p.id === productId);
  return found ? found.priceDzd : null;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as Partial<OrderFormInput>;

    // Anti-spam honeypot check
    if (body.website && String(body.website).trim().length > 0) {
      return NextResponse.json<OrderSubmissionResponse>(
        {
          ok: false,
          configured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
          message: "تم رفض الطلب غير الصالح.",
          errorCode: "SPAM_DETECTED",
        },
        { status: 400 }
      );
    }

    const sanitizedInput: OrderFormInput = {
      fullName: sanitizeText(String(body.fullName || ""), 120),
      phone: normalizeAlgerianPhone(String(body.phone || "")),
      wilaya: sanitizeText(String(body.wilaya || ""), 60),
      municipality: sanitizeText(String(body.municipality || ""), 80),
      address: sanitizeText(String(body.address || ""), 250),
      productId: sanitizeText(String(body.productId || ""), 80),
      productName: sanitizeText(String(body.productName || ""), 160),
      quantity: Number(body.quantity || 1),
      notes: sanitizeText(String(body.notes || ""), 400),
      items: Array.isArray(body.items) ? body.items : undefined,
      clientRequestId: sanitizeText(String(body.clientRequestId || ""), 100),
    };

    const validation = validateOrderInput(sanitizedInput);
    if (!validation.valid) {
      return NextResponse.json<OrderSubmissionResponse>(
        {
          ok: false,
          configured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
          message: "يرجى التحقق من صحة البيانات المدخلة.",
          errorCode: "VALIDATION_ERROR",
          details: validation.errors,
        },
        { status: 400 }
      );
    }

    cleanupExpiredRequests();

    if (
      sanitizedInput.clientRequestId &&
      recentRequestIds.has(sanitizedInput.clientRequestId)
    ) {
      const existing = recentRequestIds.get(sanitizedInput.clientRequestId)!;
      return NextResponse.json<OrderSubmissionResponse>(
        {
          ok: false,
          configured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
          orderId: existing.orderId,
          message: "تم استلام هذا الطلب مسبقاً. يرجى عدم تكرار الإرسال.",
          errorCode: "DUPLICATE_SUBMISSION",
        },
        { status: 409 }
      );
    }

    // Compute authoritative server-side pricing
    let unitPrice: number | null = null;
    let subtotal: number | null = null;
    let effectiveProductName = sanitizedInput.productName;
    let effectiveQuantity = sanitizedInput.quantity;

    if (sanitizedInput.items && sanitizedInput.items.length > 0) {
      let allPriced = true;
      let runningSubtotal = 0;
      let totalQty = 0;
      const summaryParts: string[] = [];

      for (const item of sanitizedInput.items) {
        const qty = Math.max(1, Math.min(50, Math.floor(Number(item.quantity) || 1)));
        const authPrice = resolveAuthoritativeUnitPrice(item.id);
        totalQty += qty;
        summaryParts.push(`${sanitizeText(item.nameAr, 80)} × ${qty}`);
        if (authPrice === null) {
          allPriced = false;
        } else {
          runningSubtotal += authPrice * qty;
        }
      }

      effectiveProductName = summaryParts.join(" + ");
      effectiveQuantity = totalQty;
      if (allPriced) {
        subtotal = runningSubtotal;
        unitPrice =
          sanitizedInput.items.length === 1
            ? resolveAuthoritativeUnitPrice(sanitizedInput.items[0].id)
            : null;
      }
    } else {
      unitPrice = resolveAuthoritativeUnitPrice(sanitizedInput.productId);
      if (unitPrice !== null) {
        subtotal = unitPrice * effectiveQuantity;
      }
    }

    const deliveryFee = getDeliveryFeeForMunicipality(sanitizedInput.municipality);
    const totalPrice =
      subtotal !== null
        ? deliveryFee !== null
          ? subtotal + deliveryFee
          : subtotal
        : null;

    const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();

    if (!appsScriptUrl) {
      return NextResponse.json<OrderSubmissionResponse>(
        {
          ok: false,
          configured: false,
          message:
            "لم يتم تفعيل رابط Google Apps Script بعد. يرجى إضافة GOOGLE_APPS_SCRIPT_URL في ملف البيئة .env.local لحفظ الطلبات مباشرة في Google Sheets.",
          errorCode: "INTEGRATION_NOT_CONFIGURED",
        },
        { status: 503 }
      );
    }

    const orderId = generateOrderId();

    const payloadToSheets = {
      orderId,
      date: new Date().toISOString(),
      fullName: sanitizedInput.fullName,
      phone: sanitizedInput.phone,
      wilaya: sanitizedInput.wilaya,
      municipality: sanitizedInput.municipality,
      address: sanitizedInput.address,
      productName: effectiveProductName,
      quantity: effectiveQuantity,
      unitPrice,
      subtotal,
      deliveryFee,
      totalPrice,
      notes: sanitizedInput.notes,
      status: "طلب جديد",
      secret: process.env.APPS_SCRIPT_SECRET?.trim() || "",
    };

    const upstream = await fetch(appsScriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payloadToSheets),
      redirect: "follow",
    });

    if (!upstream.ok) {
      return NextResponse.json<OrderSubmissionResponse>(
        {
          ok: false,
          configured: true,
          message: "تعذر الاتصال بخدمة حفظ الطلبات حالياً. يرجى المحاولة بعد قليل.",
          errorCode: "UPSTREAM_HTTP_ERROR",
        },
        { status: 502 }
      );
    }

    const upstreamJson = (await upstream.json()) as {
      ok?: boolean;
      orderId?: string;
      error?: string;
    };

    if (!upstreamJson.ok) {
      return NextResponse.json<OrderSubmissionResponse>(
        {
          ok: false,
          configured: true,
          message:
            upstreamJson.error || "لم يتم تأكيد حفظ الطلب في جدول البيانات.",
          errorCode: "UPSTREAM_REJECTED",
        },
        { status: 502 }
      );
    }

    if (sanitizedInput.clientRequestId) {
      recentRequestIds.set(sanitizedInput.clientRequestId, {
        orderId,
        timestamp: Date.now(),
      });
    }

    return NextResponse.json<OrderSubmissionResponse>({
      ok: true,
      configured: true,
      orderId,
      message: "تم استلام طلبك وحفظه بنجاح! سنتواصل معك قريباً لتأكيد التوصيل.",
    });
  } catch (err) {
    console.error("[POST /api/orders] Unexpected error:", err);
    return NextResponse.json<OrderSubmissionResponse>(
      {
        ok: false,
        configured: Boolean(process.env.GOOGLE_APPS_SCRIPT_URL),
        message: "حدث خطأ غير متوقع أثناء معالجة الطلب.",
        errorCode: "SERVER_ERROR",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const appsScriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL?.trim();
  const orderId = request.nextUrl.searchParams.get("orderId")?.trim();

  if (!appsScriptUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message: "خدمة تتبع الطلبات عبر Google Sheets غير مفعّلة بعد.",
      },
      { status: 503 }
    );
  }

  if (!orderId) {
    return NextResponse.json({
      ok: true,
      configured: true,
    });
  }

  try {
    const url = new URL(appsScriptUrl);
    url.searchParams.set("action", "status");
    url.searchParams.set("orderId", orderId);

    const res = await fetch(url.toString(), { redirect: "follow" });
    const data = await res.json();
    return NextResponse.json({ ...data, configured: true });
  } catch {
    return NextResponse.json(
      { ok: false, configured: true, message: "تعذر الاستعلام عن حالة الطلب." },
      { status: 502 }
    );
  }
}
