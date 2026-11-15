with open("template-engine-app.css", "r", encoding="utf-8") as f:
    css = f.read()

import re

scoped_ids = {
    "Template 1 (Preview1)": "43b4b654",
    "Template 2 (Preview2)": "43c2cdd5",
    "Template 3 (Preview3)": "43d0e556",
    "Template 4 (Preview4)": "43defcd7"
}

for name, sid in scoped_ids.items():
    print(f"\n==================== {name} [data-v-{sid}] ====================")
    matches = list(re.finditer(re.escape(sid), css))
    print(f"Found {len(matches)} occurrences in CSS")
    
    # Extract all CSS blocks containing this scoped id
    # Search for blocks
    extracted_rules = []
    for m in matches:
        pos = m.start()
        # Find start of rule (previous '}' or start)
        start = css.rfind('}', 0, pos)
        if start == -1: start = 0
        else: start += 1
        end = css.find('}', pos)
        if end != -1:
            rule = css[start:end+1].strip()
            if rule not in extracted_rules:
                extracted_rules.append(rule)
                
    with open(f"{sid}_styles.css", "w", encoding="utf-8") as out:
        out.write("\n\n".join(extracted_rules))
    print(f"Saved {len(extracted_rules)} rules to {sid}_styles.css")
    for r in extracted_rules[:5]:
        print("Rule preview:", r.replace('\n', ' ')[:150])
