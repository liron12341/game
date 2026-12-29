import { t } from "../i18n.js";
import { renderSettingsButton, renderSettingsDialog } from "./SettingsDialog.js";

export function renderActiveTask(state) {
  const task = state.activeTask;
  const percent = Math.round(state.taskProgress / task.steps * 100);
  const countdownClass = state.taskSecondsLeft <= 10 ? "timer-urgent" : "";
  return `
    <div class="shell task-shell">
      <header class="topbar">
        <a class="wordmark" href="#" aria-label="${t(state.language, "After Hours home")}">AFTER<span>HOURS</span></a>
        <div class="topbar-meta"><span class="live-dot"></span> ${t(state.language, "MISSION IN PROGRESS")}</div>
        <div class="player-chip"><span class="player-avatar">${escapeHtml(state.playerName.slice(0, 1).toUpperCase())}</span>${escapeHtml(state.playerName)}</div>
        ${renderSettingsButton(state)}
      </header>
      <section class="task-layout">
        <div class="task-intro">
          <div class="eyebrow"><span class="eyebrow-line"></span> ${t(state.language, task.location).toUpperCase()}</div>
          <div class="task-number">${t(state.language, "MISSION")} <span dir="ltr">${String(state.completedTasks + 1).padStart(2, "0")} / ${String(state.totalTasks).padStart(2, "0")}</span></div>
          <h1>${t(state.language, task.title)}<span>.</span></h1>
          <p>${t(state.language, task.description)}</p>
          <div class="objective-card"><span class="objective-icon">${task.icon}</span><div><span class="objective-label">${t(state.language, "YOUR OBJECTIVE")}</span><p>${t(state.language, task.objective)}</p></div></div>
          <button class="button button-quiet quit-button" data-action="quit-task"><span class="action-icon">×</span> ${t(state.language, "Abandon task")}</button>
        </div>
        <div class="task-console">
          <div class="console-topline"><span>${t(state.language, "TASK CONSOLE")}</span><span class="console-signal"><i></i> ${t(state.language, "LIVE")}</span></div>
          <div class="timer-block ${countdownClass}"><span class="timer-label">${t(state.language, "TIME REMAINING")}</span><strong dir="ltr">${String(Math.floor(state.taskSecondsLeft / 60)).padStart(2, "0")}:${String(state.taskSecondsLeft % 60).padStart(2, "0")}</strong><span class="timer-caption">${t(state.language, "DON'T RUSH IT. WELL, MAYBE A LITTLE.")}</span></div>
          <div class="task-progress-heading"><span>${t(state.language, "PROGRESS")}</span><span dir="ltr">${percent}%</span></div>
          <div class="progress-track task-progress-track"><span style="width:${percent}%"></span></div>
          <div class="step-count" dir="ltr">${String(state.taskProgress).padStart(2, "0")} <span>/ ${String(task.steps).padStart(2, "0")} ${t(state.language, "STEPS COMPLETE")}</span></div>
          <button class="task-target" data-action="task-step" aria-label="${t(state.language, "Complete a task step")}">
            <span class="target-halo"></span><span class="target-icon">${task.icon}</span><span class="target-label">${t(state.language, "TAP TO")}<br />${t(state.language, state.taskProgress === task.steps - 1 ? "FINISH" : "CONTINUE")}</span>
          </button>
          <div class="feedback-line task-feedback" role="status">${escapeHtml(t(state.language, state.feedback || "Follow the signal. One step at a time."))}</div>
          <div class="accuracy-row"><span>${t(state.language, "ACCURACY")}</span><div class="accuracy-track"><i style="width:${state.taskAccuracy}%"></i></div><strong dir="ltr">${state.taskAccuracy}%</strong></div>
          <div class="task-balance"><span>${t(state.language, "YOUR BALANCE")}</span><span class="task-balance-value"><bdi>${state.intoxication}%</bdi> <i>·</i> <bdi>${state.shots}</bdi> ${t(state.language, state.shots === 1 ? "DRINK" : "DRINKS")} <i>·</i> ${t(state.language, balanceMessage(state.intoxication))}</span><div class="intoxication-meter" role="meter" aria-label="${t(state.language, "Intoxication level")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${state.intoxication}"><span style="width:${state.intoxication}%"></span></div></div>
        </div>
      </section>
      <footer class="game-footer"><span>AFTER HOURS <i>—</i> ${t(state.language, "YOU'VE GOT THIS")}</span><span>${t(state.language, "SESSION")} ${formatTime(state.totalPlayDuration)}</span></footer>
      ${renderSettingsDialog(state)}
    </div>
  `;
}

function balanceMessage(intoxication) {
  if (intoxication >= 66) return "a little wobbly";
  if (intoxication >= 22) return "feeling loose";
  return "steady";
}

function formatTime(seconds) {
  return `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;
}

function escapeHtml(value) {
  return value.replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}
