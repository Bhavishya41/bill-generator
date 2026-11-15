with open("research/chunks/Mart1_render.js", "r", encoding="utf-8") as f:
    r1 = f.read()

with open("research/chunks/Mart2_render.js", "r", encoding="utf-8") as f:
    r2 = f.read()

with open("research/chunks/DMart1_render.js", "r", encoding="utf-8") as f:
    rd = f.read()

def clean_escapes(s):
    return s.replace('\\n', '\n').replace('\\"', '"')

with open("research/chunks/Mart1_render_clean.js", "w", encoding="utf-8") as f:
    f.write(clean_escapes(r1))

with open("research/chunks/Mart2_render_clean.js", "w", encoding="utf-8") as f:
    f.write(clean_escapes(r2))

with open("research/chunks/DMart1_render_clean.js", "w", encoding="utf-8") as f:
    f.write(clean_escapes(rd))

print("Cleaned render files written.")
