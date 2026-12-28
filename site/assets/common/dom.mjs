// Small helpers for the page. Text always enters as text: nothing here gives HTML to the document from a string.
import { markdownMarkup } from './markdown.mjs';

export const $ = id => document.getElementById(id);
function fill(node, options, children) {
  for (const [key, value] of Object.entries(options)) {
    if (value === undefined || value === null || value === false) continue;
    if (key === 'data') Object.assign(node.dataset, value);
    else if (key.startsWith('on')) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? '' : value);
  }
  node.append(
    ...children.flat(Infinity).filter(child => child !== null && child !== undefined && child !== false),
  );
  return node;
}
export const el = (tag, options = {}, ...children) => fill(document.createElement(tag), options, children);
const SVG = 'http://www.w3.org/2000/svg';
export const svg = (tag, options = {}, ...children) =>
  fill(document.createElementNS(SVG, tag), options, children);
export const button = (label, onclick, options = {}) =>
  el('button', { type: 'button', onclick, ...options }, label);

// Drawings of assets/images/symbols.svg: decorative, always next to a text.
const SYMBOLS = new URL('../images/symbols.svg', import.meta.url).href;
export const symbol = (name, size = 44) =>
  svg(
    'svg',
    { class: 'symbol', width: size, height: size, 'aria-hidden': 'true' },
    svg('use', { href: SYMBOLS + '#' + name }),
  );

// The Markdown of the lessons: its markup is parsed as XML and only these elements are copied, without attributes.
const ELEMENTS = new Set(
  [
    'p h2 h3 h4 h5 h6 strong em br hr ul ol li blockquote pre code table thead tbody tr th td',
    'math mrow mi mn mo mtext mspace mfrac msqrt msub msup msubsup munder mover munderover mtable mtr mtd',
  ].flatMap(names => names.split(' ')),
);
const KEPT = ['form', 'stretchy', 'lspace', 'rspace', 'width'];
const MATH = 'http://www.w3.org/1998/Math/MathML';
export function markup(source) {
  const parsed = new DOMParser().parseFromString(
    '<div xmlns="http://www.w3.org/1999/xhtml">' + markdownMarkup(source) + '</div>',
    'application/xml',
  );
  const out = document.createDocumentFragment();
  if (parsed.querySelector('parsererror')) {
    out.append(source);
    return out;
  }
  (function copy(from, to) {
    for (const node of from.childNodes) {
      if (node.nodeType === 3) {
        // The punctuation that follows a formula stays on its line.
        const [, sign, rest] = /^([,.;:)»?!]*)([^]*)$/.exec(node.textContent);
        const formula = to.lastChild;
        if (sign && formula?.localName === 'math') {
          const joined = el('span', { class: 'joined' });
          formula.replaceWith(joined);
          joined.append(formula, sign);
          to.append(rest);
        } else to.append(node.textContent);
        continue;
      }
      if (node.nodeType !== 1 || !ELEMENTS.has(node.localName)) continue;
      const math = node.namespaceURI === MATH;
      const made = math
        ? document.createElementNS(MATH, node.localName)
        : document.createElement(node.localName);
      if (math)
        for (const name of KEPT)
          if (node.hasAttribute(name)) made.setAttribute(name, node.getAttribute(name));
      if (node.localName === 'p' && node.getAttribute('class') === 'formula') {
        made.className = 'formula';
        made.tabIndex = 0; // a long formula scrolls
      }
      if (node.localName === 'math' && to.className === 'formula') made.setAttribute('display', 'block');
      copy(node, made);
      to.append(node.localName === 'table' ? el('div', { class: 'wide', tabindex: '0' }, made) : made);
    }
  })(parsed.documentElement, out);
  return out;
}
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

// The tabs of a group: arrows move among them, and only the chosen one is reached with Tab.
export function tabs(list, choose) {
  const all = () => [...list.querySelectorAll('[role=tab]')].filter(tab => !tab.hidden);
  const select = (tab, focus = false) => {
    for (const one of list.querySelectorAll('[role=tab]')) {
      const chosen = one === tab;
      one.setAttribute('aria-selected', String(chosen));
      one.tabIndex = chosen ? 0 : -1;
    }
    if (focus) tab.focus();
    choose(tab.id);
  };
  list.addEventListener('click', event => {
    const tab = event.target.closest('[role=tab]');
    if (tab) select(tab);
  });
  list.addEventListener('keydown', event => {
    const move = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!move) return;
    event.preventDefault();
    const every = all();
    select(every[(every.indexOf(document.activeElement) + move + every.length) % every.length], true);
  });
  return id => select($(id));
}
