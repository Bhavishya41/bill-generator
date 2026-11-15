with open("downloaded/chunks/page-42d1031e0f4813ce.js", "r", encoding="utf-8") as f:
    code = f.read()

# find where D is declared before the component
idx = code.find("options:D")
print("options:D at", idx)
print("Before:", code[max(0, idx-500):idx+100])

# Let's search for D= in the beginning
print("Top 1000 chars:")
print(code[:1000])
