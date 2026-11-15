import os
from reportlab.lib.units import mm, inch
from reportlab.pdfgen import canvas

os.makedirs("sample_pdfs", exist_ok=True)

# Sample Data
data = {
    "restaurantName": "The Spice Garden",
    "restaurantAddress": "123 MG Road, Bangalore, Karnataka - 560001",
    "cin": "29AABCU9603R1ZX",
    "customerName": "Rahul Sharma",
    "tableNo": "T-5",
    "invoiceId": "4821",
    "date": "15 Nov 2026",
    "time": "13:30",
    "paymentMethod": "CASH",
    "taxRate": 10,
    "cgstRate": 5,
    "sgstRate": 5,
    "subtotal": 1460.00,
    "cgstAmount": 73.00,
    "sgstAmount": 73.00,
    "taxableAmount": 146.00,
    "grandTotal": 1606.00,
    "items": [
        ("Paneer Butter Masala", 2, 350.00, 700.00),
        ("Garlic Naan", 4, 60.00, 240.00),
        ("Mango Lassi", 2, 120.00, 240.00),
        ("Veg Biryani", 1, 280.00, 280.00),
    ]
}

def draw_dashed_line(c, x1, y, x2):
    c.setDash(2, 2)
    c.setLineWidth(0.6)
    c.line(x1, y, x2, y)
    c.setDash([])

def draw_dotted_line(c, x1, y, x2):
    c.setDash(1, 2)
    c.setLineWidth(0.6)
    c.line(x1, y, x2, y)
    c.setDash([])

# =========================================================================
# Template 1: Retro Pixel Dot-Matrix Receipt (Press Start 2P aesthetic)
# Width: 400px = 105.8mm, Height: 165mm
# =========================================================================
def generate_t1_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_template1_retro_pixel.pdf")
    w, h = 105.8 * mm, 165 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0, 0, 0)
    
    y = h - 12 * mm
    c.setFont("Courier-Bold", 10)
    c.drawCentredString(w/2, y, "WELCOME!!!")
    
    y -= 5 * mm
    c.setFont("Courier", 8)
    c.drawCentredString(w/2, y, f"GST No {data['cin']}")
    
    y -= 6 * mm
    c.setFont("Courier-Bold", 11)
    c.drawCentredString(w/2, y, data["restaurantName"].upper())
    
    y -= 4.5 * mm
    c.setFont("Courier", 7.5)
    c.drawCentredString(w/2, y, data["restaurantAddress"])
    
    y -= 5 * mm
    c.setFont("Courier-Bold", 8)
    c.drawCentredString(w/2, y, "Original Receipt")
    
    y -= 6 * mm
    c.setFont("Courier", 8)
    c.drawString(6 * mm, y, f"Date: {data['date']}")
    c.drawRightString(w - 6 * mm, y, f"Time: {data['time']}")
    
    y -= 4 * mm
    c.drawString(6 * mm, y, f"Customer: {data['customerName']}")
    
    y -= 4 * mm
    c.drawString(6 * mm, y, f"Table: #{data['tableNo']}")
    
    y -= 4 * mm
    c.drawString(6 * mm, y, f"Receipt No.: {data['invoiceId']}")
    
    y -= 4 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 4 * mm
    c.setFont("Courier-Bold", 7.5)
    c.drawString(6 * mm, y, "Item")
    c.drawCentredString(55 * mm, y, "Qty")
    c.drawRightString(78 * mm, y, "Price")
    c.drawRightString(w - 6 * mm, y, "Total")
    
    y -= 2 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 4 * mm
    c.setFont("Courier", 7.5)
    for desc, qty, price, tot in data["items"]:
        c.drawString(6 * mm, y, desc)
        c.drawCentredString(55 * mm, y, str(qty))
        c.drawRightString(78 * mm, y, f"Rs {price:.0f}")
        c.drawRightString(w - 6 * mm, y, f"Rs {tot:.0f}")
        y -= 4.5 * mm
        
    y -= 2 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 5 * mm
    c.drawString(6 * mm, y, "Sub Total:")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['subtotal']:.0f}")
    
    y -= 4 * mm
    c.drawString(6 * mm, y, f"CGST: {data['cgstRate']}%")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['cgstAmount']:.2f}")
    
    y -= 4 * mm
    c.drawString(6 * mm, y, f"SGST: {data['sgstRate']}%")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['sgstAmount']:.2f}")
    
    y -= 2 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 5 * mm
    c.setFont("Courier-Bold", 9)
    c.drawString(6 * mm, y, "TOTAL:")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['grandTotal']:.0f}")
    
    y -= 7 * mm
    c.setFont("Courier", 8)
    c.drawCentredString(w/2, y, f"Paid By: {data['paymentMethod']}")
    y -= 4 * mm
    c.drawCentredString(w/2, y, "***THANK YOU***")
    y -= 4 * mm
    c.drawCentredString(w/2, y, "HAVE A NICE DAY")
    
    c.save()
    print("Generated:", pdf_path)

# =========================================================================
# Template 2: Modern POS Thermal Invoice
# Width: 400px = 105.8mm, Height: 170mm
# =========================================================================
def generate_t2_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_template2_modern_pos.pdf")
    w, h = 105.8 * mm, 170 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0.1, 0.1, 0.1)
    
    y = h - 14 * mm
    c.setFont("Helvetica-Bold", 12)
    c.drawCentredString(w/2, y, data["restaurantName"])
    
    y -= 5 * mm
    c.setFont("Helvetica", 8)
    c.drawCentredString(w/2, y, data["restaurantAddress"])
    
    y -= 4 * mm
    c.drawCentredString(w/2, y, f"GST No {data['cin']}")
    
    y -= 7 * mm
    draw_dashed_line(c, 6 * mm, y + 1.5 * mm, w - 6 * mm)
    c.setFont("Helvetica-Bold", 8.5)
    c.drawCentredString(w/2, y, " RECEIPT ")
    
    y -= 6 * mm
    c.setFont("Helvetica-Bold", 8)
    c.drawString(6 * mm, y, "Name:")
    c.setFont("Helvetica", 8)
    c.drawString(20 * mm, y, data["customerName"])
    c.setFont("Helvetica-Bold", 8)
    c.drawRightString(w - 28 * mm, y, "Invoice No:")
    c.setFont("Helvetica", 8)
    c.drawRightString(w - 6 * mm, y, data["invoiceId"])
    
    y -= 4.5 * mm
    c.setFont("Helvetica-Bold", 8)
    c.drawString(6 * mm, y, "Table:")
    c.setFont("Helvetica", 8)
    c.drawString(20 * mm, y, f"#{data['tableNo']}")
    c.setFont("Helvetica-Bold", 8)
    c.drawRightString(w - 28 * mm, y, "Date:")
    c.setFont("Helvetica", 8)
    c.drawRightString(w - 6 * mm, y, data["date"])
    
    y -= 5 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 4 * mm
    c.setFont("Helvetica-Bold", 8)
    c.drawString(6 * mm, y, "Item")
    c.drawRightString(58 * mm, y, "Price")
    c.drawCentredString(72 * mm, y, "Qty")
    c.drawRightString(w - 6 * mm, y, "Total")
    
    y -= 2 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 5 * mm
    c.setFont("Helvetica", 8)
    for desc, qty, price, tot in data["items"]:
        c.drawString(6 * mm, y, desc)
        c.drawRightString(58 * mm, y, f"Rs {price:.0f}")
        c.drawCentredString(72 * mm, y, str(qty))
        c.drawRightString(w - 6 * mm, y, f"Rs {tot:.0f}")
        y -= 4.5 * mm
        
    y -= 1 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 5 * mm
    c.drawString(45 * mm, y, "Sub-Total:")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['subtotal']:.2f}")
    
    y -= 4 * mm
    c.drawString(45 * mm, y, f"CGST: {data['cgstRate']}%")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['cgstAmount']:.2f}")
    
    y -= 4 * mm
    c.drawString(45 * mm, y, f"SGST: {data['sgstRate']}%")
    c.drawRightString(w - 6 * mm, y, f"Rs {data['sgstAmount']:.2f}")
    
    y -= 3 * mm
    draw_dashed_line(c, 45 * mm, y, w - 6 * mm)
    
    y -= 5 * mm
    c.setFont("Helvetica-Bold", 8.5)
    c.drawString(6 * mm, y, f"Mode: {data['paymentMethod']}")
    c.drawRightString(w - 6 * mm, y, f"Total: Rs {data['grandTotal']:.2f}")
    
    y -= 4 * mm
    draw_dashed_line(c, 6 * mm, y, w - 6 * mm)
    
    y -= 6 * mm
    c.setFont("Helvetica", 7.5)
    c.drawCentredString(w/2, y, "**SAVE PAPER SAVE NATURE !!")
    y -= 4 * mm
    c.drawCentredString(w/2, y, f"Time: {data['time']}")
    
    c.save()
    print("Generated:", pdf_path)

# =========================================================================
# Template 3: Typewriter Monospace Receipt
# Width: 360px = 95.25mm, Height: 165mm
# =========================================================================
def generate_t3_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_template3_monospace.pdf")
    w, h = 95.25 * mm, 165 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0, 0, 0)
    
    y = h - 12 * mm
    c.setFont("Courier-Bold", 11)
    c.drawCentredString(w/2, y, data["restaurantName"])
    
    y -= 4.5 * mm
    c.setFont("Courier", 8)
    c.drawCentredString(w/2, y, data["restaurantAddress"])
    
    y -= 4 * mm
    c.drawCentredString(w/2, y, f"GST No: {data['cin']}")
    
    y -= 3 * mm
    draw_dotted_line(c, 5 * mm, y, w - 5 * mm)
    
    y -= 4 * mm
    c.setFont("Courier-Bold", 8)
    c.drawString(5 * mm, y, "Item")
    c.drawCentredString(50 * mm, y, "Qty")
    c.drawRightString(70 * mm, y, "Price")
    c.drawRightString(w - 5 * mm, y, "Subtotal")
    
    y -= 2 * mm
    c.setLineWidth(0.6)
    c.line(5 * mm, y, w - 5 * mm, y)
    
    y -= 4 * mm
    c.setFont("Courier", 8)
    for desc, qty, price, tot in data["items"]:
        c.drawString(5 * mm, y, desc)
        c.drawCentredString(50 * mm, y, str(qty))
        c.drawRightString(70 * mm, y, f"Rs {price:.0f}")
        c.drawRightString(w - 5 * mm, y, f"Rs {tot:.0f}")
        y -= 4.5 * mm
        
    y -= 2 * mm
    draw_dotted_line(c, 5 * mm, y, w - 5 * mm)
    
    y -= 4.5 * mm
    c.drawString(5 * mm, y, "Sub Total")
    c.drawRightString(w - 5 * mm, y, f"Rs {data['subtotal']:.2f}")
    
    y -= 4 * mm
    c.drawRightString(w - 5 * mm, y, f"CGST: {data['cgstRate']}%   Rs {data['cgstAmount']:.2f}")
    
    y -= 4 * mm
    c.drawRightString(w - 5 * mm, y, f"SGST: {data['sgstRate']}%   Rs {data['sgstAmount']:.2f}")
    
    y -= 3 * mm
    draw_dotted_line(c, 5 * mm, y, w - 5 * mm)
    
    y -= 5 * mm
    c.setFont("Courier-Bold", 10)
    c.drawString(5 * mm, y, "TOTAL")
    c.drawRightString(w - 5 * mm, y, f"Rs {data['grandTotal']:.2f}")
    
    y -= 3 * mm
    draw_dotted_line(c, 5 * mm, y, w - 5 * mm)
    
    y -= 4.5 * mm
    c.setFont("Courier", 8)
    c.drawString(5 * mm, y, f"Paid By: {data['paymentMethod']}")
    
    y -= 4.5 * mm
    c.drawString(5 * mm, y, f"{data['date']} : {data['time']}")
    y -= 3.5 * mm
    c.drawString(5 * mm, y, f"Receipt No: {data['invoiceId']}")
    y -= 3.5 * mm
    c.drawString(5 * mm, y, f"Table No: {data['tableNo']}")
    y -= 3.5 * mm
    c.drawString(5 * mm, y, f"Customer : {data['customerName']}")
    
    y -= 6 * mm
    c.setFont("Courier-Bold", 8)
    c.drawCentredString(w/2, y, "SAVE PAPER SAVE NATURE !!")
    y -= 3.5 * mm
    c.drawCentredString(w/2, y, "Thank You For Supporting Local Business!")
    
    c.save()
    print("Generated:", pdf_path)

# =========================================================================
# Template 4: Compact 80mm POS Slip (Portal Default)
# Width: 302px = 80mm, Height: 165mm
# =========================================================================
def generate_t4_pdf():
    pdf_path = os.path.join("sample_pdfs", "sample_template4_80mm_pos_slip.pdf")
    w, h = 80 * mm, 165 * mm
    c = canvas.Canvas(pdf_path, pagesize=(w, h))
    c.setFillColorRGB(0, 0, 0)
    
    y = h - 10 * mm
    c.setFont("Courier-Bold", 11)
    c.drawCentredString(w/2, y, data["restaurantName"].upper())
    
    y -= 4 * mm
    c.setFont("Courier", 7.5)
    c.drawCentredString(w/2, y, data["restaurantAddress"].upper())
    
    y -= 3.5 * mm
    c.setFont("Courier-Bold", 7.5)
    c.drawCentredString(w/2, y, f"GSTIN: {data['cin']}")
    
    y -= 3.5 * mm
    c.drawCentredString(w/2, y, "TAX INVOICE")
    
    y -= 2.5 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4 * mm
    c.setFont("Courier", 7.5)
    c.drawString(4 * mm, y, f"BILL NO: {data['invoiceId']}")
    c.drawRightString(w - 4 * mm, y, f"DATE: {data['date']}")
    
    y -= 3.5 * mm
    c.drawString(4 * mm, y, f"CUST: {data['customerName'].upper()}")
    c.drawRightString(w - 4 * mm, y, f"TABLE: {data['tableNo']}")
    
    y -= 2.5 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4 * mm
    c.setFont("Courier-Bold", 7)
    c.drawString(4 * mm, y, "DESCRIPTION")
    c.drawCentredString(42 * mm, y, "QTY")
    c.drawRightString(58 * mm, y, "RATE")
    c.drawRightString(w - 4 * mm, y, "AMOUNT")
    
    y -= 2 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4 * mm
    c.setFont("Courier", 7)
    for desc, qty, price, tot in data["items"]:
        c.drawString(4 * mm, y, desc.upper())
        c.drawCentredString(42 * mm, y, str(qty))
        c.drawRightString(58 * mm, y, f"{price:.2f}")
        c.drawRightString(w - 4 * mm, y, f"{tot:.2f}")
        y -= 4 * mm
        
    y -= 1 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4 * mm
    c.drawString(4 * mm, y, "SUB TOTAL")
    c.drawRightString(w - 4 * mm, y, f"Rs {data['subtotal']:.2f}")
    
    y -= 3.5 * mm
    c.drawString(4 * mm, y, f"CGST @ {data['cgstRate']}%")
    c.drawRightString(w - 4 * mm, y, f"Rs {data['cgstAmount']:.2f}")
    
    y -= 3.5 * mm
    c.drawString(4 * mm, y, f"SGST @ {data['sgstRate']}%")
    c.drawRightString(w - 4 * mm, y, f"Rs {data['sgstAmount']:.2f}")
    
    y -= 3.5 * mm
    c.drawRightString(w - 4 * mm, y, "( + ) PETC ROUNDED")
    
    y -= 2 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4.5 * mm
    c.setFont("Courier-Bold", 10)
    c.drawString(4 * mm, y, "TOTAL")
    c.drawRightString(w - 4 * mm, y, f"Rs {data['grandTotal']:.2f}")
    
    y -= 2 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4 * mm
    c.setFont("Courier-Bold", 7.5)
    c.drawCentredString(w/2, y, "ABOVE PRICES INCLUDE TAXES")
    
    y -= 3.5 * mm
    c.setFont("Courier", 7)
    c.drawString(4 * mm, y, "TOTAL GST")
    c.drawRightString(w - 4 * mm, y, f"Rs {data['taxableAmount']:.2f}")
    
    y -= 3 * mm
    c.drawString(4 * mm, y, "NON-TAXABLE")
    c.drawRightString(w - 4 * mm, y, "Rs 0.00")
    
    y -= 2 * mm
    draw_dashed_line(c, 4 * mm, y, w - 4 * mm)
    
    y -= 4 * mm
    c.setFont("Courier-Bold", 7.5)
    c.drawString(4 * mm, y, f"PAID BY: {data['paymentMethod']}")
    
    y -= 4 * mm
    c.setFont("Courier-Bold", 7)
    c.drawCentredString(w/2, y, "THANKS FOR YOUR VISIT! HAPPY JOURNEY")
    
    y -= 3.5 * mm
    c.setFont("Courier", 7)
    c.drawCentredString(w/2, y, data["time"])
    
    c.save()
    print("Generated:", pdf_path)

if __name__ == "__main__":
    generate_t1_pdf()
    generate_t2_pdf()
    generate_t3_pdf()
    generate_t4_pdf()
