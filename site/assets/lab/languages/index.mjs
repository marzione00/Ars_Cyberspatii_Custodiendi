// The languages of the laboratory, by the part of the site that uses them; a lesson can have one of its own. The page knows
// only what a language offers:
//
//   id                       its name in the addresses
//   reserved                 the words with a meaning of their own, by colour
//   file, blank, words       the name of a downloaded program, the program of an empty editor, the words of the page
//   compile(text)            the program, or a ProgramError
//   search(program)          { claims: [{ claim, verdict, events }…], states, complete }
//   first(program)           the run that opens with the program; follow(program, found): the one that the search has found
//   length(program, found)   the number that a lesson declares for what has been found: messages, commands, results
//   steps(run)               what has been done, one thing at a time; each has the line of the program that asks for it
//   draw(run, options)       its drawing, { node, mark }
//   story(run, at, program)  a moment in words
//   views                    { id, name, show(run, at, program, choose) }; choose(run): a view asks to follow another run
//   properties(result, open) the view of what the search has found; outcome(result): the same in a sentence
//   expected(outcome)        the outcome that a lesson declares, in words
//   size, differs, passed, broken   what the check of an exercise asks: see lessons/check.mjs
//   guide                    the file of the text, the instructions and the terms of the tables
import { flows } from './flows.mjs';
import { permissions } from './permissions.mjs';
import { protocols } from './protocols.mjs';

const ALL = [protocols, permissions, flows];
const OF = {
  modelli: permissions,
  2: permissions,
  'modelli/06-flusso-nei-programmi': flows,
  '0/02-saltzer-e-schroeder': permissions,
};
/** The language of a part, or of one of its lessons, by the name of the file; asked: the one that an address names. */
export function languageOf({ id }, lesson = '', asked = null) {
  const file = String(lesson ?? '').replace('.md', '');
  return ALL.find(one => one.id === asked) ?? OF[`${id}/${file}`] ?? OF[id] ?? protocols;
}
