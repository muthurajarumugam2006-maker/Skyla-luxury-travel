"""
Compiles the complete Tanglish Interview & Viva Preparation Guide into
a publication-quality HTML document matching the BMW submission style,
and prints it to PDF using Google Chrome Headless.
"""

import os
import sys

# Import the existing content generators
from pdf2_content_part1 import (
    add_cover_and_toc, add_section1, add_section2, add_section3,
    add_section4, add_section5, add_section6_7_8
)
from pdf2_content_part2 import (
    add_section9_questions, add_section9_questions_part2, add_section10_11_12
)

print("Modules imported successfully.")
