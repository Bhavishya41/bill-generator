import os
import re

for fn in os.listdir("downloaded/chunks"):
    if not fn.endswith(".js"): continue
    path = os.path.join("downloaded/chunks", fn)
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
    if "92804:" in content or "92804 :" in content:
        print(f"Found 92804 in {fn}")
        idx = content.find("92804:")
        print(content[idx:idx+500])
