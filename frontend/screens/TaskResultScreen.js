import { t } from "../i18n.js";
import { renderSettingsButton, renderSettingsDialog } from "./SettingsDialog.js";

export function renderTaskResult(state) {
  const result = state.taskResult;
  return `
    <div class="shell result-shell">
      <header class="topbar">
        <a class="wordmark" href="#" aria-label="${t(state.language, "After Hours home")}">AFTER<span>HOURS</span></a>
        <div class="topbar-meta"><span class="live-dot"></span> ${t(state.language, "NIGHT SHIFT")} <span class="meta-divider">/</span> ${t(state.language, "MISSION REPORT")}</div>
        <div class="player-chip"><span class="player-avatar">${escapeHtml(state.playerName.slice(0, 1).toUpperCase())}</span>${escapeHtml(state.playerName)}</div>
        ${renderSettingsButton(state)}
      </header>
      <section class="result-layout">
        <div class="result-art ${result.success ? "" : "result-failure"}">
        <div class="result-orbit"></div><div class="result-spark">✳</div><div class="result-score-stamp" dir="ltr">${result.success ? "+ " + result.points : "—"}</div>
          <span class="result-art-note">${t(state.language, result.success ? "A GOOD NIGHT'S WORK" : "THERE'S ALWAYS TOMORROW")}</span>
        </div>
        <div class="result-copy">
          <div class="eyebrow"><span class="eyebrow-line"></span> ${t(state.language, result.success ? "MISSION COMPLETE" : "MISSION ENDED")}</div>
          <h1>${result.success ? `${t(state.language, "Nicely")}<br />${t(state.language, "done")}` : `${t(state.language, "That's")}<br />${t(state.language, "alright")}`}<span>.</span></h1>
          <p class="result-subtitle">${t(state.language, result.taskTitle)}</p>
          <div class="result-message">${t(state.language, result.success ? "Mission complete — the city owes you one." : result.message === "Mission abandoned" ? "Mission abandoned. The city can wait." : "Time ran out. The city can wait.")}</div>
          <div class="result-stats">
            <div><span class="result-number" dir="ltr">${result.success ? "+" + result.points : "0"}</span><span class="result-label">${t(state.language, "POINTS EARNED")}</span></div>
            <div><span class="result-number" dir="ltr">${String(result.completedTasks).padStart(2, "0")}<small> / ${String(state.totalTasks).padStart(2, "0")}</small></span><span class="result-label">${t(state.language, "TASKS COMPLETE")}</span></div>
            <div><span class="result-number" dir="ltr">${result.accuracy}<small>%</small></span><span class="result-label">${t(state.language, "ACCURACY")}</span></div>
          </div>
          <button class="button button-primary button-wide" data-action="next-task"><span>${t(state.language, result.completedTasks >= state.totalTasks ? "See how the night went" : "Keep the night going")}</span><span class="button-arrow">↗</span></button>
          <button class="text-button" data-action="return-home">${t(state.language, "Return to home screen")} <span>↗</span></button>
        </div>
      </section>
      <footer class="game-footer"><span>AFTER HOURS <i>—</i> ${t(state.language, "EVERY LITTLE THING COUNTS")}</span><span>${t(state.language, "LEVEL")} ${String(state.currentLevel).padStart(2, "0")}</span></footer>
      ${renderSettingsDialog(state)}
    </div>
  `;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
