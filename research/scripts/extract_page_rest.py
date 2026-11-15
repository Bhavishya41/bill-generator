with open("downloaded/chunks/page-42d1031e0f4813ce.js", "r", encoding="utf-8") as f:
    code = f.read()

idx = code.find("Action")
print("=== Remaining Part ===")
print(code[idx:idx+5000])
