import re

with open("research/chunks/grocery-page.js", "r", encoding="utf-8", errors="ignore") as f:
    js = f.read()

# Search for template selection, default values, form fields
print("Length:", len(js))

# Look for template mapping
matches = re.findall(r'template\d+|MART_BILL|templateCount:\s*\d+', js)
print("Matches:", matches)

# Find around templateCount
idx = js.find("templateCount")
if idx != -1:
    print("\n--- Around templateCount ---")
    print(js[max(0, idx-300):min(len(js), idx+300)])

# Find default items or state in grocery-page.js
idx2 = js.find("description")
if idx2 != -1:
    print("\n--- Around description ---")
    print(js[max(0, idx2-300):min(len(js), idx2+300)])
