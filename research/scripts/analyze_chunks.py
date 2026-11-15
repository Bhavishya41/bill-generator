import os
import re

chunks_dir = "downloaded/chunks"
files = [f for f in os.listdir(chunks_dir) if f.endswith(".js")]

keywords = [
    "restaurant", "template", "cgst", "sgst", "gst", "serviceCharge", 
    "pdf", "jspdf", "html2canvas", "html2pdf", "print", "preview",
    "table", "food", "invoice", "payment", "watermark", "discount"
]

results = {}

for f in files:
    path = os.path.join(chunks_dir, f)
    with open(path, "r", encoding="utf-8", errors="ignore") as file:
        content = file.read()
    
    matches = {}
    for kw in keywords:
        found = len(re.findall(re.escape(kw), content, re.IGNORECASE))
        if found > 0:
            matches[kw] = found
    
    if matches:
        results[f] = (len(content), matches)

# Sort by matches count for restaurant / template
for f, (size, m) in sorted(results.items(), key=lambda x: sum(x[1][1].values()), reverse=True):
    print(f"{f} ({size} bytes): {m}")
