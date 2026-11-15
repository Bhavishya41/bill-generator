with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

for comp in ["RestBill", "RestBill2", "RestBill3", "RestBill4"]:
    print(f"\n==================== {comp} ====================")
    matches = [m.start() for m in re.finditer(re.escape(comp), code)]
    print(f"Matches for {comp}: {len(matches)}")
    # Find component definition or render function
    for pos in matches:
        snippet = code[max(0, pos-100):min(len(code), pos+400)]
        if "render" in snippet or "template" in snippet or "component" in snippet or "props" in snippet or "staticRenderFns" in snippet:
            print("--- Match at", pos, "---")
            print(snippet)
