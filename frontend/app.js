import * as game from "./gameState.js";
import { renderHome } from "./screens/HomeScreen.js";
import { renderGame } from "./screens/GameScreen.js";
import { renderActiveTask } from "./screens/ActiveTaskScreen.js";
import { renderTaskResult } from "./screens/TaskResultScreen.js";
import { renderGameOver } from "./screens/GameOverScreen.js";

const root = document.querySelector("#app");
const screenRenderers = {
  home: renderHome,
  game: renderGame,
  task: renderActiveTask,
  result: renderTaskResult,
  gameover: renderGameOver,
};

function render(state) {
  const renderer = screenRenderers[state.screen];
  if (!renderer) throw new Error(`Unknown game screen: ${state.screen}`);
  root.innerHTML = renderer(state);
  document.documentElement.lang = state.language;
  document.documentElement.dir = state.language === "he" ? "rtl" : "ltr";
  document.title = state.language === "he" ? "אחרי שעות — משמרת לילה" : "After Hours — Night Shift";
  root.dataset.intoxication = String(Math.floor(state.intoxication / 25));
  bindActions(state);
}

function bindActions(state) {
  root.querySelectorAll("[data-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const action = button.dataset.action;
      const settingsActions = ["open-settings", "close-settings", "set-language"];
      if (!settingsActions.includes(action) && state.intoxication >= 44 && Math.random() < state.intoxication / 100 * 0.12) {
        button.classList.add("misfire");
        window.setTimeout(() => button.classList.remove("misfire"), 380);
        if (action === "approach") game.drink();
        else if (action === "interact") game.approachObject();
        else if (action === "drink") game.interact();
        else game.approachObject();
        return;
      }

      const actions = {
        start: () => {
          const name = root.querySelector("#player-name").value;
          const difficulty = root.querySelector("#difficulty").value;
          game.startGame(name, difficulty);
        },
        "open-settings": game.openSettings,
        "close-settings": game.closeSettings,
        "set-language": () => game.setLanguage(button.dataset.language),
        approach: game.approachObject,
        interact: game.interact,
        drink: game.drink,
        "begin-task": game.beginTask,
        "task-step": game.attemptTaskStep,
        "quit-task": game.quitTask,
        "next-task": game.nextTask,
        "return-home": game.returnHome,
        "play-again": game.playAgain,
      };
      actions[action]?.();
    });
  });
}

game.subscribe(render);
render(game.getState());
window.setInterval(game.tick, 1000);
