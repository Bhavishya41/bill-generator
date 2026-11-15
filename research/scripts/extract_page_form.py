with open("downloaded/chunks/page-42d1031e0f4813ce.js", "r", encoding="utf-8") as f:
    code = f.read()

# Let's inspect from end of previous snippet to the end of file
idx = code.find("if(!W.resta")
print("=== Validation and Form Render ===")
print(code[idx:idx+4000])

print("=== Next Part ===")
print(code[idx+4000:idx+8000])
