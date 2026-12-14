/**
 * The panel's texts: one translator type for every element, built from Home
 * Assistant's backend translations. Formatting of numbers and dates is in
 * `format.ts`.
 *
 * Spec: CFG-08, U-17.
 */

/** Prefix of the panel's keys in Home Assistant's translations. */
export const KEY_PREFIX = "component.household_contracts.config_panel.";

/** Home Assistant's `localize` and the panel's translator have the same shape. */
export type LocalizeFunc = (key: string, values?: Record<string, string | number>) => string;
export type Translate = LocalizeFunc;

/**
 * A translator for the panel's keys. Missing keys show the key itself, so a
 * missing text is visible instead of empty.
 */
export function makeTranslator(localize: LocalizeFunc | null): Translate {
  return (key, values) => {
    const text = localize ? localize(KEY_PREFIX + key, values) : "";
    return text || key;
  };
}

/** Whether the texts must be loaded (again) for `language`. */
export function needsTranslations(loaded: string | null, language: string | undefined): boolean {
  return Boolean(language) && loaded !== language;
}

/**
 * A text with a count, from `<key>` or, for one, `<key>_one`. A language
 * without a singular text falls back to `<key>`: the translator returns the
 * key itself for a missing text, which is how the fallback is detected.
 */
export function counted(t: Translate, key: string, value: number): string {
  if (value === 1) {
    const dot = key.lastIndexOf(".");
    const one = `${key.slice(0, dot)}_one${key.slice(dot)}`;
    const text = t(one, { count: value });
    if (text !== one) return text;
  }
  return t(key, { count: value });
}
