with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

import re

for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n==================== {p} ====================")
    matches = [m.start() for m in re.finditer(re.escape(f"RestaurantBill/{p}.vue"), code)]
    for idx in matches:
        print("At:", idx, code[idx-50:idx+80])
        # Find the eval enclosing this
        eval_start = code.rfind('eval("', 0, idx)
        if eval_start != -1 and idx - eval_start < 2000:
            eval_end = code.find('//# sourceURL=', eval_start)
            if eval_end != -1:
                print(f"  Eval length: {eval_end - eval_start}")
                raw_eval = code[eval_start+6:eval_end]
                # print a snippet
                print("  Snippet:", raw_eval[:200].replace('\\n', '\n')[:200])
