import { t } from "../i18n.js";
import { renderSettingsButton, renderSettingsDialog } from "./SettingsDialog.js";

export function renderGameOver(state) {
  return `
    <div class="shell gameover-shell">
      <header class="topbar">
        <a class="wordmark" href="#" aria-label="${t(state.language, "After Hours home")}">AFTER<span>HOURS</span></a>
        <div class="topbar-meta"><span class="live-dot"></span> ${t(state.language, "NIGHT SHIFT")} <span class="meta-divider">/</span> ${t(state.language, "SIGNING OFF")}</div>
        ${renderSettingsButton(state)}
      </header>
      <section class="gameover-content">
        <div class="gameover-art"><div class="gameover-moon"></div><div class="gameover-horizon"></div><span>${t(state.language, "END OF THE NIGHT")}</span></div>
        <div class="eyebrow"><span class="eyebrow-line"></span> ${t(state.language, "THAT'S A WRAP,")} ${escapeHtml(state.playerName.toUpperCase())}</div>
        <h1>${t(state.language, "Leave a little")}<br />${t(state.language, "light")} <span>${t(state.language, "on.")}</span></h1>
        <p class="gameover-copy">${t(state.language, "The city will still be here tomorrow. You did good tonight.")}</p>
        <div class="summary-grid">
          <div><strong dir="ltr">${String(state.completedTasks).padStart(2, "0")}<small> / ${String(state.totalTasks).padStart(2, "0")}</small></strong><span>${t(state.language, "TASKS COMPLETE")}</span></div>
          <div><strong dir="ltr">${String(state.score).padStart(3, "0")}</strong><span>${t(state.language, "TOTAL SCORE")}</span></div>
          <div><strong dir="ltr">${formatTime(state.totalPlayDuration)}</strong><span>${t(state.language, "TIME OUT THERE")}</span></div>
        </div>
        <button class="button button-primary button-wide replay-button" data-action="play-again"><span>${t(state.language, "Play again")}</span><span class="button-arrow">↗</span></button>
      </section>
      <footer class="game-footer"><span>AFTER HOURS <i>—</i> ${t(state.language, "GET HOME SAFE")}</span><span>${t(state.language, "SESSION COMPLETE")}</span></footer>
      ${renderSettingsDialog(state)}
    </div>
  `;
}

function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
