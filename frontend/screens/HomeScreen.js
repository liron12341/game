import { t } from "../i18n.js";
import { renderSettingsButton, renderSettingsDialog } from "./SettingsDialog.js";

export function renderHome(state) {
  return `
    <div class="shell landing-shell">
      <header class="topbar">
        <a class="wordmark" href="#" aria-label="${t(state.language, "After Hours home")}">AFTER<span>HOURS</span></a>
        <div class="topbar-meta"><span class="live-dot"></span> ${t(state.language, "NIGHT SHIFT")} <span class="meta-divider">/</span> ${t(state.language, "01:42 AM")}</div>
        ${renderSettingsButton(state)}
      </header>
      <section class="landing-grid">
        <div class="landing-copy">
          <div class="eyebrow"><span class="eyebrow-line"></span> ${t(state.language, "YOUR CITY, AFTER DARK")}</div>
          <h1>${t(state.language, "One more")}<br />${t(state.language, "thing")} <span>${t(state.language, "before")}<br />${t(state.language, "the night ends.")}</span></h1>
          <p class="intro">${t(state.language, "The city is still awake. A few loose ends are waiting for someone willing to find them.")}</p>
          <form class="start-card" onsubmit="return false">
            <label for="player-name">${t(state.language, "YOUR CALLSIGN")}</label>
            <input id="player-name" type="text" maxlength="20" placeholder="${t(state.language, "Enter your name")}" value="${escapeHtml(state.playerName)}" autocomplete="nickname" />
            <label for="difficulty">${t(state.language, "HOW'S YOUR NIGHT?")}</label>
            <div class="select-wrap">
              <select id="difficulty">
                <option value="chill" ${state.difficulty === "chill" ? "selected" : ""}>${t(state.language, "Easy does it")}</option>
                <option value="standard" ${state.difficulty === "standard" ? "selected" : ""}>${t(state.language, "Standard")}</option>
                <option value="expert" ${state.difficulty === "expert" ? "selected" : ""}>${t(state.language, "Hard mode")}</option>
              </select>
              <span class="select-chevron">⌄</span>
            </div>
            <button class="button button-primary button-wide" type="button" data-action="start">
              <span>${t(state.language, "Start your night")}</span><span class="button-arrow">↗</span>
            </button>
          </form>
        </div>
        <div class="landing-art">
          <div class="art-orbit orbit-one"></div><div class="art-orbit orbit-two"></div>
          <div class="moon"></div>
          <div class="city city-back"><i></i><i></i><i></i><i></i><i></i><i></i></div>
          <div class="city city-front"><i></i><i></i><i></i><i></i><i></i></div>
          <div class="street"></div>
          <div class="player-silhouette"><div class="player-head"></div><div class="player-body"></div></div>
          <div class="guide-pin"><span>✳</span><small>${t(state.language, "YOU ARE HERE")}</small></div>
          <div class="art-caption"><span>01</span> / ${t(state.language, "A CITY THAT NEVER CLOCKS OUT")}</div>
        </div>
      </section>
      <footer class="home-footer">
        <div class="stat-block"><span class="stat-value">${String(state.completedTasks).padStart(2, "0")}</span><span class="stat-label">${t(state.language, "TASKS COMPLETE")}</span></div>
        <div class="stat-block"><span class="stat-value">${String(state.shots).padStart(2, "0")}</span><span class="stat-label">${t(state.language, "DRINKS HAD")}</span></div>
        <div class="stat-block"><span class="stat-value">${String(state.currentLevel).padStart(2, "0")}</span><span class="stat-label">${t(state.language, "CURRENT LEVEL")}</span></div>
        <div class="footer-note">${t(state.language, "A LITTLE NIGHT MISSION")}<br /><span>${t(state.language, "TAKE IT AT YOUR OWN PACE.")}</span></div>
      </footer>
      ${renderSettingsDialog(state)}
    </div>
  `;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
