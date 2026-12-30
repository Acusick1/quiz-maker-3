import { pickQuestions } from './pick.js';
import { shuffle } from './shuffle.js';

const LETTERS = 'ABCDEF';
const MAX_SHUFFLE = 2 ** 32 - 1;

export function buildQuiz(bank, options) {
  const seed = options.shuffle ?? 1;
  if (!Number.isInteger(seed) || seed < 0 || seed > MAX_SHUFFLE) {
    throw new Error(`Shuffle must be a whole number from 0 to ${MAX_SHUFFLE}`);
  }
  return pickQuestions(bank, options).map((q, i) => {
    const choices = shuffle([q.answer, ...q.wrong].slice(0, LETTERS.length), seed, q.id);
    return {
      number: i + 1,
      topic: q.topic,
      question: q.question,
      choices,
      correct: choices.indexOf(q.answer),
    };
  });
}

export const letter = (index) => LETTERS[index];
