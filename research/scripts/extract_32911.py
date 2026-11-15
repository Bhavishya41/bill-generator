with open("downloaded/chunks/669-887bd38ac2ee5e7d.js", "r", encoding="utf-8") as f:
    code = f.read()

idx = code.find("32911:")
print(code[idx:idx+2500])
