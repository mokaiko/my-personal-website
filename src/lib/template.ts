const PLACEHOLDER = /(\{\w+\})/;

/**
 * Splits a translated template such as "© {year} {name}." into parts, replacing each
 * `{key}` with its value. Values may be React nodes, so word order stays per-locale.
 */
export function fillTemplate<T>(
  template: string,
  values: Readonly<Record<string, T>>,
): (string | T)[] {
  return template
    .split(PLACEHOLDER)
    .filter(Boolean)
    .map((part) => {
      const key = /^\{(\w+)\}$/.exec(part)?.[1];
      if (key === undefined) return part;
      if (!(key in values)) throw new Error(`No value for {${key}}`);
      return values[key] as T;
    });
}
