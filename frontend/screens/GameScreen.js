import { t } from "../i18n.js";
import { renderSettingsButton, renderSettingsDialog } from "./SettingsDialog.js";

export function renderGame(state) {
  const task = state.task;
  return `
    <div class="shell game-shell">
      <header class="topbar">
        <a class="wordmark" href="#" aria-label="${t(state.language, "After Hours home")}">AFTER<span>HOURS</span></a>
        <div class="topbar-meta"><span class="live-dot"></span> ${t(state.language, "NIGHT SHIFT")} <span class="meta-divider">/</span> ${t(state.language, "LEVEL")} ${String(state.currentLevel).padStart(2, "0")}</div>
        <div class="player-chip"><span class="player-avatar">${escapeHtml(state.playerName.slice(0, 1).toUpperCase())}</span>${escapeHtml(state.playerName)}</div>
        ${renderSettingsButton(state)}
      </header>
      <section class="game-layout">
        <div class="world-panel">
          <div class="world-topline"><span class="eyebrow"><span class="eyebrow-line"></span> ${t(state.language, "LANTERN DISTRICT")}</span><span class="weather-tag">☾ &nbsp; 16°C</span></div>
          <div class="world-scene">
            <div class="scene-glow"></div><div class="scene-moon"></div>
            <div class="scene-buildings"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
            <div class="scene-road"></div><div class="scene-crossing"></div>
            <div class="scene-character"><div class="character-head"></div><div class="character-body"></div><div class="character-shadow"></div></div>
            <div class="guide-character"><span>✳</span><div class="guide-body"></div><small>MICA</small></div>
            <div class="location-pin"><span></span><b>${t(state.language, task ? task.location : "Lantern Square")}</b><small>${t(state.language, state.proximity >= 34 ? "MARKER FOUND" : "NEARBY")}</small></div>
            <div class="scene-caption"><bdi>${t(state.language, "FRIDAY, 01:42 AM")}</bdi> <span>•</span> ${t(state.language, "SOMEWHERE IN THE CITY")}</div>
          </div>
          <div class="world-controls">
            <div class="control-heading"><span>${t(state.language, "ON YOUR FEET")}</span><span class="control-subtitle">${t(state.language, "WHAT'S THE MOVE?")}</span></div>
            <div class="action-row">
              <button class="button button-quiet" data-action="approach"><span class="action-icon">↗</span> ${t(state.language, "Approach object")}</button>
              <button class="button button-quiet" data-action="interact"><span class="action-icon">◎</span> ${t(state.language, "Interact")}</button>
              <button class="button button-drink" data-action="drink"><span class="action-icon">◒</span> ${t(state.language, "Have a drink")} <span class="drink-count">${state.shots}</span></button>
            </div>
            <div class="feedback-line" role="status">${escapeHtml(t(state.language, state.feedback || "Mica is waiting by the next marker."))}</div>
          </div>
        </div>
        <aside class="mission-panel">
          <div class="panel-kicker">${t(state.language, "YOUR NEXT MOVE")} <span>✳</span></div>
          <div class="mission-count">${t(state.language, "TASK")} <span dir="ltr">${String(state.completedTasks + 1).padStart(2, "0")} / ${String(state.totalTasks).padStart(2, "0")}</span></div>
          ${task ? `<div class="mission-icon">${task.icon}</div><h1 class="mission-title">${t(state.language, task.title)}</h1><p class="mission-description">${t(state.language, task.description)}</p>` : `<div class="mission-icon">✦</div><h1 class="mission-title">${t(state.language, "The night is yours.")}</h1><p class="mission-description">${t(state.language, "You found every loose end. Take one last look around.")}</p>`}
          <div class="progress-label"><span>${t(state.language, "TONIGHT'S PROGRESS")}</span><span dir="ltr">${state.completedTasks} / ${state.totalTasks}</span></div>
          <div class="progress-track"><span style="width:${state.completedTasks / state.totalTasks * 100}%"></span></div>
          <div class="map-card"><div class="map-grid"><span class="map-route"></span><span class="map-marker map-start"></span><span class="map-marker map-end"></span><span class="map-you">${t(state.language, "YOU")}</span></div><div><span class="map-name">${t(state.language, task ? task.location : "Lantern Square")}</span><span class="map-distance">${t(state.language, state.proximity >= 34 ? "MARKER FOUND" : "A SHORT WALK AWAY")}</span></div><span class="map-arrow">↗</span></div>
          <button class="button button-primary button-wide task-button" data-action="begin-task" ${task ? "" : "disabled"}><span>${t(state.language, task ? "Start this task" : "All caught up")}</span><span class="button-arrow">↗</span></button>
          <div class="intoxication-card"><div class="intoxication-top"><span>${t(state.language, "YOUR BALANCE")}</span><span><bdi>${state.intoxication}%</bdi> · <bdi>${state.shots}</bdi> ${t(state.language, state.shots === 1 ? "DRINK" : "DRINKS")}</span></div><div class="intoxication-meter" role="meter" aria-label="${t(state.language, "Intoxication level")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${state.intoxication}"><span style="width:${state.intoxication}%"></span></div><div class="intoxication-copy">${t(state.language, balanceMessage(state.intoxication))}</div></div>
        </aside>
      </section>
      <footer class="game-footer"><span>AFTER HOURS <i>—</i> ${t(state.language, "KEEP YOUR WITS ABOUT YOU")}</span><span>${t(state.language, "SESSION")} ${formatTime(state.totalPlayDuration)}</span></footer>
      ${renderSettingsDialog(state)}
    </div>
  `;
}

function balanceMessage(intoxication) {
  if (intoxication >= 66) return "The streetlights are doing a little dance.";
  if (intoxication >= 22) return "Feeling a little looser on your feet.";
  return "Clear head. Steady feet.";
}

function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
