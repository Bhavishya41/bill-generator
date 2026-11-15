import re

with open("research/chunks/grocery-page.js", "r", encoding="utf-8", errors="ignore") as f:
    js = f.read()

# Let's extract the full form definition
# Search for labels and inputs
labels = re.findall(r'label:"([^"]+)"', js)
print("Form Labels:", labels)

placeholders = re.findall(r'placeholder:"([^"]+)"', js)
print("Placeholders:", placeholders)

# Extract default state function I(k)
idx = js.find("filename:\"Mart Bill Template")
if idx != -1:
    print("\n--- Default State snippet ---")
    print(js[max(0, idx-400):min(len(js), idx+400)])
