#!/usr/bin/env python3
"""
Nethmi Umesha - Professional Portfolio Backend Server
Powered by Python 3 (Pure Standard Library + Multi-Host Compatibility)

Features:
- Native Python Web Server (No external pip dependencies required to run locally)
- Full REST API for profile, projects, certifications, and contact form handling
- Message persistence in data/messages.json
- Direct CV PDF download endpoint with custom headers
- 100% compatible with Free Cloud Hosts (Render, Vercel, PythonAnywhere, Railway)
"""

import os
import sys
import json
import mimetypes
from datetime import datetime
from http.server import HTTPServer, BaseHTTPRequestHandler
from urllib.parse import urlparse, parse_qs

PORT = int(os.environ.get("PORT", 5000))
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(BASE_DIR, "data", "portfolio_data.json")
MESSAGES_FILE = os.path.join(BASE_DIR, "data", "messages.json")


def load_portfolio_data():
    """Load cached portfolio JSON data."""
    if os.path.exists(DATA_FILE):
        try:
            with open(DATA_FILE, "r", encoding="utf-8") as f:
                return json.load(f)
        except Exception as e:
            print(f"[ERROR] Failed to load data file: {e}")
    return {}


def save_message(payload):
    """Save user contact message to messages.json."""
    messages = []
    os.makedirs(os.path.dirname(MESSAGES_FILE), exist_ok=True)
    if os.path.exists(MESSAGES_FILE):
        try:
            with open(MESSAGES_FILE, "r", encoding="utf-8") as f:
                messages = json.load(f)
        except Exception:
            messages = []
    
    payload["timestamp"] = datetime.utcnow().isoformat() + "Z"
    messages.append(payload)

    with open(MESSAGES_FILE, "w", encoding="utf-8") as f:
        json.dump(messages, f, indent=2)
    return True


class PortfolioHandler(BaseHTTPRequestHandler):
    """HTTP Request Handler for Nethmi Umesha's Portfolio."""

    def _set_headers(self, status=200, content_type="text/html; charset=utf-8", extra_headers=None):
        self.send_response(status)
        self.send_header("Content-Type", content_type)
        self.send_header("Access-Control-Allow-Origin", "*")
        self.send_header("Access-Control-Allow-Methods", "GET, POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        if extra_headers:
            for k, v in extra_headers.items():
                self.send_header(k, v)
        self.end_headers()

    def do_OPTIONS(self):
        """CORS preflight handling."""
        self._set_headers(204)

    def do_GET(self):
        """Handle GET requests for static pages, assets, and REST APIs."""
        parsed_url = urlparse(self.path)
        path = parsed_url.path
        query = parse_qs(parsed_url.query)

        # 1. REST API: /api/profile
        if path == "/api/profile":
            data = load_portfolio_data()
            self._set_headers(200, "application/json")
            self.wfile.write(json.dumps(data.get("profile", {}), indent=2).encode("utf-8"))
            return

        # 2. REST API: /api/projects
        if path == "/api/projects":
            data = load_portfolio_data()
            projects = data.get("projects", [])
            category = query.get("category", [None])[0]
            if category and category != "all":
                projects = [p for p in projects if category in p.get("category", "")]
            self._set_headers(200, "application/json")
            self.wfile.write(json.dumps(projects, indent=2).encode("utf-8"))
            return

        # 3. REST API: /api/certifications
        if path == "/api/certifications":
            data = load_portfolio_data()
            self._set_headers(200, "application/json")
            self.wfile.write(json.dumps(data.get("certifications", []), indent=2).encode("utf-8"))
            return

        # 3b. REST API: /api/private-data (Secured for Portfolio Owner)
        if path == "/api/private-data":
            key = query.get("key", [None])[0] or query.get("secret", [None])[0]
            private_file = os.path.join(BASE_DIR, "data", "private_data.json")
            if os.path.exists(private_file):
                try:
                    with open(private_file, "r", encoding="utf-8") as f:
                        private_data = json.load(f)
                    
                    expected_key = private_data.get("secretKey", "umesha2026")
                    if key and key.strip() == expected_key:
                        self._set_headers(200, "application/json")
                        self.wfile.write(json.dumps(private_data, indent=2).encode("utf-8"))
                        return
                    else:
                        self._set_headers(403, "application/json")
                        self.wfile.write(json.dumps({"error": "Unauthorized: Invalid secret key"}, indent=2).encode("utf-8"))
                        return
                except Exception as e:
                    self._set_headers(500, "application/json")
                    self.wfile.write(json.dumps({"error": str(e)}, indent=2).encode("utf-8"))
                    return
            self._set_headers(404, "application/json")
            self.wfile.write(json.dumps({"error": "Private data file not found"}, indent=2).encode("utf-8"))
            return

        # 4. Resume Download: /download-cv
        if path in ["/download-cv", "/resume", "/assets/Nethmi_Umesha_CV.pdf"]:
            pdf_path = os.path.join(BASE_DIR, "assets", "Nethmi_Umesha_CV.pdf")
            if not os.path.exists(pdf_path):
                pdf_path = os.path.join(BASE_DIR, "Nethmi Umesha.pdf")
            
            if os.path.exists(pdf_path):
                self._set_headers(200, "application/pdf", {
                    "Content-Disposition": 'attachment; filename="Nethmi_Umesha_CV.pdf"'
                })
                with open(pdf_path, "rb") as f:
                    self.wfile.write(f.read())
                return
            else:
                self._set_headers(404, "text/plain")
                self.wfile.write(b"CV file not found.")
                return

        # 5. Serve Index: /
        if path in ["/", "/index.html"]:
            index_path = os.path.join(BASE_DIR, "index.html")
            if os.path.exists(index_path):
                self._set_headers(200, "text/html; charset=utf-8")
                with open(index_path, "rb") as f:
                    self.wfile.write(f.read())
                return

        # 6. Serve Static Files (CSS, JS, Assets)
        clean_path = path.lstrip("/")
        file_path = os.path.join(BASE_DIR, clean_path)
        
        # Security: prevent directory traversal
        if os.path.commonpath([BASE_DIR, os.path.abspath(file_path)]) == BASE_DIR and os.path.isfile(file_path):
            content_type, _ = mimetypes.guess_type(file_path)
            content_type = content_type or "application/octet-stream"
            self._set_headers(200, content_type)
            with open(file_path, "rb") as f:
                self.wfile.write(f.read())
            return

        # 404 Handler
        self._set_headers(404, "text/html; charset=utf-8")
        self.wfile.write(b"<h1>404 Not Found</h1><p>The requested resource does not exist.</p>")

    def do_POST(self):
        """Handle contact form submissions."""
        parsed_url = urlparse(self.path)
        path = parsed_url.path

        if path == "/api/contact":
            try:
                content_length = int(self.headers.get("Content-Length", 0))
                post_data = self.rfile.read(content_length)
                payload = json.loads(post_data.decode("utf-8"))

                name = payload.get("name", "").strip()
                email = payload.get("email", "").strip()
                subject = payload.get("subject", "").strip()
                message = payload.get("message", "").strip()

                if not name or not email or not message:
                    self._set_headers(400, "application/json")
                    self.wfile.write(json.dumps({
                        "success": False,
                        "error": "Name, email, and message are required."
                    }).encode("utf-8"))
                    return

                save_message({
                    "name": name,
                    "email": email,
                    "subject": subject,
                    "message": message
                })

                self._set_headers(200, "application/json")
                self.wfile.write(json.dumps({
                    "success": True,
                    "message": f"Thank you, {name}! Your message has been received."
                }).encode("utf-8"))
                return
            except Exception as e:
                self._set_headers(500, "application/json")
                self.wfile.write(json.dumps({
                    "success": False,
                    "error": str(e)
                }).encode("utf-8"))
                return

        # 2b. POST API: /api/save-private (Add entries from the visual editor)
        if path == "/api/save-private":
            try:
                content_length = int(self.headers.get("Content-Length", 0))
                post_data = self.rfile.read(content_length)
                payload = json.loads(post_data.decode("utf-8"))

                key = payload.get("key", "").strip()
                private_file = os.path.join(BASE_DIR, "data", "private_data.json")
                if not os.path.exists(private_file):
                    self._set_headers(404, "application/json")
                    self.wfile.write(b'{"error": "Private data file not found"}')
                    return

                with open(private_file, "r", encoding="utf-8") as f:
                    curr_data = json.load(f)

                if key != curr_data.get("secretKey", "umesha2026"):
                    self._set_headers(403, "application/json")
                    self.wfile.write(b'{"error": "Unauthorized"}')
                    return

                action = payload.get("action", "save")

                # Handle Delete
                if action == "delete":
                    del_id = payload.get("id", "").strip()
                    if del_id:
                        curr_data["privateProjects"] = [
                            p for p in curr_data.get("privateProjects", [])
                            if p.get("id") != del_id
                        ]
                        curr_data["privateExperiences"] = [
                            e for e in curr_data.get("privateExperiences", [])
                            if e.get("id") != del_id and e.get("systemName") != del_id
                        ]

                # Handle Add / Edit
                else:
                    new_project = payload.get("project")
                    if new_project:
                        proj_list = curr_data.setdefault("privateProjects", [])
                        existing_idx = next((i for i, p in enumerate(proj_list) if p.get("id") == new_project.get("id")), -1)
                        if existing_idx >= 0:
                            proj_list[existing_idx] = new_project  # Update existing
                        else:
                            proj_list.insert(0, new_project)      # Add new

                    new_experience = payload.get("experience")
                    if new_experience:
                        exp_list = curr_data.setdefault("privateExperiences", [])
                        exp_id = new_experience.get("id") or new_experience.get("systemName")
                        existing_idx = next((i for i, e in enumerate(exp_list) if (e.get("id") == exp_id or e.get("systemName") == exp_id)), -1)
                        if existing_idx >= 0:
                            exp_list[existing_idx] = new_experience  # Update existing
                        else:
                            exp_list.insert(0, new_experience)       # Add new

                with open(private_file, "w", encoding="utf-8") as f:
                    json.dump(curr_data, f, indent=2)

                # Also sync private_data.js
                js_file = os.path.join(BASE_DIR, "data", "private_data.js")
                try:
                    with open(js_file, "w", encoding="utf-8") as f:
                        f.write(f"window.__EMBEDDED_PRIVATE_DATA__ = {json.dumps(curr_data, indent=2)};\n")
                except Exception:
                    pass

                self._set_headers(200, "application/json")
                self.wfile.write(json.dumps({"success": True, "data": curr_data}).encode("utf-8"))
                return
            except Exception as e:
                self._set_headers(500, "application/json")
                self.wfile.write(json.dumps({"error": str(e)}).encode("utf-8"))
                return

        self._set_headers(404, "application/json")
        self.wfile.write(json.dumps({"error": "Endpoint not found."}).encode("utf-8"))

    def log_message(self, format, *args):
        """Custom clean logging output."""
        sys.stderr.write(f"[{datetime.now().strftime('%Y-%m-%d %H:%M:%S')}] {args[0]} {args[1]}\n")


def run(server_class=HTTPServer, handler_class=PortfolioHandler, port=PORT):
    server_address = ("0.0.0.0", port)
    httpd = server_class(server_address, handler_class)
    print("=" * 65)
    print(f"🚀 Nethmi Umesha Portfolio Server Running (Python 3)")
    print(f"🌐 Local Address:   http://localhost:{port}")
    print(f"📁 Root Directory:  {BASE_DIR}")
    print(f"📡 REST API Endpoints: /api/profile, /api/projects, /api/contact")
    print(f"📄 CV Endpoint:     /download-cv")
    print("=" * 65)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n🛑 Shutting down server gracefully...")
        httpd.server_close()


if __name__ == "__main__":
    run()
