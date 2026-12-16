import urllib.request
import re

url = "https://drive.google.com/drive/folders/1lXCKWniwjAlkBosy9W10jsjw9ln-mA3r?usp=drive_link"
headers = {
    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/115.0.0.0 Safari/537.36'
}

req = urllib.request.Request(url, headers=headers)
try:
    with urllib.request.urlopen(req) as r:
        html_content = r.read().decode('utf-8')
        print("Successfully read HTML. Length:", len(html_content))
        
        target_id = "1xsZ4bCkquEIoQv7HrU2dWVhfu5NZ7B1R"
        if target_id in html_content:
            print("Found target ID!")
            idx = html_content.find(target_id)
            print("Context:\n", html_content[idx-300:idx+300])
        else:
            print("Target ID not found in HTML.")
            # Let's search for drive folder payload patterns or window.lh
            matches = re.findall(r'window\.lh\s*=\s*\{.*?\}', html_content)
            print(" window.lh matches:", len(matches))
except Exception as e:
    print("Error during execution:", e)
