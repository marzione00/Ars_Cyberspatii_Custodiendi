"""The English pages: the same laboratory, with no Italian left on the screen."""

import json
import re

from playwright.sync_api import expect
from served import MODULES, ROOT, SITE, chromium, ready, report, serve, watched

SOURCE = (ROOT / 'tests/support/italian.mjs').read_text()
WORDS = re.search(r'\(\?:il\|gli.*?\)(?=\(\?!)', SOURCE)[0]
ITALIAN = re.compile(r'(?<![\w.{-])' + WORDS + r'(?!\w)', re.I)


def read(page, where):
    text = page.evaluate("document.body.innerText + ' ' + document.title")
    names = page.evaluate(
        "[...document.querySelectorAll('[aria-label],[title]')].map(n => n.ariaLabel ?? n.title).join(' · ')"
    ).replace('Italiano', '')
    found = ITALIAN.search(text) or ITALIAN.search(names) or re.search('[«»—]', text)
    assert not found, (where, found[0], text[max(0, found.start() - 60) : found.end() + 60])


def main():
    with serve() as base, chromium(locale='en-GB', reduced_motion='reduce') as context:
        page = watched(context, base)
        for name in ('en/', 'en/credits.html'):
            page.goto(base + name)
            read(page, name)
        page.goto(base)
        expect(page.locator('#english')).to_be_visible()
        report('pagine: testo in inglese, e quella italiana indica la versione inglese')
        lessons = 0
        for module in MODULES:
            ready(page, f'{base}en/lab.html?module={module}')
            read(page, module)
            page.click('#tab-guide')
            read(page, (module, 'guide'))
            for lesson in json.loads((SITE / f'content/en/lessons/{module}/indice.json').read_text()):
                ready(page, f'{base}en/lab.html?module={module}&lesson={lesson["file"][:-3]}')
                expect(page.locator('.lesson-head h2')).to_have_text(lesson['titolo'])
                views = page.locator('#views [role=tab]').evaluate_all('all => all.map(tab => tab.id)')
                for example in page.locator('.example').all():
                    example.get_by_role('button', name='Slow motion').click()
                    page.click('#watch')
                    while page.locator('#step').is_enabled():
                        page.click('#step')
                        for view in views[1:]:
                            page.click('#' + view)
                            read(page, (module, lesson['file'], view))
                    page.click('#view-results')
                    read(page, (module, lesson['file'], 'results'))
                for control in page.locator('.exercise .tools button').all():
                    if control.is_enabled():
                        control.click()
                read(page, (module, lesson['file'], 'exercise'))
                lessons += 1
        report(f'lezioni: {lessons} in inglese, con viste, guida ed esercizi')
        ready(page, f'{base}en/lab.html?module=1&lesson=01-needham-schroeder')
        page.click('#tongue')
        expect(page.locator('.lesson-head h2')).to_have_text('Il protocollo di Needham e Schroeder')
        page.wait_for_selector('html[data-ready=true]')
        page.click('#tongue')
        expect(page.locator('.lesson-head h2')).to_have_text('The Needham–Schroeder protocol')
        report('lingua: il collegamento porta alla stessa lezione')
        assert not page.wrong, page.wrong
    print('SUPERATA: english')


if __name__ == '__main__':
    main()
