import re

with open("research/chunks/template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    app_js = f.read()

print("App.js size:", len(app_js))

# Search for MART_BILL or Mart
matches = [m.start() for m in re.finditer(r'MART_BILL|mart_receipt|MartBill|supermarket|grocery', app_js, re.IGNORECASE)]
print(f"Matches count: {len(matches)}")
for idx, pos in enumerate(matches[:10]):
    snippet = app_js[max(0, pos-100):min(len(app_js), pos+300)]
    print(f"\n--- Snippet {idx+1} at {pos} ---")
    print(snippet)
