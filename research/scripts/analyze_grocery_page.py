import re
import json

with open("research/chunks/grocery-page.js", "r", encoding="utf-8", errors="ignore") as f:
    content = f.read()

print("File size:", len(content))

# Look for template definitions, defaults, keywords
keywords = ["template", "Template", "Grocery", "grocery", "Supermarket", "supermarket", "items", "discount", "barcode"]
for kw in keywords:
    matches = [m.start() for m in re.finditer(re.escape(kw), content)]
    print(f"Occurrences of '{kw}': {len(matches)}")

# Extract any object containing initial state or default items
pattern = r'(\{[^{}]*?"items"[^{}]*?\})'
items_matches = re.findall(r'items\s*:\s*(\[[^\]]+\])', content)
print(f"Items matches: {len(items_matches)}")
for idx, m in enumerate(items_matches[:5]):
    print(f"\n--- Items Match {idx+1} ---")
    print(m[:500])

# Look for template options / cards
templates = re.findall(r'template\d+|GroceryBill\d*|MartBill\d*|SuperBill\d*', content)
print("Template tokens:", set(templates))
