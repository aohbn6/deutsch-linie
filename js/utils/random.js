/** Returns a new array in random order (Fisher–Yates). */
export function shuffle(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

/** Returns up to `count` random items without repetition. */
export function pickRandom(items, count) {
  return shuffle(items).slice(0, count);
}
