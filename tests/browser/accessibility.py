"""Accessibility: the rules of WCAG 2.2 that axe-core can decide, in both themes, and the keyboard."""

from playwright.sync_api import expect
from served import ROOT, chromium, ready, report, serve, watched

AXE = (ROOT / 'node_modules/axe-core/axe.min.js').read_text()
RULES = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice']
LAB = 'lab.html?modulo='
LESSON = '1&lezione=01-needham-schroeder'
RIGHTS = 'modelli&lezione=04-clark-e-wilson'
FLOWS = 'modelli&lezione=06-flusso-nei-programmi'
EXPERIMENT = 'crittografia&lezione=01-indistinguibilita'
PLACES = [
    ('', None),
    ('crediti.html', None),
    ('indici.html', None),
    ('en/', None),
    ('en/credits.html', None),
    ('en/indexes.html', None),
    (LAB + '1', None),
    (LAB + '1&sezione=guida', None),
    (LAB + LESSON, None),
    (LAB + LESSON, '#run'),
    (LAB + LESSON, '#view-knowledge'),
    (LAB + LESSON, '#view-deduction'),
    (LAB + LESSON, '#view-beliefs'),
    (LAB + LESSON, '#reading'),
    (LAB + LESSON, '#panel-path .example .tools button:last-child'),
    (LAB + 'modelli&sezione=guida', None),
    (LAB + RIGHTS, '#run'),
    (LAB + RIGHTS, '#view-matrix'),
    (LAB + RIGHTS, '#view-commands'),
    (LAB + RIGHTS, '#panel-path .example .tools button:last-child'),
    (LAB + 'modelli&linguaggio=flows&sezione=guida', None),
    (LAB + FLOWS, '#run'),
    (LAB + FLOWS, '#view-memory'),
    (LAB + FLOWS, '#view-rules'),
    (LAB + FLOWS, '#panel-path .example .tools button:last-child'),
    (LAB + EXPERIMENT, None),
]


def judge(page, where):
    page.evaluate(AXE)
    found = page.evaluate(
        'rules => axe.run({ runOnly: rules }).then(r => r.violations.map(v => '
        '[v.id, v.nodes.length, v.nodes[0].target.join(" "), v.nodes[0].failureSummary]))',
        RULES,
    )
    return [(where, *one) for one in found]


def keyboard(page, base):
    ready(page, base + LAB + LESSON)
    page.focus('#view-results')
    for name in ('knowledge', 'deduction', 'beliefs'):
        page.keyboard.press('ArrowRight')
        expect(page.locator('#view-' + name)).to_be_focused()
        expect(page.locator('#panel-' + name)).to_be_visible()
    page.focus('#step')
    page.keyboard.press('Enter')
    expect(page.locator('#status')).to_contain_text('Messaggio 1')
    # The editor does not hold who moves with Tab.
    page.focus('textarea')
    page.keyboard.press('Tab')
    page.keyboard.press('Tab')
    assert page.evaluate("document.activeElement.tagName !== 'TEXTAREA'")
    page.goto(base)
    page.keyboard.press('Tab')
    expect(page.locator('.skip')).to_be_focused()
    report('tastiera: schede con le frecce, passi, uscita dall’editor, salto al contenuto')


def main():
    with serve() as base:
        for theme in ('scuro', 'chiaro'):
            for size in ((1440, 900), (390, 844)):
                with chromium(
                    viewport={'width': size[0], 'height': size[1]}, reduced_motion='reduce'
                ) as context:
                    context.add_init_script(f"localStorage.setItem('lab-tema', '{theme}')")
                    page = watched(context, base)
                    found = []
                    for address, control in PLACES:
                        page.goto(base + address)
                        if 'lab.html' in address:
                            page.wait_for_selector('html[data-ready=true]')
                        # An experiment is judged when it has measured every point of its chart.
                        if 'crittografia' in address:
                            page.wait_for_selector('.experiment[data-measuring=false]', timeout=60000)
                        if control:
                            page.evaluate('s => document.querySelector(s).click()', control)
                        page.wait_for_timeout(150)
                        found += judge(page, (theme, size, address, control))
                    assert not found, '\n'.join(map(str, found))
                    if size[0] > 1000:
                        keyboard(page, base)
                    assert not page.wrong, page.wrong
            report(f'axe-core: {len(PLACES)} situazioni per due larghezze, tema {theme}, nessuna violazione')
    print('SUPERATA: accessibility')


if __name__ == '__main__':
    main()
