with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n==================== {p} RENDER SEARCH ====================")
    matches = list(re.finditer(re.escape(f"RestaurantBill/{p}.vue") + r'[^\n]*template', code))
    print("Matches:", len(matches))
    for m in matches:
        pos = m.start()
        print("Match at:", pos, code[pos-30:pos+100])
        # Find eval
        eval_start = code.rfind('eval("', max(0, pos-1000), pos + 1000)
        if eval_start != -1:
            eval_end = code.find('//# sourceURL=', eval_start)
            if eval_end != -1:
                eval_str = code[eval_start+6:eval_end]
                decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
                print("Decoded length:", len(decoded))
                print("Decoded head:", decoded[:200].replace('\n', ' '))
                with open(f"{p}_real_render.js", "w", encoding="utf-8") as out:
                    out.write(decoded)
