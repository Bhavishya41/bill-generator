import re
import urllib.request
import os

with open("page.html", "r", encoding="utf-8") as f:
    html = f.read()

scripts = re.findall(r'src=["\'](/_next/static/chunks/[^"\']+)["\']', html)
css = re.findall(r'href=["\'](/_next/static/css/[^"\']+)["\']', html)

os.makedirs("downloaded/chunks", exist_ok=True)
os.makedirs("downloaded/css", exist_ok=True)

print(f"Found scripts: {len(scripts)}")
print(f"Found CSS: {len(css)}")

base = "https://portal.billgenerator.in"
headers = {"User-Agent": "Mozilla/5.0"}

for s in scripts:
    clean_path = s.split("?")[0]
    fname = os.path.basename(clean_path)
    dest = os.path.join("downloaded/chunks", fname)
    if not os.path.exists(dest):
        url = base + s
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as resp, open(dest, "wb") as out:
                out.write(resp.read())
            print(f"Downloaded script: {fname}")
        except Exception as e:
            print(f"Failed {s}: {e}")

for c in css:
    clean_path = c.split("?")[0]
    fname = os.path.basename(clean_path)
    dest = os.path.join("downloaded/css", fname)
    if not os.path.exists(dest):
        url = base + c
        try:
            req = urllib.request.Request(url, headers=headers)
            with urllib.request.urlopen(req) as resp, open(dest, "wb") as out:
                out.write(resp.read())
            print(f"Downloaded css: {fname}")
        except Exception as e:
            print(f"Failed {c}: {e}")
