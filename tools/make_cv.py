"""Rebuild media/Saka-Fareedah-CV.pdf from cv.html. Run after changing content:
python3 -m http.server 8765 & python3 tools/make_cv.py"""
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch()
    page = browser.new_page()
    page.goto("http://localhost:8765/cv.html")
    page.wait_for_selector("body[data-ready]", state="attached")
    page.evaluate("document.fonts.ready")
    page.pdf(path="media/Saka-Fareedah-CV.pdf", format="A4",
             margin={"top": "14mm", "bottom": "14mm", "left": "16mm", "right": "16mm"})
    browser.close()
