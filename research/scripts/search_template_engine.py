with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re
matches = [m.start() for m in re.finditer(r'RESTAURANT_INVOICE', code)]
print(f"Found {len(matches)} matches for RESTAURANT_INVOICE in template-engine-app.js")
for pos in matches:
    start = max(0, pos - 200)
    end = min(len(code), pos + 400)
    print("--- MATCH AT", pos, "---")
    print(code[start:end])
