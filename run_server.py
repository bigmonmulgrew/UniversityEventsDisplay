import http.server
import socketserver
import os

PORT = 8000

# Serve files from the folder the script is in
web_dir = os.path.dirname(os.path.abspath(__file__))
os.chdir(web_dir)

class Handler(http.server.SimpleHTTPRequestHandler):
    # Optional: cleaner logging
    def log_message(self, format, *args):
        print(f"[SERVER] {format%args}")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"Local server running at: http://localhost:{PORT}")
    print("Press Ctrl+C to stop.")
    httpd.serve_forever()
