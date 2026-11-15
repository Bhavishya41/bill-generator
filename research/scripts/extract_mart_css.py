import re

with open("research/chunks/template-engine-app.css", "r", encoding="utf-8", errors="ignore") as f:
    css = f.read()

def extract_css(scope_id, out_name):
    # CSS contains [data-v-<scope_id>]
    matches = re.findall(rf'([^{{}}]+\[data-v-{scope_id}\][^{{}}]*\{{[^{{}}]+\}})', css)
    print(f"Scope {scope_id} matches: {len(matches)}")
    with open(f"research/chunks/{out_name}.css", "w", encoding="utf-8") as f_out:
        f_out.write("\n".join(matches))

extract_css("422b2ddb", "Mart1_styles")
extract_css("4239455c", "Mart2_styles")
extract_css("0fcc5607", "DMart1_styles")
