"""Serve isolated browser regression checks. Open the printed URL and click Run.

No ElevenLabs calls. This test origin has its own browser storage. Ctrl-C stops.
"""
import sys
from pathlib import Path

root = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(root))
from local_server import Handler, ThreadingHTTPServer

class RegressionHandler(Handler):
    def do_GET(self):
        if self.path.split('?')[0] == '/audio-regression.html':
            source = (root / 'studio.html').read_text().replace(
                '</body>', '<script src="scripts/pet-audio-regression.js"></script></body>')
            data = source.encode()
            self.send_response(200)
            self.send_header('Content-Type', 'text/html; charset=utf-8')
            self.send_header('Content-Length', str(len(data)))
            self.end_headers()
            self.wfile.write(data)
        else:
            super().do_GET()

print('http://127.0.0.1:8777/audio-regression.html#manual', flush=True)
ThreadingHTTPServer(('127.0.0.1', 8777), RegressionHandler).serve_forever()
