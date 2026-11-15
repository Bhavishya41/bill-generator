# Reverse-Engineering Investigation Report: Restaurant Bill Generator

**Target URL:** `https://portal.billgenerator.in/restaurant-bill`  
**Investigation Framework:** REA (Static Bundle Decompilation, Runtime Architecture Recovery, Asset Deconstruction)  
**Output Status:** All 4 Templates Reverse-Engineered, Reference PDFs Generated, 1:1 Working Replica Deployed  

---

## 1. Executive Architecture Summary

`portal.billgenerator.in/restaurant-bill` is built on **Next.js (App Router)** with a decoupled micro-frontend template rendering architecture:

1. **Frontend App:** Next.js client application (`app/restaurant-bill/page-42d1031e0f4813ce.js`) managing state, input forms, validation, and real-time computation.
2. **Template Engine Widget:** A standalone external Vue custom-element runtime hosted at `https://template-engine.web.app/js/app.js` and `https://template-engine.web.app/css/app.css` (`<bills-100-template>`), which renders the restaurant templates in an isolated container.
3. **Backend PDF Generator:** Headless Chromium rendering engine exposed via authenticated REST API:
   - **Endpoint:** `POST https://api.billgenerator.in/bills100/v2/api/rest_receipt/{template_id}`
   - **Auth:** `Authorization: Bearer <token>`
   - **Cost:** 10 credits (₹10/bill after first free bill).
   - **Mechanism:** The backend renders the exact Vue template HTML in headless Chromium and uses dynamic `@page` sizing to export continuous thermal rolls without page breaks.

---

## 2. All 4 Bill Templates & Structural Differences

| Feature | Template 1 (`RestBill`) | Template 2 (`RestBill2`) | Template 3 (`RestBill3`) | Template 4 (`RestBill4` - Default) |
| :--- | :--- | :--- | :--- | :--- |
| **Aesthetic / Style** | Retro 8-bit Dot-Matrix Receipt | Clean Modern POS Invoice | Typewriter Monospaced Slip | Standard 80mm POS Thermal Slip |
| **Container Width** | `400px` (105.8 mm) | `400px` (105.8 mm) | `360px` (95.25 mm) | `302px` (80.0 mm) |
| **Primary Font** | `'Press Start 2P', cursive` | `'Inter', system-ui, sans-serif` | `"Courier New", monospace` | `"Courier New", monospace` |
| **Base Font Size** | `9.5px` (letter-spacing: -0.7px) | `12px` (headings 16px) | `11px` (headings 14px) | `12px / 13px` (headings 17px) |
| **Dividers** | Dashed lines (`1px dashed #000`) | Dashed lines (`1px dashed #666`) | Dotted lines (`1px dotted #000`) | Dashed lines (`1px dashed #000`) |
| **Receipt Title** | `Original Receipt` & `WELCOME!!!` | `Receipt` in centered dashed banner | Business Name & `TAX INVOICE` | `TAX INVOICE` uppercase |
| **Items Layout** | Traditional `<table>` | Structured `<table>` with custom cell padding | Flexbox row columns (`flex: 2 1 1 1`) | Flexbox row columns (`53% 11% 17% 19%`) |
| **Tax Breakdown** | Sub Total, CGST, SGST, Total | Sub-Total, CGST, SGST, Total | Sub Total, CGST, SGST, Total | Sub Total, CGST, SGST, PETC Rounded, Total GST Box |
| **Footer Text** | `***THANK YOU*** HAVE A NICE DAY` | `**SAVE PAPER SAVE NATURE !!` | `SAVE PAPER SAVE NATURE !! Local Business` | `THANKS FOR YOUR VISIT! HAPPY JOURNEY` |
| **Logo Support** | Yes (centered, width 80px) | Yes (centered, width 80px) | Yes (centered, width 80px) | Yes (centered, 68px x 42px contain) |
| **Crumpled Effect** | `.restaurant-bill-crumpled-bg` | `.restaurant-bill-2-crumpled-bg` | `.restaurant-bill3-crumpled-bg` | `.restaurant-bill3-crumpled-bg` |

---

## 3. Form Configuration & Data Fields

The form is organized into 6 core sections with strict validation:

### A. Bill Style
- **Variant:** `normal` (Clean white paper) or `crambled` (Applies authentic paper crumpled texture with CSS `background-blend-mode: multiply`).

### B. Restaurant Details
- **Restaurant Name** (`restaurantName`): Required text string.
- **GST / CIN Selection** (`cinSelected`):
  - `"1"`: None
  - `"2"`: GST No (`cin` text field, e.g. `29AABCU9603R1ZX`).
- **Restaurant Address** (`restaurantAddress`): Required multiline textarea (rows: 3).

### C. Bill Details
- **Table No** (`tableNo`): Auto-generated 2 digits `Math.floor(10 + 90 * Math.random())`, editable.
- **Invoice Number** (`invoiceId`): Auto-generated 4 digits `Math.floor(1000 + 9000 * Math.random())`, editable.
- **Bill Date** (`billDate`): Standard date (`YYYY-MM-DD`), displayed on receipt as `DD MMM YYYY` (e.g. `15 Nov 2026`).
- **Bill Time** (`billTime`): Formatted 24/12h time string (`HH:mm`, e.g. `13:30`).

### D. Customer Details
- **Customer Name** (`customerName`): Required text string.

### E. Restaurant Logo
- **Upload File:** Image data URL.
- **Mandatory Authorization:** If a logo is uploaded, `logoAuthorized` (`"You must authorize the use of the logo"`) MUST be checked to pass validation.

### F. Payment & Settings
- **Currency:** Dropdown (`Indian Rupee ::- ₹`, `US Dollar ::- $`, `Euro ::- €`, etc.). Extracted symbol: `currency.split("::-")[1].trim()`.
- **Payment Method:** Dropdown with exact options:
  1. `Cash` (default)
  2. `Online`
  3. `Card`
  4. `UPI`
  5. `Net Banking`
- **Tax % (GST):** Numeric input (default: `10%`).
- **Download File Name:** Custom filename (default: `Restaurant Bill Template {id}`).

---

## 4. Exact Calculation Logic

The calculation engine uses exact floating-point formulas:

```javascript
// 1. Line Item Total
item.total = Number(item.quantity) * Number(item.itemPrice);

// 2. Subtotal (Before Tax)
const subtotal = items.reduce((sum, item) => sum + item.total, 0);

// 3. Tax Slicing (Equal CGST + SGST split)
const cgstRate = taxRate / 2;     // e.g. 10% / 2 = 5%
const sgstRate = taxRate / 2;     // e.g. 10% / 2 = 5%

// 4. Total Tax Amount
const taxableAmount = subtotal * (taxRate / 100);

// 5. Individual Tax Shares
const cgstAmount = taxableAmount / 2;
const sgstAmount = taxableAmount / 2;

// 6. Grand Total
const grandTotal = subtotal + taxableAmount;
```

### Verification with User Sample Data
- **Paneer Butter Masala:** 2 × ₹350 = ₹700
- **Garlic Naan:** 4 × ₹60 = ₹240
- **Mango Lassi:** 2 × ₹120 = ₹240
- **Veg Biryani:** 1 × ₹280 = ₹280
- **Subtotal:** ₹1,460.00
- **GST Rate:** 10% (5% CGST + 5% SGST)
- **CGST (5%):** ₹73.00
- **SGST (5%):** ₹73.00
- **Total GST:** ₹146.00
- **Grand Total:** ₹1,606.00

---

## 5. PDF Generation & Print Layout Specifications

### Dynamic Print Sizing Formula
The original application avoids page breaks on thermal receipts by dynamically calculating the exact height of the rendered receipt DOM and setting the `@page` dimensions:

```javascript
const elRect = el.getBoundingClientRect();
let maxBottomPx = 0;
for (const child of el.children) {
  const r = child.getBoundingClientRect();
  maxBottomPx = Math.max(maxBottomPx, r.bottom - elRect.top);
}
const contentHeight = Math.ceil(Math.max(maxBottomPx, el.offsetHeight, el.scrollHeight) + 8);
const widthInches = (elRect.width / 96).toFixed(4);
const heightInches = (contentHeight / 96).toFixed(4);

// Dynamic @page CSS injected before print / capture:
`@page {
  size: ${widthInches}in ${heightInches}in !important;
  margin: 0 !important;
  padding: 0 !important;
}
@media print {
  html, body {
    margin: 0 !important;
    padding: 0 !important;
    width: ${widthInches}in !important;
    height: ${heightInches}in !important;
    overflow: hidden !important;
    -webkit-print-color-adjust: exact !important;
    print-color-adjust: exact !important;
  }
}`
```

### Watermark & Footer Verification
- **Watermark:** The restaurant bill templates contain **NO watermark**. (Watermarks are only present on `EcomInvoice`, `GymBill`, and `LaundryBill`).
- **Footer:** Each template includes a signature eco-friendly message (`SAVE PAPER SAVE NATURE !!` / `THANKS FOR YOUR VISIT! HAPPY JOURNEY`) followed by the timestamp.

---

## 6. Generated Sample Reference PDFs

All 4 reference PDFs have been generated with the exact requested sample data and dimensions:

1. [sample_template1_retro_pixel.pdf](file:///c:/Users/bhavishya%20jain/random/bill-generator/sample_pdfs/sample_template1_retro_pixel.pdf) — Retro Pixel font (`Press Start 2P`), 400px width.
2. [sample_template2_modern_pos.pdf](file:///c:/Users/bhavishya%20jain/random/bill-generator/sample_pdfs/sample_template2_modern_pos.pdf) — Modern POS Thermal format, 400px width.
3. [sample_template3_monospace.pdf](file:///c:/Users/bhavishya%20jain/random/bill-generator/sample_pdfs/sample_template3_monospace.pdf) — Monospaced typewriter receipt, 360px width.
4. [sample_template4_80mm_pos_slip.pdf](file:///c:/Users/bhavishya%20jain/random/bill-generator/sample_pdfs/sample_template4_80mm_pos_slip.pdf) — Standard 80mm thermal slip (Default), 302px width.

---

## 7. 1:1 Working Replica Deployed in Workspace

A complete, self-contained working replica has been built in `c:\Users\bhavishya jain\random\bill-generator`:
- [index.html](file:///c:/Users/bhavishya%20jain/random/bill-generator/index.html): Responsive dual-column web interface matching portal layout.
- [app.js](file:///c:/Users/bhavishya%20jain/random/bill-generator/app.js): Core calculation engine, state manager, template renderers, and continuous roll PDF export.
- [templates.css](file:///c:/Users/bhavishya%20jain/random/bill-generator/templates.css): Exact CSS rules extracted from the production site for all 4 templates.
- [style.css](file:///c:/Users/bhavishya%20jain/random/bill-generator/style.css): Main application stylesheet.
- [crumpled-bg.png](file:///c:/Users/bhavishya%20jain/random/bill-generator/crumpled-bg.png): Authentic high-resolution crumpled paper texture extracted from `https://template-engine.web.app/img/img.png`.
