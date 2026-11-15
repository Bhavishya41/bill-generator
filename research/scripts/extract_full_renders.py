with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

for p, sid in [("Preview1", "43b4b654"), ("Preview2", "43c2cdd5"), ("Preview3", "43d0e556"), ("Preview4", "43defcd7")]:
    target = f"id={sid}&scoped=true&"
    matches = [m.start() for m in re.finditer(re.escape(target), code)]
    print(f"\n==================== {p} (id={sid}) ====================")
    print(f"Matches for {target}: {len(matches)}")
    for pos in matches:
        # Check if there is an eval with var render = function
        eval_start = code.rfind('eval("', max(0, pos-1000), pos+1000)
        if eval_start == -1: eval_start = code.find('eval("', pos)
        if eval_start != -1:
            eval_end = code.find('//# sourceURL=', eval_start)
            if eval_end != -1:
                eval_str = code[eval_start+6:eval_end]
                decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
                if "var render" in decoded:
                    print(f"FOUND RENDER for {p}: {len(decoded)} chars")
                    with open(f"{p}_full_render.js", "w", encoding="utf-8") as out:
                        out.write(decoded)
                    break
