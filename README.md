# Restaurant Bill Generator (1:1 Production Replica)

A lightweight, production-grade 1:1 client-side replica of the restaurant bill generator workflow from [portal.billgenerator.in/restaurant-bill](https://portal.billgenerator.in/restaurant-bill).

Engineered with zero external backend dependencies, real-time reactive live preview, continuous-typing input handling, and high-resolution (300 DPI) zero-clipping PDF generation.

---

## 📁 Production Directory Structure

```text
bill-generator/
│
├── index.html                  # Semantic, accessible HTML5 single-page application
├── package.json                # Project configuration and local runner scripts
├── README.md                   # Complete architectural and operational documentation
│
├── assets/                     # Static media and design assets
│   └── images/
│       └── crumpled-bg.png     # Authentic high-resolution crumpled paper texture (349 KB)
│
├── css/                        # Modular stylesheet architecture
│   ├── main.css                # Application UI, responsive split layout, controls, toasts
│   └── templates.css           # Pixel-perfect scoped CSS for all 4 receipt templates
│
├── js/                         # Modular JavaScript application architecture
│   ├── config.js               # Application constants, defaults, and currency/date utilities
│   ├── calculator.js           # Pure financial computation engine (subtotal, GST split, totals)
│   ├── templates.js            # Decompiled template renderers (Templates 1 to 4)
│   ├── pdf.js                  # 300 DPI continuous-roll html2canvas + jsPDF export engine
│   └── app.js                  # Reactive state orchestrator, DOM event handlers, validation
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
    └── sample_template4_80mm_pos_slip.pdf
```

---

## 🧾 Supported Bill Templates

All four templates are faithfully reverse-engineered from the original Vue template engine (`template-engine.web.app`):

| Template | Name | Font Family | Default Width | Key Visual Features |
| :--- | :--- | :--- | :--- | :--- |
| **Template 1** | Retro Pixel | `Press Start 2P` | `400px` | 8-bit dot-matrix arcade receipt aesthetic, uppercase headers, dashed dividers. |
| **Template 2** | Modern POS Thermal | `Inter` (sans-serif) | `400px` | Crisp modern thermal slip, uppercase company name, detailed tabular grid with subtotal/tax summary. |
| **Template 3** | Typewriter Monospace | `Courier New` | `360px` | Mechanical typewriter monospace styling, dashed borders, compact layout. |
| **Template 4** | Compact 80mm Slip *(Default)* | System Sans / Inter | `302px` | Standard retail 80mm roll, bold restaurant name, classic thermal paper alignment. |

> **Style Variant:** All templates support both **Normal (Clean Paper)** and **Crambled (Realistic Crumpled Texture)** via authentic texture blending (`background-blend-mode: multiply`).

---

## 🧮 Calculation Engine

The calculation engine in `js/calculator.js` mirrors the exact financial logic:

1. **Line Item Total:**
   $$\text{item.total} = \text{quantity} \times \text{itemPrice}$$
2. **Subtotal:**
   $$\text{subtotal} = \sum_{i=1}^{n} \text{item}[i]\text{.total}$$
3. **GST Tax Split (CGST & SGST):**
   $$\text{taxRate} = \text{User specified tax percentage (e.g. 10\%)}$$
   $$\text{CGST Rate} = \frac{\text{taxRate}}{2},\quad \text{SGST Rate} = \frac{\text{taxRate}}{2}$$
   $$\text{Taxable Amount} = \text{subtotal} \times \left(\frac{\text{taxRate}}{100}\right)$$
   $$\text{CGST Amount} = \frac{\text{Taxable Amount}}{2},\quad \text{SGST Amount} = \frac{\text{Taxable Amount}}{2}$$
4. **Grand Total:**
   $$\text{Grand Total} = \text{subtotal} + \text{Taxable Amount}$$

---

## 🖨️ PDF & Thermal Print Architecture

### Zero-Clipping Continuous-Roll PDF
Standard PDF libraries slice pages into arbitrary A4/Letter heights, causing awkward page breaks and right-margin clipping. This implementation uses a custom continuous-roll pipeline:
- **Renderer:** Direct `html2canvas` rasterization at $3\times$ scale (300 DPI).
- **Geometry:** Dynamically derives exact point dimensions ($1\text{ px} = 0.75\text{ pt}$):
  $$\text{widthPt} = \text{target.offsetWidth} \times 0.75$$
  $$\text{heightPt} = \text{target.offsetHeight} \times 0.75$$
- **PDF Construction:** Generates an exact custom-sized page matching `[widthPt, heightPt]` with `0` margin, guaranteeing zero side-clipping and zero page breaks.

### Direct Thermal Printer Support (`Ctrl+P` / Print Button)
Uses dynamic `@media print` rules:
```css
@media print {
  body * { visibility: hidden; }
  #print-target, #print-target * { visibility: visible; }
  #print-target { position: absolute; left: 0; top: 0; margin: 0 !important; }
}
```

---

## 🚀 Running the Project

Because the application is 100% self-contained standard web technology, you can run it with any static server:

```bash
# Using npx serve (recommended)
npx serve .

# Or using Python 3
python -m http.server 5500

# Or with VS Code Live Server
# Right-click index.html -> "Open with Live Server"
```

Open `http://localhost:5500/` or `http://localhost:3000/` in your browser.
