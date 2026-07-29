"""Servidor local simples para visualizar o site da AGV."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import os


HOST = "0.0.0.0"
PORT = int(os.environ.get("PORT", "8000"))


class Handler(SimpleHTTPRequestHandler):
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript; charset=utf-8",
        ".css": "text/css; charset=utf-8",
        ".svg": "image/svg+xml",
    }


if __name__ == "__main__":
    print(f"Site AGV disponível em http://localhost:{PORT}")
    ThreadingHTTPServer((HOST, PORT), Handler).serve_forever()
