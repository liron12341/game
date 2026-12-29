import { t } from "../i18n.js";

export function renderSettingsButton(state) {
  return `<button class="settings-trigger" data-action="open-settings" aria-label="${t(state.language, "Settings")}"><span aria-hidden="true">⚙</span><span>${t(state.language, "Settings")}</span></button>`;
}

export function renderSettingsDialog(state) {
  if (!state.settingsOpen) return "";

  return `
    <div class="settings-layer">
      <button class="settings-backdrop" data-action="close-settings" aria-label="${t(state.language, "Close settings")}"></button>
      <section class="settings-dialog" role="dialog" aria-modal="true" aria-labelledby="settings-title">
        <div class="settings-dialog-header">
          <div>
            <div class="eyebrow"><span class="eyebrow-line"></span> ${t(state.language, "Game settings")}</div>
            <h2 id="settings-title">${t(state.language, "Settings")}</h2>
          </div>
          <button class="settings-close" data-action="close-settings" aria-label="${t(state.language, "Close settings")}">×</button>
        </div>
        <p class="settings-description">${t(state.language, "Choose the language for the game interface.")}</p>
        <div class="language-options" role="group" aria-label="${t(state.language, "Language")}">
          <button class="language-option ${state.language === "en" ? "selected" : ""}" data-action="set-language" data-language="en" aria-pressed="${state.language === "en"}">English<span>${state.language === "en" ? "✓" : ""}</span></button>
          <button class="language-option ${state.language === "he" ? "selected" : ""}" data-action="set-language" data-language="he" aria-pressed="${state.language === "he"}">עברית<span>${state.language === "he" ? "✓" : ""}</span></button>
        </div>
      </section>
    </div>
  `;
}
