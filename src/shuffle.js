/** Small seeded random generator (mulberry32), so a seed always gives the same numbers. */
function seededRandom(seed) {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Shuffle a copy of `items`. The same seed and question id always give the same
 * order, so a question keeps its order whichever other questions are picked.
 */
export function shuffle(items, seed, questionId) {
  const next = seededRandom(Math.imul(seed, 0x9e3779b1) ^ Math.imul(questionId, 0x85ebca6b));
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}
