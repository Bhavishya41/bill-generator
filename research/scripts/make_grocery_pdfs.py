import os
from reportlab.lib.units import mm
from reportlab.pdfgen import canvas

os.makedirs("sample_pdfs", exist_ok=True)

grocery_items = [
    ("Lay's Classic Salted Chips 50g", 3, 20.00, 60.00),
    ("Coca-Cola Soft Drink 750ml", 2, 45.00, 90.00),
    ("Amul Vanilla Magic Ice Cream 1L", 1, 180.00, 180.00),
    ("Aashirvaad Chakki Atta 5kg", 1, 265.00, 265.00),
    ("Cadbury Dairy Milk Silk 150g", 2, 175.00, 350.00),
    ("Fortune Sunlite Sunflower Oil 1L", 2, 145.00, 290.00),
    ("Amul Pasteurised Butter 500g", 1, 275.00, 275.00)
]

subtotal = sum(i[3] for i in grocery_items) # 1510.00
tax_rate = 5.0
taxable_amt = subtotal * (tax_rate / 100) # 75.50
cgst_amt = taxable_amt / 2 # 37.75
sgst_amt = taxable_amt / 2 # 37.75
grand_total = subtotal + taxable_amt # 1585.50

def draw_dashed_line(c, x1, y, x2):
    c.setDash(2, 2)
    c.setLineWidth(0.6)
    c.line(x1, y, x2, y)
    c.setDash([])

# =========================================================================
# Mart Template 1: Classic Space Mono Supermarket Receipt (450px = 119mm)
# =========================================================================
def make_mart1_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_mart_template1_space_mono.pdf")
    w, h = 119 * mm, 190 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0, 0, 0)

    y = h - 12 * mm
    c.setFont("Courier-Bold", 13)
    c.drawCentredString(w/2, y, "SUPERFRESH HYPERMARKET")
    y -= 5 * mm
    c.setFont("Courier", 8.5)
    c.drawCentredString(w/2, y, "Shop 12-15, Commercial Complex, Sector 21")
    y -= 4 * mm
    c.drawCentredString(w/2, y, "Bangalore, Karnataka - 560034 | Ph: 9876543210")
    y -= 4 * mm
    c.drawCentredString(w/2, y, "GST No.: 29AABCS8892F1ZN | FSSAI: 10014011001895")
    y -= 5 * mm
    c.setFont("Courier-Bold", 9.5)
    c.drawCentredString(w/2, y, "RETAIL INVOICE")
    y -= 4 * mm
    c.setFont("Courier", 8)
    c.drawString(10 * mm, y, "BILL NO: 4892")
    y -= 3.5 * mm
    c.drawString(10 * mm, y, "BILL DATE: 15 Nov 2026")
    c.drawRightString(w - 10 * mm, y, "TIME: 14:30")
    y -= 4 * mm

    draw_dashed_line(c, 10 * mm, y, w - 10 * mm)
    y -= 3.5 * mm
    c.setFont("Courier-Bold", 8)
    c.drawString(10 * mm, y, "Particulars")
    c.drawRightString(68 * mm, y, "Rate")
    c.drawCentredString(80 * mm, y, "Qty")
    c.drawRightString(w - 10 * mm, y, "Amount")
    y -= 1.5 * mm
    draw_dashed_line(c, 10 * mm, y, w - 10 * mm)
    y -= 4 * mm

    c.setFont("Courier", 7.5)
    for name, qty, rate, tot in grocery_items:
        c.drawString(10 * mm, y, name[:26])
        c.drawRightString(68 * mm, y, f"Rs {rate:.0f}")
        c.drawCentredString(80 * mm, y, str(qty))
        c.drawRightString(w - 10 * mm, y, f"Rs {tot:.0f}")
        y -= 4 * mm

    y -= 1 * mm
    draw_dashed_line(c, 10 * mm, y, w - 10 * mm)
    y -= 3.5 * mm
    c.setFont("Courier-Bold", 8)
    c.drawString(45 * mm, y, "Total")
    c.drawRightString(w - 10 * mm, y, f"Rs {subtotal:.0f}")
    y -= 3.5 * mm
    c.setFont("Courier", 8)
    c.drawString(45 * mm, y, "CGST 2.5%")
    c.drawRightString(w - 10 * mm, y, f"Rs {cgst_amt:.2f}")
    y -= 3.5 * mm
    c.drawString(45 * mm, y, "SGST 2.5%")
    c.drawRightString(w - 10 * mm, y, f"Rs {sgst_amt:.2f}")
    y -= 2 * mm
    draw_dashed_line(c, 10 * mm, y, w - 10 * mm)
    y -= 3.5 * mm
    c.setFont("Courier-Bold", 8.5)
    c.drawString(45 * mm, y, "Net Amount")
    c.drawRightString(w - 10 * mm, y, f"Rs {grand_total:.2f}")
    y -= 2 * mm
    draw_dashed_line(c, 10 * mm, y, w - 10 * mm)
    y -= 5 * mm

    c.setFont("Courier", 7.5)
    c.drawCentredString(w/2, y, "Payment Method: UPI | Txn: TXN7849201")
    y -= 3.5 * mm
    c.drawCentredString(w/2, y, "Customer: Rahul Sharma")
    y -= 4 * mm
    c.setFont("Courier-Bold", 8)
    c.drawCentredString(w/2, y, "Thank You ! Please visit again")
    c.save()
    print("Saved:", pdf_path)

# =========================================================================
# Mart Template 2: Modern Tabular Supermarket Invoice (450px = 119mm)
# =========================================================================
def make_mart2_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_mart_template2_modern_tabular.pdf")
    w, h = 119 * mm, 195 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0, 0, 0)

    y = h - 12 * mm
    c.setFont("Helvetica-Bold", 13)
    c.drawCentredString(w/2, y, "SUPERFRESH HYPERMARKET")
    y -= 4.5 * mm
    c.setFont("Helvetica", 8)
    c.drawCentredString(w/2, y, "Shop 12-15, Commercial Complex, Sector 21, Bangalore")
    y -= 3.5 * mm
    c.drawCentredString(w/2, y, "GSTIN: 29AABCS8892F1ZN | FSSAI No.: 10014011001895")
    y -= 3.5 * mm
    c.drawCentredString(w/2, y, "Date: 15 Nov 2026 | Time: 14:30 | Bill #: 4892")
    y -= 4 * mm
    draw_dashed_line(c, 10 * mm, y, w - 10 * mm)
    y -= 4 * mm

    c.setFont("Helvetica-Bold", 7.5)
    c.drawString(10 * mm, y, "Sn.")
    c.drawString(17 * mm, y, "Item Name")
    c.drawCentredString(72 * mm, y, "Qty")
    c.drawRightString(88 * mm, y, "Net Amt")
    c.drawRightString(w - 10 * mm, y, "Total")
    y -= 1.5 * mm
    c.setLineWidth(0.5)
    c.line(10 * mm, y, w - 10 * mm, y)
    y -= 4 * mm

    c.setFont("Helvetica", 7.5)
    for idx, (name, qty, rate, tot) in enumerate(grocery_items, 1):
        c.drawString(10 * mm, y, str(idx))
        c.drawString(17 * mm, y, name[:28])
        c.drawCentredString(72 * mm, y, str(qty))
        c.drawRightString(88 * mm, y, f"Rs {rate:.0f}")
        c.drawRightString(w - 10 * mm, y, f"Rs {tot:.0f}")
        y -= 4 * mm

    y -= 2 * mm
    # Highlight subtotal
    c.setFillColorRGB(0.98, 0.74, 0.01, 0.3)
    c.rect(10 * mm, y - 5 * mm, w - 20 * mm, 6.5 * mm, fill=1, stroke=0)
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Helvetica-Bold", 8)
    c.drawString(13 * mm, y - 1 * mm, "Sub Total")
    c.drawRightString(w - 13 * mm, y - 1 * mm, f"Rs {subtotal:.0f}")
    y -= 9 * mm

    # Savings box
    c.setStrokeColorRGB(0, 0.8, 0)
    c.setDash(2, 2)
    c.rect(10 * mm, y - 8 * mm, w - 20 * mm, 9 * mm, stroke=1, fill=0)
    c.setDash([])
    c.setFillColorRGB(0, 0.5, 0)
    c.setFont("Helvetica-Bold", 7.5)
    c.drawString(13 * mm, y - 3 * mm, "Total Saving In Rs:")
    c.drawRightString(w - 13 * mm, y - 3 * mm, f"Rs {taxable_amt:.2f}")
    c.drawString(13 * mm, y - 7 * mm, "Total Saving In %:")
    c.drawRightString(w - 13 * mm, y - 7 * mm, f"{tax_rate:.2f}%")
    y -= 12 * mm

    # Total Highlight
    c.setFillColorRGB(0.98, 0.74, 0.01, 0.45)
    c.rect(10 * mm, y - 5.5 * mm, w - 20 * mm, 7 * mm, fill=1, stroke=0)
    c.setFillColorRGB(0, 0, 0)
    c.setFont("Helvetica-Bold", 9)
    c.drawString(13 * mm, y - 1 * mm, "Total")
    c.drawRightString(w - 13 * mm, y - 1 * mm, f"Rs {grand_total:.2f}")
    y -= 10 * mm

    c.setFont("Helvetica", 7.5)
    c.drawCentredString(w/2, y, "Payment Method: UPI | Transaction ID: TXN7849201")
    y -= 3.5 * mm
    c.drawCentredString(w/2, y, "Customer: Rahul Sharma")
    y -= 4 * mm
    c.setFont("Helvetica-Bold", 8)
    c.drawCentredString(w/2, y, "Thank You ! Please visit again")
    c.save()
    print("Saved:", pdf_path)

# =========================================================================
# Mart Template 3: Authentic 80mm Continuous POS Roll (302px = 80mm)
# =========================================================================
def make_mart3_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_mart_template3_80mm_pos_slip.pdf")
    w, h = 80 * mm, 195 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0, 0, 0)

    y = h - 10 * mm
    c.setFont("Courier-Bold", 10)
    c.drawCentredString(w/2, y, "SUPERFRESH HYPERMARKET")
    y -= 3.5 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3.5 * mm
    c.setFont("Courier", 6.5)
    c.drawCentredString(w/2, y, "GSTIN: 29AABCS8892F1ZN | FSSAI: 10014011001895")
    y -= 3 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3.5 * mm
    c.setFont("Courier-Bold", 8)
    c.drawCentredString(w/2, y, "TAX INVOICE")
    y -= 3.5 * mm
    c.setFont("Courier", 6.5)
    c.drawString(5 * mm, y, "Invoice No: 4892")
    c.drawRightString(w - 5 * mm, y, "15 Nov 2026 14:30")
    y -= 3 * mm
    c.drawString(5 * mm, y, "Customer: Rahul Sharma")
    y -= 2.5 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3.5 * mm

    c.setFont("Courier-Bold", 6.5)
    c.drawString(5 * mm, y, "Description")
    c.drawCentredString(46 * mm, y, "Qty")
    c.drawRightString(58 * mm, y, "Rate")
    c.drawRightString(w - 5 * mm, y, "Total")
    y -= 1.5 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3.5 * mm

    c.setFont("Courier", 6)
    for name, qty, rate, tot in grocery_items:
        c.drawString(5 * mm, y, name[:18])
        c.drawCentredString(46 * mm, y, str(qty))
        c.drawRightString(58 * mm, y, f"{rate:.0f}")
        c.drawRightString(w - 5 * mm, y, f"{tot:.0f}")
        y -= 3.5 * mm

    y -= 1 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3 * mm
    c.setFont("Courier-Bold", 6.5)
    c.drawString(5 * mm, y, f"Items: {len(grocery_items)}  Qty: {sum(i[1] for i in grocery_items)}")
    c.drawRightString(w - 5 * mm, y, f"Amt: Rs {grand_total:.2f}")
    y -= 2 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3 * mm
    c.setFillColorRGB(0, 0.5, 0)
    c.drawCentredString(w/2, y, f"*** TOTAL SAVINGS: Rs {taxable_amt:.2f} ***")
    c.setFillColorRGB(0, 0, 0)
    y -= 2 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3 * mm

    c.setFont("Courier", 6.5)
    c.drawString(5 * mm, y, "Subtotal:")
    c.drawRightString(w - 5 * mm, y, f"Rs {subtotal:.2f}")
    y -= 3 * mm
    c.drawString(5 * mm, y, "CGST (2.5%):")
    c.drawRightString(w - 5 * mm, y, f"Rs {cgst_amt:.2f}")
    y -= 3 * mm
    c.drawString(5 * mm, y, "SGST (2.5%):")
    c.drawRightString(w - 5 * mm, y, f"Rs {sgst_amt:.2f}")
    y -= 2 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 3 * mm
    c.setFont("Courier-Bold", 7.5)
    c.drawString(5 * mm, y, "TOTAL AMOUNT:")
    c.drawRightString(w - 5 * mm, y, f"Rs {grand_total:.2f}")
    y -= 3 * mm
    c.setFont("Courier", 6.5)
    c.drawString(5 * mm, y, "Paid By (UPI):")
    c.drawRightString(w - 5 * mm, y, f"Rs {grand_total:.2f}")
    y -= 2.5 * mm
    draw_dashed_line(c, 5 * mm, y, w - 5 * mm)
    y -= 5 * mm

    # Barcode
    c.setFont("Courier", 9)
    c.drawCentredString(w/2, y, "||| | |||| || ||||| ||||| |||")
    y -= 3 * mm
    c.setFont("Courier", 6)
    c.drawCentredString(w/2, y, "* 4892 *")
    y -= 4 * mm
    c.drawCentredString(w/2, y, "THANK YOU FOR SHOPPING WITH US!")
    c.save()
    print("Saved:", pdf_path)

if __name__ == "__main__":
    make_mart1_pdf()
    make_mart2_pdf()
    make_mart3_pdf()
