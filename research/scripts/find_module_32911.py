import os

for fn in os.listdir("downloaded/chunks"):
    if not fn.endswith(".js"): continue
    path = os.path.join("downloaded/chunks", fn)
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
    if "32911:" in content or "32911 :" in content:
        print(f"Found 32911 in {fn}")
        idx = content.find("32911:")
        print(content[idx:idx+800])
