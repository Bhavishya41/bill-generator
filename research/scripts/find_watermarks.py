with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

matches = [m.start() for m in re.finditer(r'watermark', code, re.IGNORECASE)]
print(f"Found {len(matches)} watermark matches in template-engine-app.js")
for pos in matches[:10]:
    print("--- Match at", pos, "---")
    print(code[max(0, pos-100):min(len(code), pos+200)])
