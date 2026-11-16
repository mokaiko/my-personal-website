const BULLET_PREFIX = /^[✓・]/;

/** Description lines starting with ✓ or ・ are bullets and get a hanging indent. */
export function isBulletLine(line: string): boolean {
  return BULLET_PREFIX.test(line);
}
