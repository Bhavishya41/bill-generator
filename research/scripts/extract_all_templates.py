import re
import json

with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

# Let's search for each module chunk definition
for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n==================== EXTRACTING {p} ====================")
    
    # 1. Template
    # Look for "vue-loader/lib/loaders/templateLoader.js" and p + ".vue"
    pattern = rf'webpack:///(\./src/components/RestaurantBill/{p}\.vue\?[^"]*type=template[^"]*)'
    matches = list(re.finditer(re.escape(f"src/components/RestaurantBill/{p}.vue") + r'[^\n]*type=template', code))
    print(f"Template matches: {len(matches)}")
    for m in matches:
        pos = m.start()
        # Find eval surrounding it
        eval_start = code.rfind('eval("', max(0, pos-2000), pos)
        if eval_start != -1:
            eval_end = code.find('//# sourceURL=', eval_start)
            if eval_end != -1:
                eval_str = code[eval_start+6:eval_end]
                decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
                with open(f"{p}_render.js", "w", encoding="utf-8") as out:
                    out.write(decoded)
                print(f"Saved {p}_render.js ({len(decoded)} bytes)")
                break

    # 2. Script
    matches = list(re.finditer(re.escape(f"src/components/RestaurantBill/{p}.vue") + r'[^\n]*type=script', code))
    print(f"Script matches: {len(matches)}")
    for m in matches:
        pos = m.start()
        eval_start = code.rfind('eval("', max(0, pos-2000), pos)
        if eval_start != -1:
            eval_end = code.find('//# sourceURL=', eval_start)
            if eval_end != -1:
                eval_str = code[eval_start+6:eval_end]
                decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
                with open(f"{p}_script.js", "w", encoding="utf-8") as out:
                    out.write(decoded)
                print(f"Saved {p}_script.js ({len(decoded)} bytes)")
                break

    # 3. Style / CSS
    # CSS is extracted into template-engine-app.css, let's search template-engine-app.css for scoped IDs
