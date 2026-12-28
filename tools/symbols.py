"""Draws site/assets/images/symbols.svg: python3 tools/symbols.py

Every symbol is a small isometric scene in a square of 64: x goes down to the right, y down to the left, z up.
"""

import re
from math import cos, pi, sin, sqrt
from pathlib import Path

DARK, LOW, MID, HIGH, ICE, LIT = '#17130b', '#33280f', '#6b4f1c', '#b0842f', '#5fa9c2', '#ffd27a'
C, S = sqrt(3) / 2, 0.5


class Scene:
    def __init__(self, centre=(32, 34)):
        self.c, self.out = centre, []

    def at(self, x, y, z=0):
        return (self.c[0] + (x - y) * C, self.c[1] + (x + y) * S - z)

    def path(self, points, close=True, fill='none', **more):
        d = (
            'M'
            + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in (self.at(*p) for p in points))
            + ('Z' if close else '')
        )
        extra = ''.join(f' {k.replace("_", "-")}="{v}"' for k, v in more.items())
        self.out.append(f'<path d="{d}"' + (f' fill="{fill}"' if fill != 'none' else '') + extra + '/>')

    def line(self, *points, **more):
        self.path(points, close=False, **more)

    def box(self, x, y, z, w, d, h, top=MID, left=DARK, right=LOW):
        self.path([(x, y + d, z), (x + w, y + d, z), (x + w, y + d, z + h), (x, y + d, z + h)], fill=left)
        self.path([(x + w, y, z), (x + w, y + d, z), (x + w, y + d, z + h), (x + w, y, z + h)], fill=right)
        self.path([(x, y, z + h), (x + w, y, z + h), (x + w, y + d, z + h), (x, y + d, z + h)], fill=top)

    def ring(self, x, y, z, r, plane='xy', fill='none', turn=(0, 1), **more):
        pts = []
        for i in range(37):
            a = 2 * pi * (turn[0] + (turn[1] - turn[0]) * i / 36)
            u, v = r * cos(a), r * sin(a)
            pts.append({'xy': (x + u, y + v, z), 'xz': (x + u, y, z + v), 'yz': (x, y + u, z + v)}[plane])
        self.path(pts, close=turn == (0, 1), fill=fill, **more)

    def ball(self, x, y, z, r, fill=DARK):
        a, b = self.at(x, y, z)
        self.out.append(f'<circle cx="{a:.1f}" cy="{b:.1f}" r="{r:.1f}" fill="{fill}"/>')


def frame(drawn):
    """The smallest square that holds the whole drawing, never smaller than 56."""
    xs, ys = [], []
    for piece in drawn:
        if piece.startswith('<circle'):
            x, y, r = (float(v) for v in re.search(r'cx="(\S+)" cy="(\S+)" r="(\S+)"', piece).groups())
            points = [(x - r, y - r), (x + r, y + r)]
        else:
            path = re.search(r' d="([^"]*)"', piece).group(1)
            points = [(float(a), float(b)) for a, b in re.findall(r'(-?[\d.]+) (-?[\d.]+)', path)]
        xs += [x for x, _ in points]
        ys += [y for _, y in points]
    side = max(max(xs) - min(xs), max(ys) - min(ys), 50) + 6
    return f'{(min(xs) + max(xs) - side) / 2:.1f} {(min(ys) + max(ys) - side) / 2:.1f} {side:.1f} {side:.1f}'


def recinto():
    s = Scene(centre=(32, 38))
    # A wall with an opening, and what it protects.
    s.box(-20, -20, 0, 40, 4, 12, top=HIGH)
    s.box(-20, -16, 0, 4, 32, 12, top=HIGH)
    s.box(-7, -7, 0, 13, 13, 15, top=ICE)
    s.box(16, -16, 0, 4, 32, 12, top=HIGH)
    s.box(-20, 16, 0, 13, 4, 12, top=HIGH)
    s.box(7, 16, 0, 13, 4, 12, top=HIGH)
    return s


def disco():
    s = Scene(centre=(32, 36))
    # A cipher disc: two crowns of letters, the inner one turned by some places.
    s.ring(0, 0, -4, 25, fill=DARK)
    s.ring(0, 0, 0, 25, fill=LOW)
    for i in range(12):
        a = pi * i / 6
        s.line((19 * cos(a), 19 * sin(a), 0), (25 * cos(a), 25 * sin(a), 0))
    s.ring(0, 0, 4, 17, fill=MID)
    for i in range(12):
        a = pi * i / 6 + pi / 12
        s.line((11 * cos(a), 11 * sin(a), 4), (17 * cos(a), 17 * sin(a), 4))
    s.ring(0, 0, 6, 9, fill=HIGH)
    s.box(-2, -2, 6, 4, 4, 5, top=ICE)
    return s


def lucchetto():
    s = Scene(centre=(31, 42))
    for r in (13, 9):
        s.ring(0, 0, 17, r, plane='yz', turn=(0, 0.5))
    for y in (-13, -9, 9, 13):
        s.line((0, y, 6), (0, y, 17))
    s.box(-8, -17, -12, 16, 34, 20, top=HIGH, right=MID)
    s.ring(8, 0, 0, 3.4, plane='yz', fill=ICE)
    s.line((8, 0, -3), (8, 0, -8), stroke_width='2.4')
    return s


def tabella():
    s = Scene(centre=(32, 34))
    # A matrix of subjects and objects: the height of a cell says how much it allows.
    s.box(-21, -21, -3, 42, 42, 3, top=LOW)
    for i, row in enumerate(((9, 0, 4), (0, 13, 4), (4, 0, 9))):
        for j, h in enumerate(row):
            fill = {0: DARK, 4: MID, 9: HIGH, 13: ICE}[h]
            s.box(-18 + 12.5 * i, -18 + 12.5 * j, 0, 11, 11, max(h, 0.6), top=fill)
    return s


def livelli():
    s = Scene(centre=(32, 40))
    # Three levels, one above the other, and what goes up from one to the next.
    s.box(-20, -20, -6, 40, 40, 4, top=LOW)
    s.line((0, 0, -2), (0, 0, 6), stroke_dasharray='2 2.4')
    s.box(-15, -15, 6, 30, 30, 4, top=MID)
    s.line((0, 0, 10), (0, 0, 18), stroke_dasharray='2 2.4')
    s.box(-10, -10, 18, 20, 20, 4, top=HIGH)
    s.box(-4, -4, 22, 8, 8, 6, top=ICE)
    return s


def confronto():
    s = Scene(centre=(32, 38))
    # The same thing twice, on two tracks; one of the two has something that the other lacks.
    for y in (-18, 4):
        s.box(-22, y, -4, 44, 14, 4, top=LOW)
    s.box(-18, -15, 0, 8, 8, 8, top=HIGH)
    s.box(-4, -15, 0, 8, 8, 14, top=ICE)
    s.box(10, -15, 0, 8, 8, 8, top=HIGH)
    s.box(-18, 7, 0, 8, 8, 8, top=HIGH)
    s.line((-4, 7, 0), (4, 7, 0), (4, 15, 0), (-4, 15, 0), (-4, 7, 0), stroke_dasharray='2 2.4')
    s.box(10, 7, 0, 8, 8, 8, top=HIGH)
    return s


def flusso():
    s = Scene(centre=(32, 40))
    # The lines of a program, and what goes from one to the next.
    s.box(-20, -20, -5, 40, 40, 4, top=LOW)
    for y, w, top in ((-15, 30, HIGH), (-3, 18, ICE), (9, 24, HIGH)):
        s.box(-15, y, -1, w, 6, 6, top=top)
    s.line((8, -9, -1), (8, 0, -1), (3, 0, -1), stroke_dasharray='2 2.4')
    s.line((-6, 3, -1), (-6, 9, -1), stroke_dasharray='2 2.4')
    return s


def scambio():
    s = Scene(centre=(32, 38))
    # Two participants, and a closed message on the way.
    s.box(-26, -7, 0, 13, 14, 16, top=HIGH)
    s.line((-13, 0, 4), (13, 0, 4), stroke_dasharray='2 2.4')
    s.box(-5, -6, 2, 10, 12, 7, top=ICE)
    s.line((-5, -6, 9), (0, 0, 9), (5, -6, 9))
    s.box(13, -7, 0, 13, 14, 16, top=HIGH)
    return s


def varco():
    s = Scene(centre=(32, 42))
    # A gate: two pillars, a beam, and the way through it.
    s.path([(-20, -5, 0), (20, -5, 0), (20, 5, 0), (-20, 5, 0)], fill=LOW)
    s.box(-3, -19, 0, 7, 8, 26, top=HIGH)
    s.box(-1, -11, 0, 3, 22, 14, top=ICE)
    s.box(-3, 11, 0, 7, 8, 26, top=HIGH)
    s.box(-3, -19, 26, 7, 38, 5, top=LIT)
    return s


def emissione():
    s = Scene(centre=(28, 40))
    # A processor, and what leaves it without being asked for.
    s.box(-15, -15, 0, 30, 30, 5, top=MID)
    s.box(-8, -8, 5, 16, 16, 4, top=ICE)
    for i in range(4):
        s.line((15, -11 + 7.3 * i, 2), (20, -11 + 7.3 * i, 2))
        s.line((-11 + 7.3 * i, 15, 2), (-11 + 7.3 * i, 20, 2))
    for r in (10, 16, 22):
        s.ring(0, 0, 12, r, plane='xz', turn=(0.08, 0.28), stroke=ICE)
    return s


def rete():
    s = Scene(centre=(32, 34))
    places = [(-20, -6), (0, -20), (20, -2), (6, 18), (-14, 16), (0, 0)]
    for a, b in ((0, 1), (1, 2), (2, 3), (3, 4), (4, 0), (5, 0), (5, 2), (5, 3)):
        s.line((*places[a], 3), (*places[b], 3), stroke_width='1.6')
    for i, (x, y) in enumerate(places):
        half = 6 if i == 5 else 4.4
        s.box(x - half, y - half, 0, 2 * half, 2 * half, 9 if i == 5 else 6, top=ICE if i == 5 else HIGH)
    return s


def finestre():
    s = Scene(centre=(30, 40))
    # Pages of different sites, and the thread that follows a visitor from one to the other.
    for i, x in enumerate((-16, 0, 16)):
        fill = (LOW, MID, HIGH)[i]
        s.path([(x, -15, 0), (x, 15, 0), (x, 15, 26), (x, -15, 26)], fill=fill)
        s.path([(x, -15, 21), (x, 15, 21), (x, 15, 26), (x, -15, 26)], fill=DARK)
    s.line((-22, 3, 11), (24, 3, 11), stroke=ICE, stroke_width='2')
    for x in (-16, 0, 16):
        s.ball(x, 3, 11, 2.6, fill=ICE)
    return s


def traccia():
    s = Scene(centre=(32, 44))
    # A sequence of measures, the threshold, and the one that goes beyond it.
    s.box(-24, -7, -3, 48, 14, 3, top=LOW)
    for i, h in enumerate((8, 11, 7, 27, 10, 6)):
        s.box(-22 + 7.6 * i, -4, 0, 5.8, 8, h, top=ICE if h > 20 else HIGH)
    s.line((-24, 7, 17), (24, 7, 17), stroke_dasharray='2 2.4')
    return s


def catena():
    s = Scene(centre=(32, 38))
    # The pieces that a product is made of, one on the other; one of them comes from elsewhere.
    s.box(-22, -10, 0, 14, 20, 8, top=MID)
    s.box(-6, -10, 0, 14, 20, 8, top=MID, left=ICE)
    s.box(10, -10, 0, 14, 20, 8, top=MID)
    s.box(-14, -9, 8, 14, 18, 8, top=HIGH)
    s.box(2, -9, 8, 14, 18, 8, top=HIGH)
    s.box(-6, -8, 16, 14, 16, 8, top=LIT)
    return s


# The symbols by the parts of the site, in the order of the menu.
NAMES = [
    'recinto',
    'disco',
    'lucchetto',
    'tabella',
    'livelli',
    'confronto',
    'flusso',
    'scambio',
    'varco',
    'emissione',
    'rete',
    'finestre',
    'traccia',
    'catena',
]


def main():
    rows = [
        '<!-- Symbols of Ars Cyberspatii Custodiendi, Marzio De Corato, 2026, CC BY-NC-SA 4.0. Written by tools/symbols.py. -->',
        '<svg xmlns="http://www.w3.org/2000/svg">',
    ]
    for name in NAMES:
        drawn = globals()[name]().out
        rows.append(
            f'<symbol id="{name}" viewBox="{frame(drawn)}"><g fill="none" stroke="currentColor" stroke-width="1.3" '
            f'stroke-linejoin="round" stroke-linecap="round">{"".join(drawn)}</g></symbol>'
        )
    rows.append('</svg>')
    target = Path(__file__).resolve().parents[1] / 'site/assets/images/symbols.svg'
    target.write_text('\n'.join(rows) + '\n', encoding='utf-8')


if __name__ == '__main__':
    main()
