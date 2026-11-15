for p in ["Preview1", "Preview2", "Preview3", "Preview4"]:
    print(f"\n==================== {p}_real_script.js ====================")
    with open(f"{p}_real_script.js", "r", encoding="utf-8") as f:
        print(f.read())
