import os
from html.parser import HTMLParser
import re

class ContentExtractor(HTMLParser):
    def __init__(self):
        super().__init__()
        self.in_title = False
        self.in_content = False
        self.depth_content = 0
        self.title = ""
        self.content_text = []
        self.images = []

    def handle_starttag(self, tag, attrs):
        attrs_dict = dict(attrs)
        
        # Detect page title
        if tag in ["h1"] and ("entry-title" in attrs_dict.get("class", "") or "page-title" in attrs_dict.get("class", "")):
            self.in_title = True
            
        # Detect entry content div
        if tag == "div" and "entry-content" in attrs_dict.get("class", ""):
            self.in_content = True
            self.depth_content = 1
        elif self.in_content and tag == "div":
            self.depth_content += 1
            
        # Gather images
        if tag == "img" and "src" in attrs_dict:
            src = attrs_dict["src"]
            alt = attrs_dict.get("alt", "")
            self.images.append((src, alt))
            
    def handle_endtag(self, tag):
        if tag == "h1" and self.in_title:
            self.in_title = False
            
        if tag == "div" and self.in_content:
            self.depth_content -= 1
            if self.depth_content == 0:
                self.in_content = False
                
    def handle_data(self, data):
        if self.in_title:
            self.title += data.strip()
        if self.in_content:
            text = data.strip()
            if text:
                self.content_text.append(text)

def clean_text(text_list):
    text = " ".join(text_list)
    # clean extra spaces
    text = re.sub(r'\s+', ' ', text)
    return text

input_dir = "scratch/downloaded_html"
output_file = "scratch/extracted_contents.txt"

with open(output_file, "w", encoding="utf-8") as out:
    for filename in sorted(os.listdir(input_dir)):
        if not filename.endswith(".html"):
            continue
        
        filepath = os.path.join(input_dir, filename)
        with open(filepath, "r", encoding="utf-8") as f:
            html_content = f.read()
            
        parser = ContentExtractor()
        parser.feed(html_content)
        
        out.write("="*80 + "\n")
        out.write(f"PAGE: {filename}\n")
        out.write(f"TITLE: {parser.title or 'N/A'}\n")
        out.write("="*80 + "\n\n")
        
        # Clean and write text content
        content_cleaned = clean_text(parser.content_text)
        out.write("TEXT CONTENT:\n")
        out.write(content_cleaned + "\n\n")
        
        out.write("IMAGES:\n")
        for src, alt in parser.images:
            out.write(f"- SRC: {src} | ALT: {alt}\n")
        out.write("\n\n")

print("Done extracting contents!")
