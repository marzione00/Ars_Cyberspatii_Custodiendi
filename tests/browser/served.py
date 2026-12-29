"""The site as it is published, and a browser to open it: what every suite needs."""

import os
import shutil
import ssl
import subprocess
import tempfile
import threading
from contextlib import contextmanager
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

from playwright.sync_api import sync_playwright

ROOT = Path(__file__).resolve().parents[2]
SITE = ROOT / 'site'
MODULES = [0, 'origini', 'crittografia', 'modelli', 1, 2, 3, 4, 5, 6, 7]  # le parti che hanno lezioni
DRAWN = [0, 'modelli', 1, 2]  # quelle che hanno esempi, e un disegno nella pagina di ingresso
# Le viste del laboratorio, oltre alle proprietà: dipendono dal linguaggio dei programmi.
VIEWS = {
    'protocols': ['knowledge', 'deduction', 'beliefs'],
    'permissions': ['matrix', 'commands'],
    'flows': ['memory', 'rules'],
}


class Quiet(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()


@contextmanager
def serve(folder=SITE, handler=Quiet, secure=False):
    """The address of a local server; with «secure», HTTPS with a certificate made for the occasion."""
    server = ThreadingHTTPServer(('127.0.0.1', 0), partial(handler, directory=str(folder)))
    with tempfile.TemporaryDirectory() as temp:
        if secure:
            cert, key = Path(temp) / 'cert.pem', Path(temp) / 'key.pem'
            command = [
                'openssl',
                'req',
                '-x509',
                '-newkey',
                'rsa:2048',
                '-nodes',
                '-days',
                '1',
                '-subj',
                '/CN=localhost',
            ]
            command += ['-addext', 'subjectAltName=IP:127.0.0.1', '-keyout', str(key), '-out', str(cert)]
            subprocess.run(command, check=True, capture_output=True)
            wrapper = ssl.SSLContext(ssl.PROTOCOL_TLS_SERVER)
            wrapper.load_cert_chain(cert, key)
            server.socket = wrapper.wrap_socket(server.socket, server_side=True)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        try:
            yield f'{"https" if secure else "http"}://127.0.0.1:{server.server_port}/'
        finally:
            server.shutdown()


@contextmanager
def chromium(**options):
    """A new context of Chromium. CHROMIUM selects the executable."""
    with sync_playwright() as playwright:
        found = os.environ.get('CHROMIUM') or shutil.which('chromium')
        arguments = ['--disable-dev-shm-usage', '--ignore-certificate-errors']
        if hasattr(os, 'geteuid') and os.geteuid() == 0:
            arguments.append('--no-sandbox')
        browser = playwright.chromium.launch(executable_path=found, args=arguments)
        options = {'viewport': {'width': 1440, 'height': 900}, 'locale': 'it-IT', **options}
        yield browser.new_context(ignore_https_errors=True, **options)
        browser.close()


def watched(context, base):
    """A page that remembers what went wrong in it and every address outside the site."""
    page = context.new_page()
    page.wrong = []
    page.on('pageerror', lambda error: page.wrong.append(str(error)))
    page.on('console', lambda m: page.wrong.append(m.text) if m.type in ('error', 'warning') else None)
    page.on(
        'request',
        lambda r: (
            None if r.url.startswith((base, 'data:', 'blob:')) else page.wrong.append('fuori: ' + r.url)
        ),
    )
    return page


def ready(page, address):
    """Opens a page of the laboratory and waits until its parts are connected."""
    page.goto(address)
    page.wait_for_selector('html[data-ready=true]', timeout=15000)


def report(text):
    print('PASS ' + text, flush=True)
