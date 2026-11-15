with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n==================== {p} ====================")
    matches = [m.start() for m in re.finditer(re.escape(f"RestaurantBill/{p}.vue"), code)]
    
    # We want to find:
    # 1) The real template loader eval (contains var render = function)
    # 2) The real script loader eval (contains export default or _default = )
    for m in matches:
        eval_start = code.rfind('eval("', max(0, m - 500), min(len(code), m + 500))
        if eval_start == -1:
            eval_start = code.find('eval("', m)
        if eval_start != -1 and abs(eval_start - m) < 500:
            eval_end = code.find('//# sourceURL=', eval_start)
            if eval_end != -1:
                eval_str = code[eval_start+6:eval_end]
                decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
                if "var render = function" in decoded:
                    print(f"Found REAL RENDER for {p}: {len(decoded)} chars")
                    with open(f"{p}_real_render.js", "w", encoding="utf-8") as out:
                        out.write(decoded)
                elif "updatePageSize" in decoded or "props:" in decoded or "data()" in decoded or "computed:" in decoded:
                    print(f"Found REAL SCRIPT for {p}: {len(decoded)} chars")
                    with open(f"{p}_real_script.js", "w", encoding="utf-8") as out:
                        out.write(decoded)
