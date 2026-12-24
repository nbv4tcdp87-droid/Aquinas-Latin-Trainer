// The lessons, in order. Each lesson is its own file; js/lessons.js draws them, and
// tools/check-lessons.mjs checks their quotations, paradigms and exercises.
import article from './01-article.js';
import personal from './02-personal.js';
import demonstratives from './03-demonstratives.js';
import relative from './04-relative.js';
import indefinite from './05-indefinite.js';
import comparison from './06-comparison.js';
import deponent from './07-deponent.js';
import participles from './08-participles.js';
import gerunds from './09-gerunds.js';
import infinitives from './10-infinitives.js';
import quod from './11-quod.js';
import subjunctiveForms from './12-subjunctive-forms.js';
import subjunctiveUses from './13-subjunctive-uses.js';
import impersonal from './14-impersonal.js';
import idioms from './15-idioms.js';
import skeleton from './16-skeleton.js';
import ellipsis from './17-ellipsis.js';
import genitive from './18-genitive.js';
import dative from './19-dative.js';
import ablative from './20-ablative.js';
import prepositions from './21-prepositions.js';
import correlatives from './22-correlatives.js';
import wordBuilding from './23-word-building.js';
import args from './24-arguments.js';
import distinctions from './25-distinctions.js';

// The lesson page's list shows each part under its own heading; lessons are numbered straight through.
export const PARTS = [
  {
    title: 'Part One: The Grammar',
    text: 'The forms and constructions the *Summa* needs beyond *Latin for the New Millennium*, Chapters 1–10.',
    lessons: [
      article,
      personal,
      demonstratives,
      relative,
      indefinite,
      comparison,
      deponent,
      participles,
      gerunds,
      infinitives,
      quod,
      subjunctiveForms,
      subjunctiveUses,
      impersonal,
      idioms,
    ],
  },
  {
    title: 'Part Two: Reading Thomas',
    text: 'How his sentences and arguments work: long sentences, words left out, what the cases and prepositions say, and how a proof is built and answered.',
    lessons: [
      skeleton,
      ellipsis,
      genitive,
      dative,
      ablative,
      prepositions,
      correlatives,
      wordBuilding,
      args,
      distinctions,
    ],
  },
];

export const LESSONS = PARTS.flatMap(part => part.lessons);
