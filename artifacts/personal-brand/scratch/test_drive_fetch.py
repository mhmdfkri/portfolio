import urllib.request
import re
import html

url = "https://drive.google.com/drive/folders/1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r?usp=drive_link"
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
}

req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req) as r:
        content = r.read().decode('utf-8')
        print(f"Downloaded {len(content)} bytes.")
        
        # Look for the JS init data which contains the folder items
        # Usually it is inside: window._initialDataState = ... or similar JSON structures
        # Let's search for filenames and file IDs.
        # Filenames are typically stored alongside their IDs.
        # Let's print out potential file metadata patterns.
        
        # We can search for pattern like: ["<id>", ..., "<filename>", ...]
        # Let's search for the files by finding occurrences of "/file/d/" or just ID matches.
        # But wait, Google Drive folder view has a script block like:
        # window._initialDataState = { ... };
        
        # Let's save it to raw file so we can analyze it
        with open("C:\\Users\\ACER\\.gemini\\antigravity\\brain\\42a49f9e-23e2-4c4e-b526-c269d5a9938c\\scratch\\raw_drive.html", "w", encoding="utf-8") as f:
            f.write(content)
        print("Raw HTML saved.")
except Exception as e:
    print("Error:", e)
