with open("downloaded/chunks/283-ed89018e48594531.js", "r", encoding="utf-8") as f:
    code = f.read()

idx = code.find("pt:()=>y")
if idx == -1: idx = code.find("pt: ()=>y")
if idx == -1: idx = code.find("pt:()=>")

print("Around pt declaration:")
idx2 = code.find("y=async", idx)
if idx2 == -1: idx2 = code.find("let y=", idx)
if idx2 == -1: idx2 = code.find("y=", idx)
print(code[idx2:idx2+2500])
