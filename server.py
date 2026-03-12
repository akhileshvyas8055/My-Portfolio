import http.server
import socketserver
import urllib.parse
import csv
import os
from datetime import datetime

PORT = 8000
StartDir = "."

class CustomHandler(http.server.SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path == '/submit-form':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length).decode('utf-8')
            form_data = urllib.parse.parse_qs(post_data)

            # Extract data
            name = form_data.get('name', [''])[0]
            email = form_data.get('email', [''])[0]
            message = form_data.get('message', [''])[0]
            timestamp = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

            # File path for Excel (CSV)
            file_path = 'messages.csv'
            file_exists = os.path.isfile(file_path)

            try:
                with open(file_path, mode='a', newline='', encoding='utf-8') as file:
                    writer = csv.writer(file)
                    if not file_exists:
                        writer.writerow(['Timestamp', 'Name', 'Email', 'Message'])
                    writer.writerow([timestamp, name, email, message])
                
                # Send success response with redirect back to home
                self.send_response(303) # See Other
                self.send_header('Location', '/#contact')
                self.end_headers()
                print(f"New message saved: {name} ({email})")
            except Exception as e:
                self.send_error(500, f"Error saving message: {str(e)}")
        else:
            self.send_error(404, "File not found")

print(f"Serving on port {PORT}...")
print(f"Messages will be saved to messages.csv (readable by Excel).")

with socketserver.TCPServer(("", PORT), CustomHandler) as httpd:
    httpd.serve_forever()
