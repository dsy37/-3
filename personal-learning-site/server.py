# Python HTTP Server for Anime Recommendation Wall
# Run this script to start a local development server

import http.server
import socketserver
import os

PORT = 8086

os.chdir(os.path.dirname(os.path.abspath(__file__)))

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    print(f"🚀 Anime Recommendation Wall Server started")
    print(f"📍 Serving at http://localhost:{PORT}")
    print(f"📂 Serving directory: {os.getcwd()}")
    print(f"🔗 Open your browser and navigate to: http://localhost:{PORT}")
    print("\nPress Ctrl+C to stop the server")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n✅ Server stopped gracefully")
        httpd.shutdown()