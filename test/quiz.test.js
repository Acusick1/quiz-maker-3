import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBank } from '../src/bank.js';
import { buildQuiz } from '../src/build.js';
import { pickQuestions } from '../src/pick.js';
import { renderQuiz } from '../src/render.js';

const q = (id, topic, difficulty = 1) => ({ id, topic, difficulty, question: `q${id}`, answer: 'yes', wrong: ['no'] });
const bank = loadBank([q(1, 'a', 3), q(2, 'a'), q(3, 'a'), q(4, 'b', 2)]);

test('spreads across topics and orders by difficulty', () => {
  assert.deepEqual(pickQuestions(bank, { count: 2 }).map((x) => x.id), [4, 1]);
});

test('filters by topic', () => {
  assert.equal(pickQuestions(bank, { count: 3, topic: 'a' }).every((x) => x.topic === 'a'), true);
});

test('asking for too many is an error', () => {
  assert.throws(() => pickQuestions(bank, { count: 9 }), /Only 4/);
});

test('only the quizmaster copy marks answers', () => {
  const quiz = buildQuiz(bank, { count: 1 });
  assert.doesNotMatch(renderQuiz(quiz), /\*/);
  assert.match(renderQuiz(quiz, { answers: true }), /yes \*/);
});

test('refuses duplicate ids', () => {
  assert.throws(() => loadBank([q(1, 'a'), q(1, 'b')]), /Duplicate/);
});

test('the right answer is not always A', () => {
  const many = loadBank(Array.from({ length: 20 }, (_, i) => ({ ...q(i + 1, 'a'), wrong: ['w1', 'w2', 'w3'] })));
  const quiz = buildQuiz(many, { count: 20 });
  assert.notDeepEqual(new Set(quiz.map((x) => x.correct)), new Set([0]));
  for (const x of quiz) {
    assert.equal(x.choices[x.correct], 'yes');
    assert.deepEqual([...x.choices].sort(), ['w1', 'w2', 'w3', 'yes']);
  }
});
