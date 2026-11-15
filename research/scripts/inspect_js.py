import json
import re

def inspect_file(filename):
    with open(f"downloaded/chunks/{filename}", "r", encoding="utf-8") as f:
        content = f.read()
    print(f"=== {filename} ===")
    
    # Extract object keys and interesting strings
    strings = set(re.findall(r'"([^"\\]{3,50})"', content))
    interesting = [s for s in strings if any(k in s.lower() for k in [
        'template', 'restaurant', 'cgst', 'sgst', 'subtotal', 'roundoff', 
        'servicecharge', 'watermark', 'jspdf', 'pdf', 'canvas', 'margin',
        'table', 'waiter', 'invoice', 'receipt', 'currency', 'tax'
    ])]
    print("Interesting strings count:", len(interesting))
    print("Sample interesting strings:", sorted(interesting)[:30])
    
    # Look for functions / components
    templates = re.findall(r'template\w*|Template\w*', content)
    print("Template mentions:", set(templates))

for fn in [
    "page-42d1031e0f4813ce.js",
    "669-887bd38ac2ee5e7d.js",
    "2975-f4505c254c653e16.js",
    "5917-6c84c3f60a933c8a.js",
    "7687-103cef19859ca6bc.js"
]:
    inspect_file(fn)
