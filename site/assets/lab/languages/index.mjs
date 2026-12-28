// The languages of the laboratory, by the part of the site that uses them. The page knows only what a language offers:
//
//   reserved                 the words with a meaning of their own, by colour
//   file, blank, words       the name of a downloaded program, the program of an empty editor, the words of the page
//   compile(text)            the program, or a ProgramError
//   search(program)          { claims: [{ claim, verdict, events }…], states, complete }
//   first(program)           the run that opens with the program; follow(program, found): the one that the search has found
//   steps(run)               what has been done, one thing at a time; each has the line of the program that asks for it
//   draw(run, options)       its drawing, { node, mark }
//   story(run, at, program)  a moment in words
//   views                    { id, name, show(run, at, program, choose) }; choose(run): a view asks to follow another run
//   properties(result, open) the view of what the search has found; outcome(result): the same in a sentence
//   expected(outcome)        the outcome that a lesson declares, in words
//   size, differs, passed, broken   what the check of an exercise asks: see lessons/check.mjs
//   guide                    the file of the text, the instructions and the terms of the tables
import { permissions } from './permissions.mjs';
import { protocols } from './protocols.mjs';

const OF = { modelli: permissions };
export const languageOf = ({ id }) => OF[id] ?? protocols;
