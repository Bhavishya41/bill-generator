import re

with open("downloaded/chunks/page-42d1031e0f4813ce.js", "r", encoding="utf-8") as f:
    code = f.read()

# find D=
matches = re.findall(r'(\b[A-Za-z]\s*=\s*\[\{value:[^\]]+\])', code)
for m in matches:
    print("Match:", m)

# Also let's search for "Cash"
idx = code.find('"Cash"')
if idx != -1:
    print("Around Cash:", code[max(0, idx-300):min(len(code), idx+300)])
