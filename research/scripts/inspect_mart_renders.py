with open("research/chunks/Mart1_render.js", "r", encoding="utf-8") as f:
    r1 = f.read()

print("=== Mart 1 Render (First 1500 chars) ===")
print(r1[:1500])

with open("research/chunks/Mart2_render.js", "r", encoding="utf-8") as f:
    r2 = f.read()

print("\n=== Mart 2 Render (First 1500 chars) ===")
print(r2[:1500])
