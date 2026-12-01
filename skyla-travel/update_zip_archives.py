"""
Updates the ZIP archives to include the publication-grade HTML documents
and the newly generated Chrome Headless PDFs.
"""

import os
import zipfile

project_dir = r"C:\Users\saroo\.gemini\antigravity\scratch\skyla-travel"
code_docs_zip = os.path.join(project_dir, "skyla-travel-code-and-docs.zip")

print("Packaging skyla-travel-code-and-docs.zip...")

exclude_dirs = {
    'node_modules', '.git', '__pycache__', '.vite', 'dist', 'build',
    '.user_uploaded', '.system_generated'
}
exclude_extensions = {'.pyc', '.zip'}

with zipfile.ZipFile(code_docs_zip, 'w', zipfile.ZIP_DEFLATED) as z:
    for root, dirs, files in os.walk(project_dir):
        dirs[:] = [d for d in dirs if d not in exclude_dirs]
        for f in files:
            ext = os.path.splitext(f)[1].lower()
            if ext in exclude_extensions:
                continue
            full_path = os.path.join(root, f)
            rel_path = os.path.relpath(full_path, project_dir)
            z.write(full_path, rel_path)

size_mb = os.path.getsize(code_docs_zip) / (1024 * 1024)
print(f"skyla-travel-code-and-docs.zip updated successfully: {size_mb:.2f} MB")
