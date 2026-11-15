import re
import json

with open("research/chunks/template-engine-app.js", "r", encoding="utf-8", errors="ignore") as f:
    app_js = f.read()

def dump_render_and_style(comp_path, out_prefix):
    # Find template render code
    # Search for templateLoader.js?!.*comp_path
    pattern = rf'loaders/templateLoader\.js\?!.*?\./src/components/{re.escape(comp_path)}\.vue\?vue&type=template&id=([a-f0-9]+)&scoped=true'
    m = re.search(pattern, app_js)
    if m:
        scope_id = m.group(1)
        print(f"Found {comp_path} scopeId: {scope_id}")
        start_pos = m.end()
        # Find render function
        render_pos = app_js.find("var render = function", start_pos)
        end_pos = app_js.find("//# sourceURL=", render_pos)
        render_code = app_js[render_pos:end_pos]
        with open(f"research/chunks/{out_prefix}_render.js", "w", encoding="utf-8") as f_out:
            f_out.write(render_code)
        print(f"Wrote research/chunks/{out_prefix}_render.js")
    else:
        print(f"Could not find template render for {comp_path}")

    # Find script code
    script_m = re.search(rf'\./src/components/{re.escape(comp_path)}\.vue\?vue&type=script&lang=js&', app_js)
    if script_m:
        start_pos = script_m.end()
        script_code = app_js[start_pos:start_pos+4000]
        with open(f"research/chunks/{out_prefix}_script.js", "w", encoding="utf-8") as f_out:
            f_out.write(script_code)
        print(f"Wrote research/chunks/{out_prefix}_script.js")

dump_render_and_style("MartBill/Preview1", "Mart1")
dump_render_and_style("MartBill/Preview2", "Mart2")
dump_render_and_style("DMartBill/Preview1", "DMart1")
