import os
import re

video_dir = r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel\frontend\public\videos"
existing = set(os.listdir(video_dir))

with open(r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel\frontend\src\components\hero\CinematicHero3D.jsx", "r", encoding="utf-8") as f:
    content = f.read()

posters = re.findall(r'posterUrl:\s*["\']/videos/([^"\']+)["\']', content)
videos = re.findall(r'videoUrl:\s*["\']/videos/([^"\']+)["\']', content)

print("POSTERS:")
for p in posters:
    print(f"  {p}: {p in existing}")

print("\nVIDEOS:")
for v in videos:
    print(f"  {v}: {v in existing}")
