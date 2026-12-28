// Checks the answer to an exercise. The program must keep what the exercise is about, respect the constraints that the text
// declares, and leave nothing wrong to the search: every program that does it is accepted.
import { it } from '../../common/i18n.mjs';

const no = message => ({ passed: false, message });
const RIGHT = ['none', 'reached'];

/** language: what it asks of a program is in differs(), size(), broken(), passed; see languages/index.mjs. */
export function check(text, exercise, language) {
  const code = text.replace(/\/\/[^\n]*|\/\*[\s\S]*?\*\//g, '');
  for (const { refuse, demand, message } of exercise.rules)
    if ((refuse && new RegExp(refuse).test(code)) || (demand && !new RegExp(demand).test(code)))
      return no(message);
  let mine;
  try {
    mine = language.compile(text);
  } catch (error) {
    if (error.name !== 'ProgramError') throw error;
    return no(it`Riga ${error.line}. ` + error.message);
  }
  const different = language.differs(mine, language.compile(exercise.solution));
  if (different) return no(different);
  for (const { most, message } of exercise.rules) if (most && language.size(mine) > most) return no(message);
  const broken = language.search(mine).claims.find(({ verdict }) => !RIGHT.includes(verdict));
  return broken ? no(language.broken(broken)) : { passed: true, message: language.passed };
}
