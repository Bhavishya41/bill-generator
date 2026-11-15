for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n=======================================================\n{p} FULL RENDER\n=======================================================")
    with open(f"{p}_full_render.js", "r", encoding="utf-8") as f:
        print(f.read())
