// The comments of a program beside the lines they explain. A comment on its own line speaks of the code that follows
// it, up to the next comment; what comes before the first empty line speaks of the whole program.
// From Ars Programmandi, reduced to one language.
const NOTE = /^(\s*)\/\/[ \t]?(.*)$/;

/** The program one line at a time. note: the text of a line that is only a comment, otherwise null. */
export const rows = code =>
  code.split('\n').map(text => ({ text, note: NOTE.exec(text)?.[2].trim() ?? null }));

/** The program in parts, each with what the author says about it: { notes: […], code: […lines] }. */
export function explained(code) {
  const out = [];
  let part = null;
  const open = () => {
    part = { notes: [], code: [] };
    out.push(part);
  };
  for (const { text, note } of rows(code)) {
    if (note !== null) {
      if (!part || part.code.length) open();
      part.notes.push(note);
    } else if (!text.trim()) {
      if (part?.notes.length && !part.code.length) part = null;
      else part?.code.push(text);
    } else {
      if (!part) open();
      part.code.push(text);
    }
  }
  for (const { code: lines } of out) while (lines.length && !lines.at(-1).trim()) lines.pop();
  return out;
}
/** The same program for an editor that shows so many columns: long comments go on to the next line. */
export function fit(code, columns) {
  return rows(code)
    .flatMap(({ text, note }) => {
      if (note === null || text.length <= columns) return [text];
      const [, space] = NOTE.exec(text);
      const room = Math.max(18, columns - space.length - 3);
      const lines = [''];
      for (const word of note.split(' ')) {
        if (lines.at(-1) && lines.at(-1).length + 1 + word.length > room) lines.push(word);
        else lines[lines.length - 1] += (lines.at(-1) ? ' ' : '') + word;
      }
      return lines.map(line => `${space}// ${line}`);
    })
    .join('\n');
}
