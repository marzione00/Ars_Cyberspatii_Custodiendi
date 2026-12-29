"""Attacks against the published pages, in Chromium.

Every scenario plays somebody who wants to run code in the page or to change what the site shows: a link, a program, a
page that frames this one, a changed file, another site of the same origin. Nothing leaves the local server.
"""

import shutil
import tempfile
from pathlib import Path
from urllib.parse import quote, urlsplit

from playwright.sync_api import expect
from served import SITE, chromium, ready, report, serve, watched

PAGES = (
    '',
    'crediti.html',
    'indici.html',
    'lab.html',
    'en/',
    'en/credits.html',
    'en/indexes.html',
    'en/lab.html',
)
TAKEN = 'window.__preso'
HOSTILE = [
    '__proto__',
    'constructor',
    'toString',
    '../../sw.js',
    '//esempio.invalid',
    'javascript:window.__preso=1',
    '<img src=x onerror=window.__preso=1>',
    '%00',
    '%E0%A4%A',
    '9' * 400,
    'x' * 5000,
]


def gate(context, base):
    """No text becomes code or markup, on any page."""
    for name in PAGES:
        page = context.new_page()
        page.goto(base + name)
        page.wait_for_timeout(300)
        # In a task of the page: the evaluations of the test itself are exempt from the policy.
        accepted = page.evaluate("""() => new Promise(yes => setTimeout(() => {
          const tries = {
            markup: () => document.body.insertAdjacentHTML('beforeend', '<img src=x onerror="window.__preso=1">'),
            inner: () => { document.createElement('div').innerHTML = '<b>1</b>'; },
            script: () => { document.createElement('script').textContent = 'window.__preso=2'; },
            remote: () => { document.createElement('script').src = 'data:text/javascript,window.__preso=3'; },
            evaluated: () => (0, eval)('window.__preso=4'),
            built: () => new Function('window.__preso=5')(),
            timer: () => setTimeout('window.__preso=6', 0),
            worker: () => new Worker('data:text/javascript,1'),
            blob: () => new Worker(URL.createObjectURL(new Blob(['1']))),
            own: () => new Worker(new URL('assets/common/theme.js', location.href)),
            policy: () => trustedTypes.createPolicy('altra', { createHTML: text => text }),
            again: () => trustedTypes.createPolicy('default', { createHTML: text => text }),
          };
          yes(Object.keys(tries).filter(name => { try { tries[name](); return true; } catch { return false; } }));
        }))""")
        assert not accepted, (name, accepted)
        page.wait_for_timeout(150)
        assert page.evaluate(TAKEN) is None, name
        page.close()
    report('testo: marcatura, script, valutazione, worker e nuove regole rifiutati in ogni pagina')


def links(context, base):
    """The address of a page is data, whatever it contains."""
    for value in HOSTILE:
        for where in (
            'modulo={}',
            'modulo=1&lezione={}',
            'modulo=1&sezione={}',
            'modulo=1&paragrafo={}',
            'modulo=1#{}',
        ):
            page = context.new_page()
            page.on('dialog', lambda dialog: (_ for _ in ()).throw(AssertionError('finestra')))
            page.goto(base + 'lab.html?' + where.format(value))
            page.wait_for_selector('html[data-ready=true]', timeout=15000)
            assert page.evaluate(TAKEN) is None and page.url.startswith(base), (where, value)
            assert page.locator('#panel-path h2').count(), (where, value)
            page.close()
    report(f'collegamenti: {len(HOSTILE)} valori ostili in cinque posizioni')


def programs(context, base):
    """A program received with a link is shown and not run; what it contains stays text, and it ends in any case."""
    page = watched(context, base)
    hostile = (
        'agent A, B;\n// <img src=x onerror=window.__preso=1>\nA -> B : A;\n"<svg onload=window.__preso=1>"\n'
    )
    ready(page, base + 'lab.html?modulo=1#' + quote(hostile, safe=''))
    assert page.locator('textarea').input_value().startswith('agent A, B;')
    assert not page.locator('.paint img, .paint svg').count()
    both = 'agent A, B;\nnonce Na by A;\nnonce Nb by B;\n'
    heavy = [
        'agent A, B;\nA -> B : ' + '{' * 15000,
        'agent A, B;\n' + 'A -> B : A;\n' * 1400,
        both + 'A -> B : {Na, A}pk(B);\nB -> A : {Na, Nb, B}pk(A);\nA -> B : {Nb}pk(B);\n'
        'B authenticates A on Nb;\nsessions 3;\n',
        'agent ' + 'A' * 19000 + ', B;\nA -> B : B;',
    ]
    for text in heavy:
        # As a paste, in one event: fill() raises one for every line.
        page.locator('textarea').evaluate(
            "(field, text) => { field.value = text; field.dispatchEvent(new Event('input')); }", text
        )
        page.click('#run')
        page.wait_for_timeout(100)
        assert page.evaluate('1 + 1', None) == 2
        assert page.locator('#status').inner_text(), text[:40]
    names = ', '.join('name' + str(i) for i in range(8))
    wide = f'subject {names};\nright has;\ncommand go(p, q, f, g) then p has f and q has g;\n'
    ready(
        page,
        base
        + 'lab.html?modulo=modelli#'
        + quote('subject anna;\n// <img src=x onerror=1>\n"<svg>"', safe=''),
    )
    assert not page.locator('.paint img, .paint svg').count()
    for text in (
        wide + 'never name0 has name1 and name2 has name3 and name4 has name5;',
        wide * 200,
        '(' * 15000,
    ):
        page.locator('textarea').evaluate(
            "(field, text) => { field.value = text; field.dispatchEvent(new Event('input')); }", text
        )
        page.click('#run')
        page.wait_for_timeout(100)
        assert page.locator('#status').inner_text(), text[:40]
    loop = 'while a < 7 do { a := a + 1; '
    deep = 'secret a, b, c, d, e;\n' + loop + loop.replace('a', 'b') + 'b := 0; } }\n'
    hostile = 'secret a;\n// <img src=x onerror=1>\n"<svg>"'
    ready(page, base + 'lab.html?modulo=modelli&linguaggio=flows#' + quote(hostile, safe=''))
    assert not page.locator('.paint img, .paint svg').count()
    for text in (deep + 'same results;', deep * 200, '{' * 15000, 'secret a; a := ' + '(' * 10000):
        page.locator('textarea').evaluate(
            "(field, text) => { field.value = text; field.dispatchEvent(new Event('input')); }", text
        )
        page.click('#run')
        page.wait_for_timeout(100)
        assert page.locator('#status').inner_text(), text[:40]
    assert page.evaluate(TAKEN) is None
    assert not page.wrong, page.wrong
    page.close()
    report('programmi: testo ostile inerte, ricerche troppo ampie fermate con un messaggio')


PORTAL = 'https://www.mdctopologicalmanifolds.it/'
# The site again, at a public address: from the page of another site the browser does not let a frame reach this computer.
PUBLISHED = 'https://laboratorio.invalid/'
WINDOW = """<!doctype html><iframe src="{}" width="1200" height="760"></iframe><script>
addEventListener('message', e => {{
  const frame = document.querySelector('iframe');
  if (e.source === frame.contentWindow && e.data === 'mdc:module') e.source.postMessage('mdc:portal', e.origin);
}});
</script>"""


def in_window(context, name):
    """A page of the site inside the window that the author's site opens for it."""
    page = context.new_page()
    page.route(
        PORTAL, lambda route: route.fulfill(content_type='text/html', body=WINDOW.format(PUBLISHED + name))
    )
    page.route(
        PUBLISHED + '**',
        lambda route: route.fulfill(path=SITE / urlsplit(route.request.url).path.lstrip('/')),
    )
    page.goto(PORTAL)
    return page


def frames(context, base):
    """The laboratory refuses to work inside another page."""
    with tempfile.TemporaryDirectory() as temp:
        (Path(temp) / 'index.html').write_text(
            f'<iframe src="{base}lab.html" width="900" height="700"></iframe>'
        )
        with serve(temp) as other:
            page = context.new_page()
            page.goto(other)
            frame = page.frame_locator('iframe')
            expect(frame.locator('body')).to_have_text('Apri il laboratorio in una scheda propria.')
            page.close()
    page = in_window(context, 'lab.html')
    expect(page.frame_locator('iframe').locator('html')).to_have_attribute(
        'data-ready', 'true', timeout=20000
    )
    page.close()
    report(
        'cornici: dentro un’altra pagina il laboratorio non si avvia, tranne che nella finestra del sito dell’autore'
    )


def changed(context):
    """A script that is not the one of the release does not start."""
    with tempfile.TemporaryDirectory() as temp:
        copy = Path(temp) / 'site'
        shutil.copytree(SITE, copy)
        target = copy / 'assets/lab/page/main.mjs'
        target.write_text('window.__preso = 1;\n' + target.read_text())
        with serve(copy) as base:
            page = context.new_page()
            page.goto(base + 'lab.html')
            page.wait_for_timeout(600)
            assert page.evaluate(TAKEN) is None
            assert page.locator('html[data-ready=true]').count() == 0
            page.close()
    report('integrità: uno script modificato viene rifiutato dal browser')


def main():
    with serve() as base, chromium() as context:
        gate(context, base)
        links(context, base)
        programs(context, base)
        frames(context, base)
        changed(context)
    print('SUPERATA: attacks')


if __name__ == '__main__':
    main()
