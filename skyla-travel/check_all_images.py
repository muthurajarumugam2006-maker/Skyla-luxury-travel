import os, re, glob

root = r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel\frontend\src"
for f in glob.glob(os.path.join(root, "**", "*.jsx"), recursive=True):
    with open(f, "r", encoding="utf-8") as fp:
        content = fp.read()
    
    # find images
    imgs = re.findall(r"<img[^>]*>", content, re.DOTALL)
    if imgs:
        rel = os.path.relpath(f, root)
        print(f"\n--- {rel} ({len(imgs)} images) ---")
        for i, img in enumerate(imgs):
            has_error = "onError" in img
            src = re.findall(r'src=\{?["\']?([^"\'\s>]+)["\']?\}?', img)
            print(f"  [{i+1}] src: {src[:1]} | has_onError: {has_error}")
