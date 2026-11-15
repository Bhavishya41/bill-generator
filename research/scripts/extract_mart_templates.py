import re

with open("research/chunks/template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    app_js = f.read()

def extract_component(comp_name):
    print(f"\n=================== {comp_name} ===================")
    # Search for template render
    pattern = rf'//\./src/components/{comp_name}\.vue\?vue&type=template'
    # Or search for normalizeComponent calls
    pos = app_js.find(f"./src/components/{comp_name}.vue")
    while pos != -1:
        snippet = app_js[max(0, pos-200):min(len(app_js), pos+500)]
        print(f"Occurrence at {pos}:")
        print(snippet[:300])
        print("...")
        pos = app_js.find(f"./src/components/{comp_name}.vue", pos + 1)

extract_component("MartBill/Preview1")
extract_component("MartBill/Preview2")
extract_component("DMartBill/Preview1")
