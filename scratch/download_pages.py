import urllib.request
import os
import ssl

# Bypass SSL certificate validation if there are issues
ssl._create_default_https_context = ssl._create_unverified_context

urls = {
    "home": "https://aaaeximglobal.com/",
    "who-we-are": "https://aaaeximglobal.com/who-we-are/",
    "geze": "https://aaaeximglobal.com/geze/",
    "ceiling-panels": "https://aaaeximglobal.com/ceiling-panels/",
    "windows": "https://aaaeximglobal.com/windows/",
    "doors": "https://aaaeximglobal.com/doors/",
    "flooring": "https://aaaeximglobal.com/flooring/",
    "air-handlers": "https://aaaeximglobal.com/air-handlers/",
    "air-equipment": "https://aaaeximglobal.com/air-equipment/",
    "clean-rooms": "https://aaaeximglobal.com/clean-rooms/",
    "services": "https://aaaeximglobal.com/services/",
    "recent-launch": "https://aaaeximglobal.com/recent-launch/",
    "get-in-touch": "https://aaaeximglobal.com/get-in-touch/"
}

out_dir = "scratch/downloaded_html"
os.makedirs(out_dir, exist_ok=True)

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
}

for name, url in urls.items():
    print(f"Downloading {url} ...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            with open(os.path.join(out_dir, f"{name}.html"), "w", encoding="utf-8") as f:
                f.write(html)
            print(f"Saved {name}.html")
    except Exception as e:
        print(f"Error downloading {url}: {e}")
