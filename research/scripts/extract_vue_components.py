import re

with open("template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    code = f.read()

for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n=========================================\nEXTRACTING RestaurantBill/{p}\n=========================================")
    
    # Extract template render
    pattern_tpl = r'(\./src/components/RestaurantBill/' + p + r'\.vue\?vue&type=template[^"]*"\:\s*\(function[^\}]+eval\("([^"]+)"\))'
    m_tpl = re.search(r'\./src/components/RestaurantBill/' + p + r'\.vue\?vue&type=template[^\n]*\n[^\n]*eval\("([^;]+)"\)', code)
    
    # Or let's search by string position
    pos = code.find(f"./src/components/RestaurantBill/{p}.vue?vue&type=template")
    if pos != -1:
        eval_pos = code.find('eval("', pos)
        if eval_pos != -1 and eval_pos - pos < 500:
            eval_end = code.find('");', eval_pos)
            eval_str = code[eval_pos+6:eval_end]
            # decode unicode / escape sequences
            decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
            with open(f"{p}_template.js", "w", encoding="utf-8") as out:
                out.write(decoded)
            print(f"Saved {p}_template.js ({len(decoded)} chars)")
            
    # Extract script
    pos = code.find(f"./src/components/RestaurantBill/{p}.vue?vue&type=script")
    if pos != -1:
        eval_pos = code.find('eval("', pos)
        if eval_pos != -1 and eval_pos - pos < 500:
            eval_end = code.find('");', eval_pos)
            eval_str = code[eval_pos+6:eval_end]
            decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
            with open(f"{p}_script.js", "w", encoding="utf-8") as out:
                out.write(decoded)
            print(f"Saved {p}_script.js ({len(decoded)} chars)")

    # Extract style
    pos = code.find(f"./src/components/RestaurantBill/{p}.vue?vue&type=style")
    if pos != -1:
        eval_pos = code.find('eval("', pos)
        if eval_pos != -1 and eval_pos - pos < 500:
            eval_end = code.find('");', eval_pos)
            eval_str = code[eval_pos+6:eval_end]
            decoded = bytes(eval_str, "utf-8").decode("unicode_escape", errors="ignore")
            with open(f"{p}_style.js", "w", encoding="utf-8") as out:
                out.write(decoded)
            print(f"Saved {p}_style.js ({len(decoded)} chars)")
