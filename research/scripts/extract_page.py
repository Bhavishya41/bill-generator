import re

with open("downloaded/chunks/page-42d1031e0f4813ce.js", "r", encoding="utf-8") as f:
    code = f.read()

# Let us split statements and print nicely
# Find functions, objects, default values
print("Length:", len(code))

# Let's search for default state / initial values
match = re.search(r'restaurantName', code)
if match:
    start = max(0, match.start() - 500)
    end = min(len(code), match.end() + 2500)
    print("=== Around restaurantName ===")
    print(code[start:end])
