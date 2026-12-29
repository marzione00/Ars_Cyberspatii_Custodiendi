"""The figures of the lessons: every one appears, and every moment is drawn inside its frame, forwards and backwards."""

import json

from playwright.sync_api import expect
from served import MODULES, SITE, chromium, ready, report, serve, watched

# What is wrong in the drawing: a number that is not one, or a visible part out of the frame.
FAULTS = """figure => {
  const found = [];
  if (/NaN|undefined|Infinity/.test(figure.outerHTML)) found.push('valore mancante');
  const frame = figure.querySelector('.scene').getBoundingClientRect();
  for (const part of figure.querySelectorAll('.scene path, .scene text, .scene rect, .scene circle')) {
    if (!part.checkVisibility({ visibilityProperty: true })) continue;
    const box = part.getBoundingClientRect();
    if (!box.width && !box.height) continue;
    const out = Math.max(frame.left - box.left, frame.top - box.top, box.right - frame.right,
      box.bottom - frame.bottom);
    if (out > 1.5) found.push(`fuori di ${Math.round(out)}: ${part.textContent || part.getAttribute('class')}`);
  }
  return found;
}"""


def moments(figure, where):
    """Goes to the end one step at a time and comes back; every moment has its sentence."""
    total = int(figure.locator('.count').inner_text().split('/')[1])
    for moment in range(1, total + 1):
        expect(figure.locator('.count')).to_have_text(f'{moment} / {total}')
        assert figure.locator('.moment').inner_text(), (where, moment)
        assert not (found := figure.evaluate(FAULTS)), (where, moment, found)
        if moment < total:
            figure.locator('.tools button').nth(2).click()
    expect(figure.locator('.tools button').nth(2)).to_be_disabled()
    for _ in range(total - 1):
        figure.locator('.tools button').nth(1).click()
    expect(figure.locator('.tools button').nth(1)).to_be_disabled()
    return total


def every(page, base, language):
    figures = steps = 0
    english = language == 'en'
    for module in MODULES:
        folder = SITE / f'content/{language}/lessons/{module}'
        for lesson in json.loads((folder / 'indice.json').read_text()):
            place = 'en/lab.html?module={}&lesson={}' if english else 'lab.html?modulo={}&lezione={}'
            count = (folder / lesson['file']).read_text().count('```figura')
            ready(page, base + place.format(module, lesson['file'][:-3]))
            expect(page.locator('.figure .scene')).to_have_count(count)
            for figure in page.locator('.figure:not(.experiment)').all():
                steps += moments(figure, (language, lesson['file'], figures))
                figures += 1
    report(f'{language}: {figures} figure, {steps} momenti disegnati nella loro cornice')


def moving(page, base):
    """The animation goes on by itself, stops when asked and never leaves a moment half drawn."""
    ready(page, base + 'lab.html?modulo=1&lezione=01-needham-schroeder')
    figure = page.locator('.figure').first
    start, _, step = figure.locator('.tools button').all()
    start.click()
    expect(start).to_have_text('Pausa')
    expect(figure.locator('.count')).to_have_text('2 / 7', timeout=9000)
    start.click()
    expect(start).to_have_text('Avvia')
    for _ in range(3):
        step.click()
    expect(figure.locator('.count')).to_have_text('5 / 7')
    page.wait_for_timeout(1600)
    assert not figure.evaluate(FAULTS)
    report('animazione: avanza, si ferma, riparte dalla mano di chi legge')


def main():
    with serve() as base:
        with chromium(reduced_motion='reduce') as context:
            page = watched(context, base)
            every(page, base, 'it')
            every(page, base, 'en')
            assert not page.wrong, page.wrong
        with chromium() as context:
            page = watched(context, base)
            moving(page, base)
            assert not page.wrong, page.wrong
    print('SUPERATA: figures')


if __name__ == '__main__':
    main()
