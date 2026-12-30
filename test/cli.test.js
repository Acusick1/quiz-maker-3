import { test } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';

const cli = (...args) =>
  spawnSync(process.execPath, [new URL('../src/cli.js', import.meta.url).pathname, ...args], { encoding: 'utf8' });

test('the same shuffle number gives the sheet and the quizmaster copy the same order', () => {
  const sheet = cli('--count', '10', '--shuffle', '7');
  const answers = cli('--count', '10', '--shuffle', '7', '--answers');
  assert.equal(sheet.status, 0, sheet.stderr);
  assert.equal(answers.stdout.replaceAll(' *', ''), sheet.stdout);
});

test('a different shuffle number gives a different order', () => {
  assert.notEqual(cli('--count', '10', '--shuffle', '2').stdout, cli('--count', '10', '--shuffle', '3').stdout);
});

test('without the flag the shuffle number is 1', () => {
  assert.equal(cli('--count', '10').stdout, cli('--count', '10', '--shuffle', '1').stdout);
});

for (const bad of ['abc', '', '1.5', '1e3', '0x10', '4294967296']) {
  test(`a shuffle of ${JSON.stringify(bad)} is refused`, () => {
    const result = cli(`--shuffle=${bad}`);
    assert.equal(result.status, 1);
    assert.match(result.stderr, /Shuffle must be a whole number from 0 to 4294967295/);
  });
}
