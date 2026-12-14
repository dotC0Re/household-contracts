import assert from "node:assert/strict";
import { test } from "node:test";

import { makeTranslator, needsTranslations } from "../../src/core/i18n.ts";

test("texts fall back to the key and reload on a language switch", () => {
  const t = makeTranslator((key, values) =>
    key === "component.household_contracts.config_panel.title" ? `Contracts ${values?.n ?? ""}`.trim() : "",
  );
  assert.equal(t("title"), "Contracts");
  assert.equal(t("title", { n: 2 }), "Contracts 2");
  assert.equal(t("missing.key"), "missing.key");
  assert.equal(makeTranslator(null)("title"), "title");
  assert.equal(needsTranslations(null, "en"), true);
  assert.equal(needsTranslations("en", "en"), false);
  assert.equal(needsTranslations("en", "de"), true);
  assert.equal(needsTranslations("en", undefined), false);
});
