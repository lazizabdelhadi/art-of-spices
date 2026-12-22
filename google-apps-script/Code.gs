/**
 * ============================================================================
 * ART OF SPICES — Google Apps Script Backend for Google Sheets Order Sync
 * ============================================================================
 *
 * SETUP INSTRUCTIONS:
 * 1. Create a Google Sheet for ART OF SPICES orders.
 * 2. Open Extensions -> Apps Script.
 * 3. Paste this entire file into Code.gs.
 * 4. (Recommended) Go to Project Settings -> Script Properties and add:
 *      - Key: APPS_SCRIPT_SECRET | Value: <your-strong-random-secret>
 *    (Must match APPS_SCRIPT_SECRET in your Next.js .env.local)
 * 5. Optional: Set SHEET_NAME below if you rename the tab (default: "Orders").
 * 6. Click Deploy -> New deployment -> Web app:
 *      - Execute as: Me
 *      - Who has access: Anyone
 * 7. Copy the Web App URL (ending in /exec) into GOOGLE_APPS_SCRIPT_URL in .env.local.
 */

const SHEET_NAME = "Orders";
const INITIAL_STATUS = "طلب جديد";

const HEADERS = [
  "Order ID",
  "Date",
  "Customer Full Name",
  "Phone Number",
  "Wilaya",
  "Municipality",
  "Full Address",
  "Product Name",
  "Quantity",
  "Unit Price",
  "Subtotal",
  "Delivery Fee",
  "Total Price",
  "Customer Notes",
  "Order Status",
];

function getOrCreateOrdersSheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = ss.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(HEADERS);
    const headerRange = sheet.getRange(1, 1, 1, HEADERS.length);
    headerRange
      .setFontWeight("bold")
      .setBackground("#24140E")
      .setFontColor("#F6E9D2");
    sheet.setFrozenRows(1);
  }
  return sheet;
}

function jsonResponse(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function verifySecret(incomingSecret) {
  const expected =
    PropertiesService.getScriptProperties().getProperty("APPS_SCRIPT_SECRET");
  if (!expected) {
    return true; // Secret not configured in Script Properties
  }
  return incomingSecret === expected;
}

function doGet(e) {
  const action = (e && e.parameter && e.parameter.action) || "health";

  if (action === "status" && e.parameter.orderId) {
    const orderId = String(e.parameter.orderId).trim();
    const sheet = getOrCreateOrdersSheet();
    const values = sheet.getDataRange().getValues();
    for (let i = 1; i < values.length; i++) {
      if (String(values[i][0]).trim() === orderId) {
        return jsonResponse({
          ok: true,
          found: true,
          orderId: orderId,
          status: values[i][14] || INITIAL_STATUS,
          date: values[i][1],
        });
      }
    }
    return jsonResponse({
      ok: true,
      found: false,
      orderId: orderId,
    });
  }

  return jsonResponse({
    ok: true,
    service: "ART OF SPICES Orders Endpoint",
    sheet: SHEET_NAME,
  });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse({ ok: false, error: "Empty request body" });
    }

    const data = JSON.parse(e.postData.contents);

    if (!verifySecret(data.secret || "")) {
      return jsonResponse({ ok: false, error: "Unauthorized request" });
    }

    // Future status update endpoint support
    if (data.action === "updateStatus") {
      return handleUpdateStatus(data.orderId, data.newStatus);
    }

    // Validate required fields
    const required = [
      "orderId",
      "fullName",
      "phone",
      "wilaya",
      "municipality",
      "address",
      "productName",
    ];
    for (let i = 0; i < required.length; i++) {
      if (!data[required[i]] || String(data[required[i]]).trim() === "") {
        return jsonResponse({
          ok: false,
          error: "Missing required field: " + required[i],
        });
      }
    }

    const sheet = getOrCreateOrdersSheet();
    const orderId = String(data.orderId).trim();

    // Prevent duplicate Order ID insertion
    const lastRow = sheet.getLastRow();
    if (lastRow > 1) {
      const existingIds = sheet
        .getRange(2, 1, lastRow - 1, 1)
        .getValues()
        .flat()
        .map(function (v) {
          return String(v).trim();
        });
      if (existingIds.indexOf(orderId) !== -1) {
        return jsonResponse({
          ok: true,
          duplicate: true,
          orderId: orderId,
          status: INITIAL_STATUS,
        });
      }
    }

    const formattedDate =
      data.date ||
      Utilities.formatDate(
        new Date(),
        Session.getScriptTimeZone() || "Africa/Algiers",
        "yyyy-MM-dd HH:mm:ss"
      );

    const row = [
      orderId,
      formattedDate,
      String(data.fullName).trim(),
      "'" + String(data.phone).trim(), // Preserve leading zero in Google Sheets
      String(data.wilaya).trim(),
      String(data.municipality).trim(),
      String(data.address).trim(),
      String(data.productName).trim(),
      Number(data.quantity) || 1,
      data.unitPrice !== null && data.unitPrice !== undefined ? data.unitPrice : "عند التأكيد",
      data.subtotal !== null && data.subtotal !== undefined ? data.subtotal : "عند التأكيد",
      data.deliveryFee !== null && data.deliveryFee !== undefined
        ? data.deliveryFee
        : "حسب البلدية",
      data.totalPrice !== null && data.totalPrice !== undefined
        ? data.totalPrice
        : "عند التأكيد",
      data.notes ? String(data.notes).trim() : "",
      INITIAL_STATUS,
    ];

    sheet.appendRow(row);

    return jsonResponse({
      ok: true,
      orderId: orderId,
      status: INITIAL_STATUS,
    });
  } catch (err) {
    return jsonResponse({
      ok: false,
      error: err && err.message ? err.message : "Unknown server error",
    });
  } finally {
    lock.releaseLock();
  }
}

/**
 * Helper for future admin dashboard or manual status transitions
 * Allowed examples: "طلب جديد", "قيد التأكيد", "قيد التحضير", "في التوصيل", "تم التسليم", "ملغي"
 */
function handleUpdateStatus(orderId, newStatus) {
  if (!orderId || !newStatus) {
    return jsonResponse({ ok: false, error: "orderId and newStatus are required" });
  }
  const sheet = getOrCreateOrdersSheet();
  const values = sheet.getDataRange().getValues();
  for (let i = 1; i < values.length; i++) {
    if (String(values[i][0]).trim() === String(orderId).trim()) {
      sheet.getRange(i + 1, 15).setValue(String(newStatus).trim());
      return jsonResponse({
        ok: true,
        orderId: orderId,
        status: newStatus,
      });
    }
  }
  return jsonResponse({ ok: false, error: "Order ID not found" });
}
