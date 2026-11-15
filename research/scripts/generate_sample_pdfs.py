import os
import subprocess

# Sample data requested by user
sample_data = {
    "restaurantName": "The Spice Garden",
    "restaurantAddress": "123 MG Road, Bangalore, Karnataka - 560001",
    "cinSelected": "2",
    "cin": "29AABCU9603R1ZX",
    "tableNo": "T-5",
    "invoiceId": "4821",
    "billDate": "15 Nov 2026",
    "billTime": "13:30",
    "customerName": "Rahul Sharma",
    "currencySymbol": "₹",
    "paymentMethod": "Cash",
    "taxRate": 10,
    "cgstRate": 5,
    "sgstRate": 5,
    "items": [
        {"desc": "Paneer Butter Masala", "qty": 2, "price": 350, "total": 700},
        {"desc": "Garlic Naan", "qty": 4, "price": 60, "total": 240},
        {"desc": "Mango Lassi", "qty": 2, "price": 120, "total": 240},
        {"desc": "Veg Biryani", "qty": 1, "price": 280, "total": 280}
    ],
    "subtotal": 1460,
    "cgstAmount": 73.00,
    "sgstAmount": 73.00,
    "taxableAmount": 146.00,
    "grandTotal": 1606.00
}

chrome_path = r"C:\Program Files\Google\Chrome\Application\chrome.exe"

os.makedirs("sample_pdfs", exist_ok=True)

# Generate HTML for Template 1
def make_t1_html(crambled=False):
    d = sample_data
    items_rows = "".join([
        f'<tr><td>{it["desc"]}</td><td style="text-align:center;">{it["qty"]}</td><td style="text-align:right;">{d["currencySymbol"]} {it["price"]}</td><td style="text-align:right;">{d["currencySymbol"]} {it["total"]}</td></tr>'
        for it in d["items"]
    ])
    bg_class = "crambled-bg" if crambled else ""
    return f'''<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../templates.css">
<style>
@page {{
  size: 4.1667in 6.5in !important;
  margin: 0 !important;
}}
html, body {{
  margin: 0 !important;
  padding: 0 !important;
  background: transparent;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}}
</style>
</head>
<body>
<div class="t1-wrap {bg_class}">
  <p class="t1-top">WELCOME!!!</p>
  <p class="t1-top" style="margin: 4px;"><span>GST No {d["cin"]}</span></p>
  <p class="t1-top" style="font-size: 12px !important; font-weight: bold;">{d["restaurantName"]}</p>
  <p class="t1-top">{d["restaurantAddress"]}</p>
  <p class="t1-top" style="margin-top: 6px; margin-bottom: 8px;">Original Receipt</p>
  <div class="t1-table-element"><p style="margin: 4px 0;">Date: {d["billDate"]}</p><p style="margin: 4px 0;">Time: {d["billTime"]}</p></div>
  <div class="t1-table-element"><p style="margin: 4px 0;">Customer: {d["customerName"]}</p></div>
  <div class="t1-table-element"><p style="margin: 4px 0;">Table: #{d["tableNo"]}</p></div>
  <div class="t1-table1"><div class="t1-table-element"><p style="margin: 4px 0;">Receipt No.: {d["invoiceId"]}</p></div></div>
  <table class="t1-table">
    <thead>
      <tr style="border-bottom: 1px dashed #000;"><th style="text-align: left; padding: 4px 0;">Item</th><th style="text-align: center; padding: 4px 0;">Qty</th><th style="text-align: right; padding: 4px 0;">Price</th><th style="text-align: right; padding: 4px 0;">Total</th></tr>
    </thead>
    <tbody>{items_rows}</tbody>
  </table>
  <div class="t1-table-element" style="margin-top: 14px;"><p style="margin-left: auto;">Sub Total: {d["currencySymbol"]} {d["subtotal"]}</p></div>
  <div class="t1-table-element" style="margin-top: 4px;"><p style="margin-left: auto;">CGST: {d["cgstRate"]}% {d["currencySymbol"]} {d["cgstAmount"]:.2f}</p></div>
  <div class="t1-table-element" style="margin-top: 4px;"><p style="margin-left: auto;">SGST: {d["sgstRate"]}% {d["currencySymbol"]} {d["sgstAmount"]:.2f}</p></div>
  <div class="t1-table-element" style="margin-top: 6px; border-top: 1px dashed #000; padding-top: 6px;"><p style="margin-left: auto; font-size: 11px; font-weight: bold;">TOTAL: {d["currencySymbol"]} {d["grandTotal"]:.0f}</p></div>
  <div class="t1-bottom" style="margin-top: 16px;"><p style="margin: 4px 0;">Paid By: {d["paymentMethod"]}</p><p style="margin: 6px 0;">***THANK YOU***</p><p style="margin: 4px 0;">HAVE A NICE DAY</p></div>
</div>
</body>
</html>'''

# Generate HTML for Template 2
def make_t2_html(crambled=False):
    d = sample_data
    items_rows = "".join([
        f'<tr><td>{it["desc"]}</td><td>{d["currencySymbol"]} {it["price"]}</td><td style="text-align:center;">{it["qty"]}</td><td style="text-align:right;">{d["currencySymbol"]} {it["total"]}</td></tr>'
        for it in d["items"]
    ])
    bg_class = "crambled-bg" if crambled else ""
    return f'''<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../templates.css">
<style>
@page {{
  size: 4.1667in 6.5in !important;
  margin: 0 !important;
}}
html, body {{
  margin: 0 !important;
  padding: 0 !important;
  background: transparent;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}}
</style>
</head>
<body>
<div class="t2-wrap {bg_class}">
  <div class="t2-invoice-top">
    <div class="t2-company-name">{d["restaurantName"]}</div>
    <div class="t2-company-address">{d["restaurantAddress"]}</div>
    <div class="t2-company-address" style="margin-top: 2px;">GST No {d["cin"]}</div>
  </div>
  <div class="t2-invoice-body">
    <div class="t2-invoice-heading"><span>Receipt</span></div>
    <ul class="t2-list">
      <li><div class="t2-list-title">Name:</div><div class="t2-list-desc">{d["customerName"]}</div></li>
      <li class="t2-text-right"><div class="t2-list-title">Invoice No:</div><div class="t2-list-desc">{d["invoiceId"]}</div></li>
      <li><div class="t2-list-title">Table:</div><div class="t2-list-desc">#{d["tableNo"]}</div></li>
      <li class="t2-text-right"><div class="t2-list-title">Date:</div><div class="t2-list-desc">{d["billDate"]}</div></li>
    </ul>
    <table class="t2-invoice-table">
      <thead><tr><th>Item</th><th>Price</th><th style="text-align:center;">Qty</th><th style="text-align:right;">Total</th></tr></thead>
      <tbody>{items_rows}</tbody>
    </table>
    <div class="t2-bill-list">
      <div class="t2-bill-list-in"><div class="t2-bill-title">Sub-Total:</div><div class="t2-bill-value">{d["currencySymbol"]} {d["subtotal"]:.2f}</div></div>
      <div class="t2-bill-list-in"><div class="t2-bill-title">CGST:</div><div class="t2-bill-value">{d["cgstRate"]}% ({d["currencySymbol"]} {d["cgstAmount"]:.2f})</div></div>
      <div class="t2-bill-list-in"><div class="t2-bill-title">SGST:</div><div class="t2-bill-value">{d["sgstRate"]}% ({d["currencySymbol"]} {d["sgstAmount"]:.2f})</div></div>
      <div class="t2-invoice-seperator"></div>
      <div class="t2-bill-list-in" style="font-weight: 700; font-size: 13px;"><div class="t2-bill-title" style="color: #111;">Mode: {d["paymentMethod"]}</div><div class="t2-bill-value">Total: {d["currencySymbol"]} {d["grandTotal"]:.2f}</div></div>
    </div>
    <div class="t2-sample-text">**SAVE PAPER SAVE NATURE !!<br/>Time: {d["billTime"]}</div>
  </div>
</div>
</body>
</html>'''

# Generate HTML for Template 3
def make_t3_html(crambled=False):
    d = sample_data
    items_rows = "".join([
        f'<div class="t3-item"><span style="flex:2;">{it["desc"]}</span><span style="flex:1;text-align:center;">{it["qty"]}</span><span style="flex:1;text-align:right;">{d["currencySymbol"]} {it["price"]}</span><span style="flex:1;text-align:right;">{d["currencySymbol"]} {it["total"]}</span></div>'
        for it in d["items"]
    ])
    bg_class = "crambled-bg" if crambled else ""
    return f'''<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../templates.css">
<style>
@page {{
  size: 3.75in 6.5in !important;
  margin: 0 !important;
}}
html, body {{
  margin: 0 !important;
  padding: 0 !important;
  background: transparent;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}}
</style>
</head>
<body>
<div class="t3-wrap {bg_class}">
  <div class="t3-business-name">{d["restaurantName"]}</div>
  <div class="t3-address">{d["restaurantAddress"]}</div>
  <p class="t3-top">GST No: {d["cin"]}</p>
  <div class="t3-divider"></div>
  <div class="t3-items">
    <div class="t3-item header"><span style="flex:2;">Item</span><span style="flex:1;text-align:center;">Qty</span><span style="flex:1;text-align:right;">Price</span><span style="flex:1;text-align:right;">Subtotal</span></div>
    {items_rows}
  </div>
  <div class="t3-divider"></div>
  <div class="t3-summary">
    <div class="t3-item"><span>Sub Total</span><span>{d["currencySymbol"]} {d["subtotal"]:.2f}</span></div>
    <div class="t3-taxitem">
      <p style="margin-bottom:2px;">CGST: {d["cgstRate"]}% &nbsp; {d["currencySymbol"]} {d["cgstAmount"]:.2f}</p>
      <p>SGST: {d["sgstRate"]}% &nbsp; {d["currencySymbol"]} {d["sgstAmount"]:.2f}</p>
    </div>
  </div>
  <div class="t3-divider"></div>
  <div class="t3-total-section"><strong>TOTAL</strong><strong>{d["currencySymbol"]} {d["grandTotal"]:.2f}</strong></div>
  <div class="t3-divider"></div>
  <p class="t3-paid">Paid By: <span>{d["paymentMethod"]}</span></p>
  <p class="t3-meta">{d["billDate"]} : {d["billTime"]}<br/>Receipt No: {d["invoiceId"]}<br/>Table No: {d["tableNo"]}<br/>Customer : {d["customerName"]}</p>
  <p class="t3-thankyou">SAVE PAPER SAVE NATURE !!<br/>Thank You For Supporting<br/>Local Business!</p>
</div>
</body>
</html>'''

# Generate HTML for Template 4
def make_t4_html(crambled=False):
    d = sample_data
    items_rows = "".join([
        f'<div class="t4-item"><span class="t4-col-desc">{it["desc"]}</span><span class="t4-col-qty">{it["qty"]}</span><span class="t4-col-rate">{it["price"]:.2f}</span><span class="t4-col-amount">{it["total"]:.2f}</span></div>'
        for it in d["items"]
    ])
    bg_class = "crambled-bg" if crambled else ""
    return f'''<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="../templates.css">
<style>
@page {{
  size: 3.1458in 6.5in !important;
  margin: 0 !important;
}}
html, body {{
  margin: 0 !important;
  padding: 0 !important;
  background: transparent;
  -webkit-print-color-adjust: exact !important;
  print-color-adjust: exact !important;
}}
</style>
</head>
<body>
<div class="t4-wrap {bg_class}">
  <div class="t4-business-name">{d["restaurantName"]}</div>
  <div class="t4-address">{d["restaurantAddress"]}</div>
  <div class="t4-meta-center">GSTIN: {d["cin"]}</div>
  <div class="t4-meta-center">TAX INVOICE</div>
  <div class="t4-divider compact"></div>
  <div class="t4-meta-row"><span>BILL NO: {d["invoiceId"]}</span><span>DATE: {d["billDate"]}</span></div>
  <div class="t4-meta-row"><span>CUST: {d["customerName"]}</span><span>TABLE: {d["tableNo"]}</span></div>
  <div class="t4-divider"></div>
  <div class="t4-items">
    <div class="t4-item header"><span class="t4-col-desc">DESCRIPTION</span><span class="t4-col-qty">QTY</span><span class="t4-col-rate">RATE</span><span class="t4-col-amount">AMOUNT</span></div>
    <div class="t4-divider compact"></div>
    {items_rows}
  </div>
  <div class="t4-divider"></div>
  <div class="t4-summary">
    <div class="t4-summary-row"><span>SUB TOTAL</span><span>{d["currencySymbol"]} {d["subtotal"]:.2f}</span></div>
    <div class="t4-summary-row"><span>CGST @ {d["cgstRate"]}%</span><span>{d["currencySymbol"]} {d["cgstAmount"]:.2f}</span></div>
    <div class="t4-summary-row"><span>SGST @ {d["sgstRate"]}%</span><span>{d["currencySymbol"]} {d["sgstAmount"]:.2f}</span></div>
    <div class="t4-summary-row t4-rounded"><span>( + ) PETC ROUNDED</span></div>
  </div>
  <div class="t4-divider"></div>
  <div class="t4-total-section"><strong>TOTAL</strong><strong>{d["currencySymbol"]} {d["grandTotal"]:.2f}</strong></div>
  <div class="t4-divider"></div>
  <p class="t4-tax-footnote">ABOVE PRICES INCLUDE TAXES</p>
  <div class="t4-gst-total">
    <div class="t4-summary-row"><span>TOTAL GST</span><span>{d["currencySymbol"]} {d["taxableAmount"]:.2f}</span></div>
    <div class="t4-summary-row"><span>NON-TAXABLE</span><span>{d["currencySymbol"]} 0.00</span></div>
  </div>
  <div class="t4-divider"></div>
  <p class="t4-paid">PAID BY: <span>{d["paymentMethod"].upper()}</span></p>
  <p class="t4-thankyou">THANKS FOR YOUR VISIT! HAPPY JOURNEY</p>
  <p class="t4-receipt-time">{d["billTime"]}</p>
</div>
</body>
</html>'''

templates = {
    "sample_template1.html": make_t1_html(False),
    "sample_template2.html": make_t2_html(False),
    "sample_template3.html": make_t3_html(False),
    "sample_template4.html": make_t4_html(False),
    "sample_template4_crambled.html": make_t4_html(True),
}

for name, html in templates.items():
    path = os.path.join("sample_pdfs", name)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print(f"Wrote {path}")

# Run headless Chrome to convert each HTML to PDF
for name in templates.keys():
    html_path = os.path.abspath(os.path.join("sample_pdfs", name))
    pdf_name = name.replace(".html", ".pdf")
    pdf_path = os.path.abspath(os.path.join("sample_pdfs", pdf_name))
    
    cmd = [
        chrome_path,
        "--headless=new",
        "--disable-gpu",
        "--no-pdf-header-footer",
        f"--print-to-pdf={pdf_path}",
        html_path
    ]
    try:
        subprocess.run(cmd, check=True, timeout=15)
        print(f"Generated {pdf_name} ({os.path.getsize(pdf_path)} bytes)")
    except Exception as e:
        print(f"Failed to generate {pdf_name}: {e}")
