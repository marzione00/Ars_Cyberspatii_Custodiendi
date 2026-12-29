"""The laboratory as a user works in it: lessons, editor, search, attacks, views, exercises, links, phone."""

import json
import re

from playwright.sync_api import expect
from served import DRAWN, MODULES, SITE, chromium, ready, report, serve, watched
from served import VIEWS as ALL_VIEWS

LESSON = 'lab.html?modulo=1&lezione=01-needham-schroeder'
VIEWS = ALL_VIEWS['protocols']
PERMISSIONS = 'lab.html?modulo=modelli&lezione=04-clark-e-wilson'
FLOWS = 'lab.html?modulo=modelli&lezione=06-flusso-nei-programmi'


def lessons_of(module):
    for lesson in json.loads((SITE / f'content/it/lessons/{module}/indice.json').read_text()):
        yield lesson['file'].removesuffix('.md'), lesson['titolo']


def entry(page, base):
    page.goto(base)
    expect(page.locator('.choices > li')).to_have_count(11)
    expect(page.locator('.choices > li.soon')).to_have_count(11 - len(MODULES))
    expect(page.locator('.choices > li.soon a')).to_have_count(0)
    expect(page.locator('.choices figure > svg')).to_have_count(len(DRAWN))
    expect(page.locator('.part')).to_have_text(['Premesse', 'Teoria', 'Sistemi'])
    page.click('.choices a[href$="modulo=1"]')
    expect(page.locator('#title')).to_have_text('Protocolli e autenticazione')
    report('pagina di ingresso: undici parti, quelle pronte si aprono, le altre sono annunciate')


def lessons(page, base):
    """Every lesson opens, every drawing appears, every example is searched and can be followed."""
    count = 0
    for module in MODULES:
        for name, title in lessons_of(module):
            ready(page, f'{base}lab.html?modulo={module}&lezione={name}')
            expect(page.locator('.lesson-head h2')).to_have_text(title)
            assert not page.locator('#panel-path .prose code', has_text='\\').count(), name
            for example in page.locator('#panel-path .example').all():
                expect(example.locator('.strip svg')).to_be_visible()
                example.get_by_role('button', name='Esegui').click()
                expect(page.locator('#status')).to_contain_text('Ricerca conclusa')
                expect(page.locator('.properties li')).to_have_count(example.locator('.expected li').count())
                count += 1
    report(f'lezioni: tutte aperte, {count} programmi sottoposti alla ricerca dalla pagina')


def attack(page, base):
    """An attack is followed to its end in every view, and one goes back to the intended run."""
    ready(page, base + LESSON)
    page.click('#run')
    page.locator('.properties .attack').last.get_by_role('button').click()
    page.click('#watch')
    expect(page.locator('#messages .message')).to_have_count(6)
    for view in VIEWS:
        page.click('#view-' + view)
        if page.locator('#first').is_enabled():
            page.click('#first')
            page.click('#view-' + view)
        for step in range(1, 7):
            page.click('#step')
            expect(page.locator('#status')).to_contain_text(f'Messaggio {step} di 6')
            assert page.locator('#panel-' + view).inner_text().strip(), (view, step)
        expect(page.locator('#step')).to_be_disabled()
        page.click('#back')
        expect(page.locator('#status')).to_contain_text('Messaggio 5 di 6')
    page.click('#step')
    expect(page.locator('.beliefs .deceived')).to_have_count(1)
    expect(page.locator('.beliefs .deceived')).to_contain_text('E, che si presenta come A')
    strip = page.locator('#messages')
    assert strip.evaluate('e => e.scrollLeft') > 0, 'the drawing has not followed the messages'
    for name in ('A', 'E', 'B'):
        expect(strip.locator('.lane-name', has_text=re.compile(f'^{name}$'))).to_be_in_viewport(ratio=1)
    page.locator('#messages .message').nth(2).locator('.touch').click()
    expect(page.locator('#status')).to_contain_text('Messaggio 3 di 6')
    page.click('#which')
    expect(page.locator('#messages .message')).to_have_count(3)
    expect(page.locator('#which')).to_be_hidden()
    report(f'attacco: sei messaggi seguiti in {len(VIEWS)} viste, poi l’esecuzione prevista')
    page.click('#watch')
    expect(page.locator('#watch')).to_have_text('Pausa')
    page.wait_for_timeout(4200)
    page.click('#watch')
    assert re.search(r'Messaggio [1-3]', page.locator('#status').inner_text())
    report('rallentatore: avanza da solo e si ferma')


def permissions(page, base):
    """The second language: a violation is followed in the matrix, and a command is chosen by hand."""
    ready(page, base + PERMISSIONS)
    expect(page.locator('#views [role=tab]')).to_have_text(['Proprietà', 'Matrice', 'Comandi'])
    expect(page.locator('.areas-bar [data-area=result]')).to_have_text('Esecuzione')
    page.locator('#panel-path .example').nth(1).get_by_role('button', name='Esegui').click()
    expect(page.locator('#status')).to_contain_text('proprietà non rispettate, 1 su 2')
    page.locator('.properties .attack').get_by_role('button', name='Segui la violazione').click()
    page.click('#watch')
    while page.locator('#step').is_enabled():
        page.click('#step')
    expect(page.locator('#status')).to_contain_text(
        'La proprietà è violata: anna entered invoice, anna approved'
    )
    expect(page.locator('.rights .broken')).to_have_text(['entered', 'approved'])
    expect(page.locator('#messages .message.foe')).to_have_count(1)
    page.click('#which')
    expect(page.locator('#messages .message')).to_have_count(0)
    page.click('#view-commands')
    for name, left in (('enter(bruno, invoice)', 3), ('approve(anna, bruno, invoice)', 2)):
        page.get_by_role('button', name=name).click()
        expect(page.locator('.orders li')).to_have_count(left)
    expect(page.locator('#status')).to_contain_text('Comando 2 di 2')
    typed = page.locator('textarea')
    refused = 'subject anna, bruno;\nobject report;\nright owns, reads;\nanna owns report;\n'
    refused += 'command grant(p, q, f) if p owns f then q reads f;\nrun grant(bruno, anna, report);\n'
    typed.fill(refused)
    expect(page.locator('#status')).to_contain_text('Permessi aggiornati')
    page.click('#step')
    expect(page.locator('#status')).to_contain_text(
        'respinto, perché non vale la condizione bruno owns report'
    )
    expect(page.locator('#messages .refused')).to_have_count(1)
    typed.fill(refused.replace('p owns f', 'p owns g'))
    page.click('#run')
    expect(page.locator('#status')).to_contain_text('Riga 5')
    page.click('#tab-guide')
    page.locator('#panel-guide .gates button').first.click()
    assert 'subject anna, bruno;' in typed.input_value()
    report('permessi: violazione seguita nella matrice, comandi scelti a mano, un comando respinto, guida')


def flows(page, base):
    """The third language: a lesson opens it, two runs are compared, the initial values change, a link carries it."""
    ready(page, base + 'lab.html?modulo=modelli&lezione=05-non-interferenza')
    page.click('#reading')
    page.locator('.onward').click()
    expect(page.locator('.lesson-head h2')).to_have_text('Il flusso dell’informazione nei programmi')
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('#reading')).to_have_text('Torna al laboratorio')
    page.locator('.example').first.get_by_role('button', name='Esegui').click()
    expect(page.locator('#views [role=tab]')).to_have_text(['Proprietà', 'Memoria', 'Regole'])
    expect(page.locator('#status')).to_contain_text('proprietà non rispettate, 2 su 2')
    page.get_by_role('button', name='Segui le due esecuzioni').click()
    page.click('#watch')
    while page.locator('#step').is_enabled():
        page.click('#step')
    expect(page.locator('#status')).to_contain_text('I risultati pubblici sono diversi per answer')
    expect(page.locator('.rights .broken')).to_have_text(['1', '0'])
    expect(page.locator('#messages .part.foe')).to_have_count(2)
    page.click('#first')
    chosen = page.get_by_label('Valore iniziale di pin, seconda esecuzione')
    chosen.select_option('0')
    expect(chosen).to_be_focused()
    page.click('#step')
    page.click('#step')
    expect(page.locator('#status')).not_to_contain_text('diversi')
    page.click('#view-rules')
    expect(page.locator('.checks .refused')).to_have_count(2)
    page.locator('.example').nth(2).get_by_role('button', name='Esegui').click()
    expect(page.locator('.properties .verdict')).to_have_text(['accettato', 'uguali', 'diverso'])
    page.click('#share')
    address = page.evaluate('navigator.clipboard.readText()')
    assert 'linguaggio=flows' in address
    ready(page, address)
    expect(page.locator('#views [role=tab]')).to_have_text(['Proprietà', 'Memoria', 'Regole'])
    assert 'while pin != guess' in page.locator('textarea').input_value()
    ready(page, base + FLOWS)
    page.get_by_role('button', name='Precedente').click()
    page.wait_for_url('**lezione=05-non-interferenza')
    page.wait_for_selector('html[data-ready=true]')
    expect(page.locator('#views [role=tab]')).to_have_text(['Proprietà', 'Matrice', 'Comandi'])
    report('flussi: due esecuzioni a confronto, valori iniziali scelti a mano, regole, collegamento')


def editor(page, base):
    ready(page, base + 'lab.html?modulo=1')
    typed = page.locator('textarea')
    typed.fill('agent A, B;\nnonce Na by A;\nA -> B : {Na}shared(A, B)\nsecret Na between A, B;\n')
    page.click('#run')
    expect(page.locator('#status')).to_contain_text('Riga 3')
    expect(page.locator('.mark.error')).to_be_visible()
    good = 'agent A, B;\nnonce Na by A;\nA -> B : {Na}shared(A, B);\nsecret Na between A, B;\n'
    typed.fill(good)
    typed.press('Control+Enter')
    expect(page.locator('.properties li.none')).to_have_count(1)
    with page.expect_download() as download:
        page.click('#download')
    assert download.value.path().read_text() == good
    page.click('#share')
    link = page.evaluate('navigator.clipboard.readText()')
    ready(page, link)
    assert typed.input_value() == good
    typed.fill(good + 'sessions 3;\n')
    expect(page.locator('#status')).to_contain_text('aggiornato')
    typed.fill('')
    page.click('#run')
    expect(page.locator('#status')).to_have_attribute('data-error', 'true')
    page.click('#step')
    report('editor: errori sulla riga, tastiera, file, collegamento, testo vuoto')
    page.click('#tab-guide')
    page.locator('#panel-guide .gates button').first.click()
    assert typed.input_value().startswith('agent A, B;')
    report('guida: le istruzioni entrano nel programma')

    def cancel(dialog):
        assert 'modifiche' in dialog.message
        dialog.dismiss()

    page.once('dialog', cancel)
    page.click('#tongue')
    assert typed.input_value().startswith('agent A, B;')
    report('editor: cambio di lingua annullato senza perdita del programma')


def reading(page, base):
    """The text alone, and the return to the laboratory when a program is run."""
    ready(page, base + LESSON)
    page.click('#reading')
    expect(page.locator('#code')).to_be_hidden()
    assert page.locator('#panel-path .prose').first.bounding_box()['width'] > 700
    page.locator('#panel-path .example').first.get_by_role('button', name='Esegui').click()
    expect(page.locator('#code')).to_be_visible()
    expect(page.locator('#reading')).to_have_text('Modalità di lettura')
    report('lettura: il testo a tutta pagina, e il ritorno al laboratorio')


def exercises(page, base):
    """A wrong start is refused; the solution, copied from the page, is accepted. The answers open and close."""
    count = questions = 0
    page.on('dialog', lambda dialog: dialog.accept())  # the solution of the previous exercise is left
    for module in MODULES:
        for name, _ in lessons_of(module):
            ready(page, f'{base}lab.html?modulo={module}&lezione={name}')
            for exercise in page.locator('.exercise:not(.question)').all():
                exercise.get_by_role('button', name='Comincia').click()
                page.click('#check')
                expect(exercise.locator('.failed')).to_be_visible()
                exercise.get_by_role('button', name='Suggerimento').click()
                assert exercise.locator('.hints li').count() == 1
                exercise.get_by_role('button', name='Mostra la soluzione').click()
                page.locator('textarea').fill('\n'.join(exercise.locator('.explained pre').all_inner_texts()))
                exercise.get_by_role('button', name='Verifica').click()
                expect(exercise.locator('.passed')).to_be_visible()
                count += 1
            for question in page.locator('.question').all():
                answer = question.locator('[role=status]')
                expect(answer).to_be_empty()
                question.get_by_role('button', name='Mostra').click()
                assert len(answer.inner_text().split()) > 60, name
                question.get_by_role('button', name='Nascondi').click()
                expect(answer).to_be_empty()
                questions += 1
    report(f'esercizi: {count} respinti all’inizio e accettati con la soluzione; domande: {questions}')


def phone(base):
    with chromium(viewport={'width': 360, 'height': 740}, has_touch=True, is_mobile=True) as context:
        page = watched(context, base)
        for address in ('', 'crediti.html', 'indici.html', 'en/', LESSON):
            page.goto(base + address)
            page.wait_for_timeout(600)
            # A page wider than the phone widens innerWidth as well: the comparison is with the width of the device.
            wide = page.evaluate('document.documentElement.scrollWidth')
            assert wide <= 360, (address, wide)
            for control in ('.modules', '#theme', '#tongue'):
                expect(page.locator(control).first).to_be_in_viewport()
        for module in MODULES:
            for name, _ in lessons_of(module):
                ready(page, f'{base}lab.html?modulo={module}&lezione={name}')
                expect(page.locator('.modules [aria-current]')).to_be_in_viewport(ratio=0.99)
                wide = page.evaluate(
                    "(p => p.scrollWidth - p.clientWidth)(document.querySelector('#panel-path'))"
                )
                assert wide <= 0, (name, wide)
        for area in ('code', 'result', 'study'):
            page.click(f'.areas-bar [data-area={area}]')
            expect(page.locator('#' + area)).to_be_visible()
        for address, views in (
            (LESSON, VIEWS),
            (PERMISSIONS, ALL_VIEWS['permissions']),
            (FLOWS, ALL_VIEWS['flows']),
        ):
            ready(page, base + address)
            page.locator('#panel-path .example').first.get_by_role('button', name='Al rallentatore').click()
            expect(page.locator('#result')).to_be_visible()
            for view in views:
                page.click('#view-' + view)
                wide = page.evaluate(
                    "(p => p.scrollWidth - p.clientWidth)(document.querySelector('#result'))"
                )
                assert wide <= 0, (view, wide)
            page.click('.areas-bar [data-area=study]')
            page.click('#tab-guide')
            wide = page.evaluate(
                "(p => p.scrollWidth - p.clientWidth)(document.querySelector('#panel-guide'))"
            )
            assert wide <= 0, (address, wide)
        assert not page.wrong, page.wrong
    report('telefono: una parte alla volta, nessuno scorrimento laterale della pagina e delle lezioni')


def main():
    with serve() as base:
        with chromium(permissions=['clipboard-read', 'clipboard-write'], reduced_motion='reduce') as context:
            page = watched(context, base)
            for part in (entry, lessons, attack, permissions, flows, editor, reading, exercises):
                part(page, base)
                assert not page.wrong, (part.__name__, page.wrong)
        phone(base)
    print('SUPERATA: laboratory')


if __name__ == '__main__':
    main()
