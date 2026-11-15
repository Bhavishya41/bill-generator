with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

for preview in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n==================== RestaurantBill/{preview} ====================")
    matches = [m.start() for m in re.finditer(r'RestaurantBill[/\\]' + preview, code)]
    print(f"Matches: {len(matches)}")
    for pos in matches:
        print(code[max(0, pos-100):min(len(code), pos+300)])
