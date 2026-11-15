import os

for fn in os.listdir("downloaded/chunks"):
    if not fn.endswith(".js"): continue
    path = os.path.join("downloaded/chunks", fn)
    with open(path, "r", encoding="utf-8", errors="ignore") as f:
        content = f.read()
    if "39201:" in content:
        print(f"Found 39201 in {fn}")
        idx = content.find("39201:")
        print(content[idx:idx+1500])
