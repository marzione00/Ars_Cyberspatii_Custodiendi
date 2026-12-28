// Formulas: from the notation of LaTeX, for the part used in the lessons, to MathML. From Ars Programmandi,
// with the notation of Dirac and the matrices added: \ket{x}, \bra{x}, \braket{x}{y}, \pmatrix{a & b \\ c & d}.
export const escapeHTML = text =>
  String(text).replace(
    /[&<>"']/g,
    c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c],
  );

// Restricted Markdown + mathematical notation. Escaping comes before markup; raw HTML and links are inert.
const GREEK = {
  alpha: 'α',
  beta: 'β',
  gamma: 'γ',
  delta: 'δ',
  epsilon: 'ε',
  theta: 'θ',
  lambda: 'λ',
  mu: 'μ',
  sigma: 'σ',
  rho: 'ρ',
  pi: 'π',
  phi: 'φ',
  omega: 'ω',
  Delta: 'Δ',
  Sigma: 'Σ',
  sum: '∑',
  prod: '∏',
  bigotimes: '⨂',
  int: '∫',
  infty: '∞',
  times: '×',
  cdot: '·',
  pm: '±',
  leq: '≤',
  geq: '≥',
  neq: '≠',
  approx: '≈',
  bar: '¯',
  zeta: 'ζ',
  eta: 'η',
  iota: 'ι',
  kappa: 'κ',
  nu: 'ν',
  xi: 'ξ',
  tau: 'τ',
  upsilon: 'υ',
  chi: 'χ',
  psi: 'ψ',
  varepsilon: 'ε',
  vartheta: 'ϑ',
  varphi: 'ϕ',
  Gamma: 'Γ',
  Theta: 'Θ',
  Lambda: 'Λ',
  Xi: 'Ξ',
  Pi: 'Π',
  Phi: 'Φ',
  Psi: 'Ψ',
  Omega: 'Ω',
  le: '≤',
  ge: '≥',
  ne: '≠',
  sim: '∼',
  equiv: '≡',
  cong: '≅',
  propto: '∝',
  ll: '≪',
  gg: '≫',
  to: '→',
  vdash: '⊢',
  models: '⊨',
  parallel: '∥',
  rightarrow: '→',
  leftarrow: '←',
  Rightarrow: '⇒',
  Leftrightarrow: '⇔',
  mapsto: '↦',
  in: '∈',
  notin: '∉',
  subset: '⊂',
  subseteq: '⊆',
  cup: '∪',
  cap: '∩',
  emptyset: '∅',
  forall: '∀',
  exists: '∃',
  mid: '∣',
  perp: '⊥',
  partial: '∂',
  nabla: '∇',
  mp: '∓',
  div: '÷',
  ast: '∗',
  circ: '∘',
  ldots: '…',
  dots: '…',
  cdots: '⋯',
  ell: 'ℓ',
  hbar: 'ℏ',
  prime: '′',
  lfloor: '⌊',
  rfloor: '⌋',
  lceil: '⌈',
  rceil: '⌉',
  langle: '⟨',
  rangle: '⟩',
  neg: '¬',
  wedge: '∧',
  vee: '∨',
  otimes: '⊗',
  oplus: '⊕',
  dagger: '†',
  Vert: '‖',
  vert: '|',
};
const LETTER = /^[\p{L}∞∅…⋯]$/u;
const BAR = '<mo stretchy="false" lspace="0" rspace="0">|</mo>';
const FENCES = new Set('langle rangle lfloor rfloor lceil rceil'.split(' '));
const RIGHT = /^\\right(?![A-Za-z])/;
/** The bold letter of the mathematical alphabet, for a vector: the capitals, the small letters and the Greek ones. */
const bold = letter => {
  const code = letter.charCodeAt(0);
  const [first, start] = code > 900 ? [0x3b1, 0x1d6c2] : code > 96 ? [97, 0x1d41a] : [65, 0x1d400];
  return String.fromCodePoint(start + code - first);
};
/** The letters of the sets of numbers. */
const DOUBLE = { C: 'ℂ', F: '𝔽', N: 'ℕ', Q: 'ℚ', R: 'ℝ', Z: 'ℤ' };
const NAMED = new Set('log ln exp sin cos tan sinh cosh max min lim det dim gcd Pr arg sup inf'.split(' '));
export function mathMarkup(tex) {
  if (typeof tex !== 'string' || tex.length > 1000) return '<code>' + escapeHTML(tex) + '</code>';
  let i = 0;
  let steps = 0;
  function group(depth) {
    if (depth > 14 || ++steps > 3000) throw Error('formula too complex');
    if (tex[i] === '{') {
      i++;
      const s = sequence('}', depth + 1);
      if (tex[i] !== '}') throw Error('open group');
      i++;
      return '<mrow>' + s + '</mrow>';
    }
    return atom(depth + 1);
  }
  function atom(depth) {
    if (depth > 14 || ++steps > 3000) throw Error('formula too complex');
    let c = tex[i++];
    if (c === undefined) throw Error('open formula');
    if (c === '{') {
      i--;
      return group(depth + 1);
    }
    if (c === '\\') {
      const m = tex.slice(i).match(/^[A-Za-z]+/);
      if (!m) {
        const s = tex[i++] ?? '';
        return ' ,;:!'.includes(s) ? '<mspace width="0.2em"/>' : '<mo>' + escapeHTML(s) + '</mo>';
      }
      i += m[0].length;
      const cmd = m[0];
      if (cmd === 'quad' || cmd === 'qquad')
        return '<mtext>' + (cmd === 'quad' ? '\u2003' : '\u2003\u2003') + '</mtext>';
      if (cmd === 'text' || cmd === 'mathrm') {
        const label = /^\s*\{([^{}]*)\}/.exec(tex.slice(i));
        if (label) {
          i += label[0].length;
          // MathML drops the spaces at the ends of a text: those that are written there are kept.
          const kept = label[1].replace(/^\s+|\s+$/g, '\u00a0');
          return '<mtext>' + escapeHTML(kept) + '</mtext>';
        }
      }
      if (cmd === 'ket' || cmd === 'bra') {
        const inner = group(depth + 1);
        return (
          '<mrow>' +
          (cmd === 'ket'
            ? BAR + inner + '<mo stretchy="false">⟩</mo>'
            : '<mo stretchy="false">⟨</mo>' + inner + BAR) +
          '</mrow>'
        );
      }
      if (cmd === 'braket')
        return (
          '<mrow><mo stretchy="false">⟨</mo>' +
          group(depth + 1) +
          BAR +
          group(depth + 1) +
          '<mo stretchy="false">⟩</mo></mrow>'
        );
      if (cmd === 'bmod') return '<mo lspace="0.35em" rspace="0.35em">mod</mo>';
      if (cmd === 'pmod')
        return (
          '<mrow><mtext>\u2003(mod\u00a0</mtext>' + group(depth + 1) + '<mo stretchy="false">)</mo></mrow>'
        );
      if (cmd === 'mathbf' || cmd === 'boldsymbol')
        return group(depth + 1).replace(
          /<mi>([A-Za-zα-ω])<\/mi>/g,
          (_, letter) => `<mi>${bold(letter)}</mi>`,
        );
      if (cmd === 'mathbb')
        return group(depth + 1).replace(
          /<mi>([A-Z])<\/mi>/g,
          (_, letter) => `<mi>${DOUBLE[letter] ?? letter}</mi>`,
        );
      if (cmd === 'pmatrix') return matrix(depth + 1);
      if (cmd === 'frac') return '<mfrac>' + group(depth + 1) + group(depth + 1) + '</mfrac>';
      if (cmd === 'sqrt') return '<msqrt>' + group(depth + 1) + '</msqrt>';
      if (['bar', 'hat', 'tilde', 'overline', 'widehat', 'vec', 'dot', 'ddot'].includes(cmd))
        return (
          '<mover>' +
          group(depth + 1) +
          '<mo>' +
          ({ hat: '^', widehat: '^', tilde: '~', vec: '→', dot: '˙', ddot: '¨' }[cmd] ?? '¯') +
          '</mo></mover>'
        );
      if (NAMED.has(cmd)) {
        // A thin space on the left too, when a factor comes before the name.
        const after = /[\w})]\s*$/.test(tex.slice(0, i - cmd.length - 1));
        return `<mo lspace="${after ? '0.16em' : '0'}" rspace="0.16em">${cmd}</mo>`;
      }
      if (['mathcal', 'mathit', 'mathsf', 'displaystyle', 'textstyle'].includes(cmd))
        return cmd.endsWith('style') ? '<mspace width="0"/>' : group(depth + 1);
      if (Object.hasOwn(GREEK, cmd)) {
        const tag = LETTER.test(GREEK[cmd]) ? 'mi' : 'mo';
        return `<${tag}${FENCES.has(cmd) ? ' stretchy="false"' : ''}>${GREEK[cmd]}</${tag}>`;
      }
      // Between \left and \right the brackets are as tall as what they enclose.
      if (cmd === 'left') {
        const tall = () => atom(depth + 1).replace(' stretchy="false"', '');
        const open = tall();
        const inside = sequence(RIGHT, depth + 1);
        if (!RIGHT.test(tex.slice(i))) throw Error('open bracket');
        i += '\\right'.length;
        return '<mrow>' + open + inside + tall() + '</mrow>';
      }
      return '<mtext>' + escapeHTML('\\' + cmd) + '</mtext>';
    }
    if (/\d/.test(c)) {
      // The comma of an Italian decimal is written {,} and belongs to the number.
      const [rest] = /^\d*(?:(?:\.|\{,\})\d+)?/.exec(tex.slice(i));
      i += rest.length;
      c += rest.replace('{,}', ',');
      return '<mn>' + escapeHTML(c) + '</mn>';
    }
    if (/[A-Za-z]/.test(c)) return '<mi>' + c + '</mi>';
    if (/\s/.test(c)) return '';
    // A minus or a plus is a sign when nothing precedes it, an operation otherwise.
    if (c === '-' || c === '+') {
      const before = tex
        .slice(0, i - 1)
        .trimEnd()
        .at(-1);
      const sign = c === '-' ? '−' : '+';
      return !before || '([{=,<>+-&'.includes(before)
        ? `<mo form="prefix" lspace="0" rspace="0">${sign}</mo>`
        : `<mo>${sign}</mo>`;
    }
    if (c === '/') return '<mo lspace="0" rspace="0">/</mo>';
    if (c === '|') return BAR;
    if ('()[]'.includes(c)) return '<mo stretchy="false">' + c + '</mo>';
    return '<mo>' + escapeHTML(c) + '</mo>';
  }
  // \pmatrix{a & b \\ c & d}: the cells are separate formulas.
  function matrix() {
    let level = 0;
    const from = i + 1;
    do {
      if (tex[i] === '{') level++;
      if (tex[i] === '}') level--;
      i++;
      if (i > tex.length) throw Error('open matrix');
    } while (level);
    const rows = tex
      .slice(from, i - 1)
      .split('\\\\')
      .map(
        row =>
          '<mtr>' +
          row
            .split('&')
            .map(cell => '<mtd>' + inner(cell.trim()) + '</mtd>')
            .join('') +
          '</mtr>',
      );
    return '<mrow><mo>(</mo><mtable>' + rows.join('') + '</mtable><mo>)</mo></mrow>';
  }
  const inner = cell => mathMarkup(cell).replace(/^<math[^>]*>|<\/math>$/g, '');
  function sequence(stop, depth) {
    let s = '';
    const ends = () => (stop === RIGHT ? RIGHT.test(tex.slice(i)) : tex[i] === stop);
    while (i < tex.length && !ends()) {
      let a = atom(depth);
      let sub = null;
      let sup = null;
      while (tex[i] === '_' || tex[i] === '^') {
        const t = tex[i++];
        const v = group(depth + 1);
        if (t === '_') sub = v;
        else sup = v;
      }
      const limits = /^<mo[^>]*>(?:[∑∏⨂]|lim|max|min)</.test(a);
      if (limits && sub)
        a = sup ? `<munderover>${a}${sub}${sup}</munderover>` : `<munder>${a}${sub}</munder>`;
      else if (sub && sup) a = '<msubsup>' + a + sub + sup + '</msubsup>';
      else if (sub) a = '<msub>' + a + sub + '</msub>';
      else if (sup) a = '<msup>' + a + sup + '</msup>';
      s += a;
    }
    return s;
  }
  try {
    return '<math xmlns="http://www.w3.org/1998/Math/MathML"><mrow>' + sequence(null, 0) + '</mrow></math>';
  } catch {
    return '<code>' + escapeHTML(tex) + '</code>';
  }
}
