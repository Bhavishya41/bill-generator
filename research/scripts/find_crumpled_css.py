with open("template-engine-app.css", "r", encoding="utf-8") as f:
    css = f.read()

import re

matches = list(re.finditer(r'crumpled|crambled', css, re.IGNORECASE))
print(f"Found {len(matches)} crumpled matches in CSS:")
for m in matches:
    pos = m.start()
    start = css.rfind('}', 0, pos)
    if start == -1: start = 0
    else: start += 1
    end = css.find('}', pos)
    print("Rule:", css[start:end+1].strip().replace('\n', ' '))
