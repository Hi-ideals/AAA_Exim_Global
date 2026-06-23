import urllib.request
import os
import ssl

ssl._create_default_https_context = ssl._create_unverified_context

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
}

downloads = {
    "https://aaaeximglobal.com/wp-content/uploads/2023/04/top-3.png": "images/hero/top-3.png",
    "https://aaaeximglobal.com/wp-content/uploads/2023/04/cropped-logo-32x32.png": "images/hero/favicon.png"
}

for url, path in downloads.items():
    print(f"Downloading {url} to {path} ...")
    try:
        req = urllib.request.Request(url, headers=headers)
        with urllib.request.urlopen(req) as response:
            data = response.read()
            os.makedirs(os.path.dirname(path), exist_ok=True)
            with open(path, "wb") as f:
                f.write(data)
            print(f"Saved to {path}")
    except Exception as e:
        print(f"Error: {e}")
