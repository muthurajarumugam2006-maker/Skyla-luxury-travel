import sys
import os
sys.path.insert(0, r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel")

import backend.main
print("SUCCESS: backend.main loaded cleanly!")
print("FastAPI routes count:", len(backend.main.app.routes))
