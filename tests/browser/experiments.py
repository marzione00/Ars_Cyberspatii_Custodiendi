"""The experiments of the lessons: every one appears, measures every point of its chart, and measures again when a value
changes, by the mouse or by the keyboard, in both languages."""

import json

from playwright.sync_api import expect
from served import MODULES, SITE, chromium, ready, report, serve, watched

FAULTS = """figure => /NaN|undefined|Infinity/.test(figure.outerHTML)"""


def finished(figure):
    expect(figure).to_have_attribute('data-measuring', 'false', timeout=60000)
    assert not figure.evaluate(FAULTS)
    return figure.locator('.moment').inner_text()


def exercise(figure, where):
    """The chart has a point for every value of the sweep; its slider, a choice and the button change the sentence."""
    first = finished(figure)
    assert first, where
    slider = figure.locator('input[data-sweep]')
    low, high, step = (float(slider.get_attribute(name)) for name in ('min', 'max', 'step'))
    expect(figure.locator('.chart .point')).to_have_count(round((high - low) / step) + 1)
    slider.focus()
    slider.press('ArrowLeft')
    slider.dispatch_event('change')
    second = finished(figure)
    assert second != first, (where, 'cursore')
    for index in range(figure.locator('select').count()):
        choice = figure.locator('select').nth(index)
        values = choice.locator('option').evaluate_all('options => options.map(one => one.value)')
        current = choice.input_value()
        before = figure.locator('.moment').inner_text()
        choice.select_option(next(value for value in values if value != current))
        assert finished(figure) != before, (where, 'scelta', index)
        choice.select_option(current)
        finished(figure)
    before = figure.locator('.moment').inner_text()
    figure.locator('.tools button').click()
    assert finished(figure) != before, (where, 'altre prove')


def every(page, base, language):
    count = 0
    english = language == 'en'
    for module in MODULES:
        folder = SITE / f'content/{language}/lessons/{module}'
        for lesson in json.loads((folder / 'indice.json').read_text()):
            expected = (folder / lesson['file']).read_text().count('```esperimento')
            if not expected:
                continue
            place = 'en/lab.html?module={}&lesson={}' if english else 'lab.html?modulo={}&lezione={}'
            ready(page, base + place.format(module, lesson['file'][:-3]))
            expect(page.locator('.experiment')).to_have_count(expected)
            for figure in page.locator('.experiment').all():
                figure.scroll_into_view_if_needed()
                exercise(figure, (language, lesson['file']))
                count += 1
    assert count, 'nessun esperimento'
    report(f'{language}: esperimenti {count}; ogni punto misurato, cursori, scelte e nuove prove')


def main():
    with serve() as base, chromium() as context:
        page = watched(context, base)
        every(page, base, 'it')
        every(page, base, 'en')
        assert not page.wrong, page.wrong
    print('SUPERATA: experiments')


if __name__ == '__main__':
    main()
