with open("Preview1_full_render.js") as f:
    r1 = f.read()
with open("Preview2_full_render.js") as f:
    r2 = f.read()
with open("Preview3_full_render.js") as f:
    r3 = f.read()

print("=== TEMPLATE 1 RENDER ===")
print(r1)
print("\n=== TEMPLATE 2 RENDER ===")
print(r2)
print("\n=== TEMPLATE 3 RENDER ===")
print(r3)
