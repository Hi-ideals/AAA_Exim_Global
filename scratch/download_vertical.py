import urllib.request
import ssl
import os

ssl._create_default_https_context = ssl._create_unverified_context

headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
}

url = "https://aaaeximglobal.com/wp-content/uploads/2023/10/vertical.png"
path = "images/hero/vertical.png"

try:
    print(f"Downloading {url} to {path} ...")
    req = urllib.request.Request(url, headers=headers)
    with urllib.request.urlopen(req) as response:
        data = response.read()
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as f:
            f.write(data)
        print("Saved successfully!")
except Exception as e:
    print(f"Error: {e}")
