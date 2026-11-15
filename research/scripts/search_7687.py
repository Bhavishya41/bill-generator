with open("downloaded/chunks/7687-103cef19859ca6bc.js", "r", encoding="utf-8") as f:
    code = f.read()

import re
matches = [m.start() for m in re.finditer(r'RESTAURANT_INVOICE|restaurant', code, re.IGNORECASE)]
print(f"Found {len(matches)} matches in 7687")
for pos in matches[:10]:
    start = max(0, pos - 150)
    end = min(len(code), pos + 350)
    print("--- MATCH AT", pos, "---")
    print(code[start:end])
