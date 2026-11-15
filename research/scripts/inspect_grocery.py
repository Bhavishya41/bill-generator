import re

with open('research/chunks/grocery-page.html', 'r', encoding='utf-8', errors='ignore') as f:
    html = f.read()

scripts = re.findall(r'<script[^>]+src="([^"]+)"', html)
print(f"Total scripts found: {len(scripts)}")
for s in scripts:
    print("  ", s)

# Find title and meta
title = re.search(r'<title>(.*?)</title>', html)
print("Title:", title.group(1) if title else "None")
