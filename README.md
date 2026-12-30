# quiz-maker

Makes quiz sheets for the Friday social from our question bank.

## Usage

    node src/cli.js --count 10
    node src/cli.js --count 6 --topic geography --answers

Questions live in `bank/questions.json`. Each one has a topic, a difficulty
(1 to 3), the question, the right answer and some wrong ones. Easier questions
come first on the sheet. Add `--answers` for the quizmaster's copy.

`--rounds 3` splits the sheet, `--sheet` prints a blank answer sheet for teams and
`--topics` shows what is in the bank. `--max-difficulty 2` leaves the hard ones out.

The choices are shuffled so the right answer is not always A. `--shuffle 7` picks
a different order; the same number always gives the same order, so print the
question sheet and the quizmaster's copy with the same number. Without the flag
the number is 1. It must be a whole number from 0 to 4294967295.

## Tests

    npm test
