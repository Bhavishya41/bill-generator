import re

def analyze_render(filename, name):
    with open(filename, "r", encoding="utf-8") as f:
        code = f.read()
    print(f"\n==================== {name} ({filename}) ====================")
    
    # Extract DOM elements / classNames
    classes = re.findall(r'staticClass:\s*"([^"]+)"|class:\s*"([^"]+)"', code)
    flat_classes = [c[0] or c[1] for c in classes]
    print("Class names used:", set(flat_classes))
    
    # Extract text strings
    texts = re.findall(r'_v\("([^"\\]+)"\)', code)
    print("Static texts:", set(texts))
    
    # Show first 1500 chars of render function
    print("Render excerpt:")
    print(code[:1500].replace('\n', ' ')[:1000])

analyze_render("Preview1_real_render.js", "Template 1")
analyze_render("Preview2_real_render.js", "Template 2")
analyze_render("Preview3_real_render.js", "Template 3")
analyze_render("Preview4_real_render.js", "Template 4")
