const BULLET_PREFIX = /^[✓・]/;

/** Description lines starting with ✓ or ・ are bullets and get a hanging indent. */
export function isBulletLine(line: string): boolean {
  return BULLET_PREFIX.test(line);
}

/** The line without its ✓ / ・ marker, for plain-text output. */
export function stripBullet(line: string): string {
  return line.replace(BULLET_PREFIX, "").trim();
}

// Up to the first 。！？ (CJK), or . ! ? followed by a space or the end (so "Next.js" is safe).
const FIRST_SENTENCE = /^.*?(?:[。！？]|[.!?](?=\s|$))/;

/**
 * A one-sentence summary of a description: the first sentence of its first line,
 * never ending in a colon that introduces a list.
 */
export function summarize(lines: readonly string[]): string {
  const first = lines[0] ?? "";
  const sentence = FIRST_SENTENCE.exec(first)?.[0] ?? first;
  return sentence.replace(/[:：]$/, "").trim();
}
