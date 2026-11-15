import re

with open("research/chunks/template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    app_js = f.read()

# Find all vue component paths
vue_files = set(re.findall(r'\./src/components/([^"\']+\.vue)', app_js))
mart_grocery = [v for v in sorted(vue_files) if any(k in v.lower() for k in ["mart", "grocery", "super", "store", "shop"])]
print(f"Matched Vue components ({len(mart_grocery)}):")
for v in mart_grocery:
    print(" ", v)
