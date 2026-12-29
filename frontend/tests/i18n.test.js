import assert from "node:assert/strict";
import { test } from "node:test";
import { t } from "../i18n.js";
import { renderSettingsDialog } from "../screens/SettingsDialog.js";

test("translation returns English text and localized Hebrew text", () => {
  assert.equal(t("en", "Start your night"), "Start your night");
  assert.equal(t("he", "Start your night"), "יוצאים לדרך");
  assert.equal(t("he", "MICA"), "MICA");
});

test("settings dialog reflects the selected language accessibly", () => {
  const dialog = renderSettingsDialog({ language: "he", settingsOpen: true });

  assert.match(dialog, /role="dialog" aria-modal="true"/);
  assert.match(dialog, /בחרו את שפת הממשק/);
  assert.match(dialog, /data-language="he"[^>]*aria-pressed="true"/);
  assert.equal(renderSettingsDialog({ language: "en", settingsOpen: false }), "");
});
