# Multi-Format Bill Generator (Restaurant & Super Store)

A lightweight, production-grade 1:1 client-side suite for generating dining and retail receipts, reverse-engineered from [portal.billgenerator.in/restaurant-bill](https://portal.billgenerator.in/restaurant-bill) and [portal.billgenerator.in/grocery-bill](https://portal.billgenerator.in/grocery-bill).

Engineered with zero external server dependencies, reactive live previews, continuous-typing input handling, and high-resolution (300 DPI) zero-clipping PDF generation.

---

## 🚀 Navigation & Available Pages

- **🍽️ Restaurant Bill Generator:** [`index.html`](file:///c:/Users/bhavishya%20jain/random/bill-generator/index.html) (Food bills, dining receipts, tables, CGST/SGST)
- **🛒 Super Store & Grocery Bill Generator:** [`grocery.html`](file:///c:/Users/bhavishya%20jain/random/bill-generator/grocery.html) (Supermarkets, chips, drinks, ice cream, flour, chocolate, oil, butter, FSSAI licenses, savings breakdowns)

Users can seamlessly toggle between both generators with 1 click using the top navigation bar.

---

## 📁 Production Directory Structure

```text
bill-generator/
│
├── index.html                  # Restaurant Bill Generator application
├── grocery.html                # Super Store & Grocery Bill Generator application
├── package.json                # Project configuration and local runner scripts
├── README.md                   # Complete architectural and operational documentation
│
├── assets/                     # Static media and design assets
│   └── images/
│       └── crumpled-bg.png     # Authentic high-resolution crumpled paper texture (349 KB)
│
├── css/                        # Modular stylesheet architecture
│   ├── main.css                # Application UI, responsive split layout, controls, toasts, tabs
│   ├── templates.css           # Pixel-perfect scoped CSS for 4 Restaurant receipt templates
│   └── grocery-templates.css   # Pixel-perfect scoped CSS for 3 Super Store receipt templates
│
├── js/                         # Modular JavaScript application architecture
│   ├── config.js               # Restaurant defaults, currencies, and helpers
│   ├── calculator.js           # Restaurant financial computation engine
│   ├── templates.js            # Decompiled Restaurant template renderers (1 to 4)
│   ├── grocery-config.js       # Grocery presets (chips, drinks, ice cream, oil, etc.), FSSAI, Phone
│   ├── grocery-calculator.js   # Grocery financial & savings computation engine
│   ├── grocery-templates.js    # Decompiled Grocery template renderers (Mart 1, Mart 2, DMart 3)
│   ├── grocery-app.js          # Reactive Grocery state orchestrator & quick product adders
│   ├── pdf.js                  # Shared 300 DPI continuous-roll html2canvas + jsPDF engine
│   └── app.js                  # Reactive Restaurant state orchestrator
│
├── docs/                       # Technical specifications and reverse-engineering reports
│   └── ARCHITECTURE.md         # In-depth reverse-engineering findings and component mapping
│
├── research/                   # Archived reverse-engineering extraction artifacts
│   ├── chunks/                 # Extracted Next.js chunks and Vue template engine modules
│   └── scripts/                # Analysis scripts used during REA investigation
│
└── sample_pdfs/                # Reference PDFs and standalone HTML fixtures
    ├── sample_template1_retro_pixel.pdf
    ├── sample_template2_modern_pos.pdf
    ├── sample_template3_monospace.pdf
    ├── sample_template4_80mm_pos_slip.pdf
    ├── sample_mart_template1_space_mono.pdf
    ├── sample_mart_template2_modern_tabular.pdf
    └── sample_mart_template3_80mm_pos_slip.pdf
```

---

## 🧾 Supported Receipt Templates

### 🍽️ Restaurant Templates ([`index.html`](file:///c:/Users/bhavishya%20jain/random/bill-generator/index.html))
1. **Template 1 (Retro Pixel):** 8-bit arcade receipt aesthetic (`Press Start 2P`, 400px width).
2. **Template 2 (Modern POS Thermal):** Crisp modern thermal invoice with uppercase branding (`Inter`, 400px width).
3. **Template 3 (Typewriter Monospace):** Mechanical typewriter receipt styling (`Courier New`, 360px width).
4. **Template 4 (Compact 80mm Slip):** Standard retail thermal roll layout (System Sans / Inter, 302px width).

### 🛒 Super Store & Grocery Templates ([`grocery.html`](file:///c:/Users/bhavishya%20jain/random/bill-generator/grocery.html))
1. **Template 1 (Classic Mart Receipt):** Monospaced retail slip with dashed borders, Particulars, Rate, Qty, Amount, CGST/SGST split, Net Amount (`Space Mono`, 450px width).
2. **Template 2 (Modern Supermarket Invoice):** Tabular invoice with item serial numbers, highlighted Sub Total, dedicated **Total Savings (in ₹ and %)** green badge, and Net Amount (`Arial Tabular`, 450px width).
3. **Template 3 (80mm Continuous POS Roll):** Authentic supermarket / hypermarket thermal roll (D-Mart & Reliance Fresh format) featuring HSN codes, items count, total quantity, total savings, and barcode simulation (`Consolas`, 302px width).

> **Texture Options:** Both generators support clean paper and authentic crumpled receipt paper via CSS multiply texture blending.

---

## 🧮 Calculation Engine

1. **Line Item Total:**
   $$\text{item.total} = \text{quantity} \times \text{itemPrice}$$
2. **Subtotal:**
   $$\text{subtotal} = \sum_{i=1}^{n} \text{item}[i]\text{.total}$$
3. **GST Tax Split (CGST & SGST):**
   $$\text{CGST Rate} = \frac{\text{taxRate}}{2},\quad \text{SGST Rate} = \frac{\text{taxRate}}{2}$$
   $$\text{Taxable Amount} = \text{subtotal} \times \left(\frac{\text{taxRate}}{100}\right)$$
   $$\text{CGST Amount} = \frac{\text{Taxable Amount}}{2},\quad \text{SGST Amount} = \frac{\text{Taxable Amount}}{2}$$
4. **Grand Total:**
   $$\text{Grand Total} = \text{subtotal} + \text{Taxable Amount}$$

---

## 🖨️ PDF & Thermal Print Architecture

- **High Resolution:** Captured at $3\times$ scale (300 DPI) using direct `html2canvas` rasterization.
- **Continuous-Roll Dimensions:** Page sizing matches the natural rendered content bounds with zero margin, eliminating right-side clipping and accidental page splitting.
- **Thermal Printer Support (`Ctrl+P`):** Native thermal printer support via `@media print` rules.

---

## 🚀 Running the Project

```bash
# Start a static web server
npx serve .

# Or using Python
python -m http.server 5500
```

Open:
- Restaurant Bill Generator: `http://localhost:5500/index.html`
- Super Store Bill Generator: `http://localhost:5500/grocery.html`
