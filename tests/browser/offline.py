"""The site without a network, on HTTPS: the copy kept by sw.js, its checks, the passage to a new release."""

import re
import shutil
import subprocess
import sys
import tempfile
from pathlib import Path

from playwright.sync_api import expect
from served import ROOT, chromium, report, serve, watched

NAMES = '() => caches.keys()'
# A new worker has been installed and waits for the old one to leave.
WAITING = """async () => {
  for (let i = 0; i < 200; i++) {
    if ((await navigator.serviceWorker.getRegistration()).waiting) return true;
    await new Promise(yes => setTimeout(yes, 100));
  }
  throw Error('nessuna versione in attesa');
}"""


def wait_worker(page):
    page.evaluate('navigator.serviceWorker.ready.then(() => 1)')
    page.wait_for_function('navigator.serviceWorker.controller !== null', timeout=20000)


def main():
    with tempfile.TemporaryDirectory() as temp:
        # A copy of the project: the second part publishes a new release in it.
        copy = Path(temp) / 'progetto'
        shutil.copytree(ROOT, copy, ignore=shutil.ignore_patterns('.git', 'node_modules', '__pycache__'))
        with serve(copy / 'site', secure=True) as base, chromium() as context:
            page = watched(context, base)
            page.goto(base)
            wait_worker(page)
            expect(page.locator('#offline')).to_contain_text('pronto per l’uso senza rete')
            count = page.evaluate(
                'async () => (await (await caches.open((await caches.keys())[0])).keys()).length'
            )
            context.set_offline(True)
            for address, selector in (
                ('', '.choices figure > svg'),
                ('en/', '#offline'),
                ('lab.html?modulo=1&lezione=01-needham-schroeder', '.figure .scene'),
                ('en/lab.html?module=1', '.lesson-list'),
                ('crediti.html', '.licence'),
            ):
                page.goto(base + address)
                expect(page.locator(selector).first).to_be_visible()
                if address == 'en/':
                    expect(page.locator(selector)).to_contain_text('ready for use without a network')
            report(f'senza rete: {count} file conservati alla prima visita, ogni pagina si apre')

            context.set_offline(False)
            page.evaluate("""async () => {
              const cache = await caches.open((await caches.keys())[0]);
              await cache.put(new URL('assets/lab/modules.mjs', location.origin + '/').href, new Response('window.__preso = 1;'));
              await cache.delete(new URL('assets/common/theme.css', location.origin + '/').href);
            }""")
            page.goto(base + 'lab.html?modulo=1')
            page.wait_for_selector('html[data-ready=true]')
            assert page.evaluate('window.__preso') is None
            report('copie: una modificata e una mancante vengono sostituite con quelle della versione')

            before = page.evaluate(NAMES)
            other = watched(context, base)
            other.goto(base)
            subprocess.run(['node', 'tools/version.mjs', '99.0.0'], cwd=copy, check=True, capture_output=True)
            subprocess.run(
                [sys.executable, 'tools/verify_release.py', '--refresh'],
                cwd=copy,
                check=True,
                capture_output=True,
            )
            page.evaluate('navigator.serviceWorker.getRegistration().then(r => r.update())')
            page.evaluate(WAITING)
            page.reload()
            page.wait_for_selector('html[data-ready=true]')
            assert page.evaluate('navigator.serviceWorker.getRegistration().then(r => r.waiting !== null)')
            for one in (page, other):
                assert not one.wrong, one.wrong
                one.close()
            page = watched(context, base)
            page.wait_for_timeout(500)
            page.goto(base + 'crediti.html')
            expect(page.locator('main')).to_contain_text('versione 99.0.0')
            after = page.evaluate(NAMES)
            assert len(before) == len(after) == 1 and re.search(r'99\.0\.0$', after[0]), (before, after)
            assert not page.wrong, page.wrong
            report(
                'versione nuova: entra quando le pagine aperte sono state chiuse, e la copia vecchia sparisce'
            )
    print('SUPERATA: offline')


if __name__ == '__main__':
    main()
