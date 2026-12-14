/**
 * A translator over the integration's own panel texts, for element tests that
 * check what the household reads (summaries, status lines) rather than keys.
 */

import { readFileSync } from "node:fs";
import { join } from "node:path";

import type { Translate } from "../../src/core/i18n.ts";

const translations = join(import.meta.dirname, "../../../custom_components/household_contracts/translations");

function flatten(tree: Record<string, unknown>, prefix = "", into = new Map<string, string>()): Map<string, string> {
  for (const [key, value] of Object.entries(tree)) {
    if (value !== null && typeof value === "object") flatten(value as Record<string, unknown>, `${prefix}${key}.`, into);
    else into.set(`${prefix}${key}`, String(value));
  }
  return into;
}

/** The panel's translator in `language`; a missing key comes back as the key, as in the panel. */
export function translator(language: "en" | "de" = "en"): Translate {
  const texts = flatten(JSON.parse(readFileSync(join(translations, `${language}.json`), "utf8")).config_panel);
  return (key, values) => {
    const text = texts.get(key);
    if (text === undefined) return key;
    return text.replace(/\{(\w+)\}/g, (_, name: string) => String(values?.[name] ?? `{${name}}`));
  };
}
