import re

with open("research/chunks/grocery-page.js", "r", encoding="utf-8", errors="ignore") as f:
    content = f.read()

# Find webpack module imports e.g. (0, r(XXXX))
modules = re.findall(r'\(0,\s*[a-zA-Z_\$]+\.([a-zA-Z0-9_]+)\)', content)
print("Modules / exports called:", set(modules[:20]))

# Search for component strings or JSX
strings = re.findall(r'"([^"\\]{4,80})"', content)
print("\nSample strings:")
for s in strings:
    if any(k in s.lower() for k in ["bill", "template", "grocery", "item", "store", "market", "cashier", "receipt"]):
        print(" ", s)
