const TASKS = [
  {
    id: "signal",
    title: "Restore the signal",
    location: "Rooftop relay",
    description: "Recalibrate the rooftop relay before the signal drops.",
    objective: "Tap the relay controls to lock in the signal.",
    steps: 4,
    timeLimit: 35,
    points: 120,
    icon: "⌁",
  },
  {
    id: "parcel",
    title: "Find the night parcel",
    location: "Lantern alley",
    description: "Track down a missing parcel somewhere in Lantern Alley.",
    objective: "Search the alley markers to find the right drop.",
    steps: 5,
    timeLimit: 40,
    points: 150,
    icon: "▣",
  },
  {
    id: "lights",
    title: "Light up the block",
    location: "Old Market",
    description: "Bring the Old Market sign back to life before closing.",
    objective: "Reconnect the sign's power nodes.",
    steps: 6,
    timeLimit: 45,
    points: 180,
    icon: "✳",
  },
];

const INITIAL_STATE = {
  screen: "home",
  language: "en",
  settingsOpen: false,
  playerName: "",
  difficulty: "standard",
  currentLevel: 1,
  score: 0,
  completedTasks: 0,
  shots: 0,
  intoxication: 0,
  activeTask: null,
  taskProgress: 0,
  taskAccuracy: 100,
  taskSecondsLeft: 0,
  taskDeadlineAt: null,
  taskResult: null,
  totalPlayDuration: 0,
  proximity: 0,
  startedAt: null,
  finishedAt: null,
  feedback: "",
};

let state = { ...INITIAL_STATE };
const listeners = new Set();

function publish() {
  listeners.forEach((listener) => listener(getState()));
}

function update(patch) {
  state = { ...state, ...patch };
  publish();
}

export function getState() {
  return {
    ...state,
    intoxication: Math.min(100, state.shots * 22),
    task: TASKS[state.completedTasks] ?? null,
    totalTasks: TASKS.length,
  };
}

export function subscribe(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function openSettings() {
  update({ settingsOpen: true });
}

export function closeSettings() {
  update({ settingsOpen: false });
}

export function setLanguage(language) {
  if (language !== "en" && language !== "he") {
    throw new Error(`Unsupported language: ${language}`);
  }
  update({ language });
}

export function startGame(playerName, difficulty) {
  state = {
    ...INITIAL_STATE,
    language: state.language,
    screen: "game",
    playerName: playerName.trim() || (state.language === "he" ? "ינשוף לילה" : "Night owl"),
    difficulty,
    startedAt: Date.now(),
  };
  publish();
}

export function approachObject() {
  const current = getState();
  const misfireChance = current.intoxication / 100 * 0.2;
  if (Math.random() < misfireChance) {
    update({ feedback: "Whoops — you wandered off course." });
    return;
  }
  update({
    proximity: Math.min(100, state.proximity + 34),
    feedback: "Getting closer to the marker.",
  });
}

export function interact() {
  const current = getState();
  if (current.proximity < 34) {
    update({ feedback: "Get a little closer to the marker first." });
    return;
  }
  const misfireChance = current.intoxication / 100 * 0.18;
  if (Math.random() < misfireChance) {
    update({ feedback: "You fumbled the interaction. Try again." });
    return;
  }
  update({ feedback: "Marker found. Ready when you are." });
}

export function drink() {
  update({
    shots: state.shots + 1,
    feedback: "One for the road. Keep an eye on your footing.",
  });
}

export function beginTask() {
  const task = TASKS[state.completedTasks];
  if (!task) {
    endSession();
    return;
  }
  update({
    screen: "task",
    activeTask: task,
    taskProgress: 0,
    taskAccuracy: 100,
    taskSecondsLeft: task.timeLimit,
    taskDeadlineAt: Date.now() + task.timeLimit * 1000,
    taskResult: null,
    feedback: "",
  });
}

export function attemptTaskStep() {
  if (state.screen !== "task" || !state.activeTask) return;
  const intoxication = getState().intoxication;
  const difficultyPenalty = state.difficulty === "expert" ? 0.1 : state.difficulty === "chill" ? -0.1 : 0;
  const successChance = Math.max(
    0.34,
    0.96 - intoxication * 0.004 - difficultyPenalty,
  );
  const misfireChance = intoxication / 100 * 0.22;

  if (Math.random() < successChance) {
    const progress = state.taskProgress + 1;
    update({ taskProgress: progress, feedback: "Nice. That one landed." });
    if (progress >= state.activeTask.steps) {
      finishTask(true);
    }
    return;
  }

  const losesProgress = Math.random() < misfireChance && state.taskProgress > 0;
  update({
    taskProgress: losesProgress ? state.taskProgress - 1 : state.taskProgress,
    taskAccuracy: Math.max(0, state.taskAccuracy - (losesProgress ? 12 : 8)),
    feedback: losesProgress
      ? "Wrong control — you lost a step."
      : "A little off. Take another shot at it.",
  });
}

export function quitTask() {
  if (state.screen !== "task") return;
  finishTask(false, "Mission abandoned");
}

function finishTask(success, message) {
  const task = state.activeTask;
  const earned = success
    ? Math.round(task.points * state.taskAccuracy / 100)
    : 0;
  const completedTasks = success ? state.completedTasks + 1 : state.completedTasks;
  const result = {
    success,
    message: message ?? (success ? "Mission complete" : "Time ran out"),
    points: earned,
    accuracy: state.taskAccuracy,
    taskTitle: task.title,
    completedTasks,
  };
  state = {
    ...state,
    screen: "result",
    score: state.score + earned,
    completedTasks,
    currentLevel: success ? Math.floor(completedTasks / 2) + 1 : state.currentLevel,
    taskResult: result,
    activeTask: null,
    taskSecondsLeft: 0,
    taskDeadlineAt: null,
    feedback: "",
  };
  publish();
}

export function nextTask() {
  if (state.completedTasks >= TASKS.length) {
    endSession();
    return;
  }
  update({ screen: "game", proximity: 0, feedback: "" });
}

export function returnHome() {
  state = {
    ...state,
    screen: "home",
    activeTask: null,
    taskDeadlineAt: null,
    startedAt: null,
    finishedAt: Date.now(),
  };
  publish();
}

export function playAgain() {
  state = {
    ...INITIAL_STATE,
    screen: "home",
    language: state.language,
    playerName: state.playerName,
    difficulty: state.difficulty,
  };
  publish();
}

function endSession() {
  state = {
    ...state,
    screen: "gameover",
    finishedAt: Date.now(),
    startedAt: null,
    activeTask: null,
    taskDeadlineAt: null,
  };
  publish();
}

export function tick() {
  if (!state.startedAt || state.finishedAt) return;
  const duration = Math.floor((Date.now() - state.startedAt) / 1000);
  if (state.screen !== "task" || !state.activeTask) {
    if (duration !== state.totalPlayDuration) update({ totalPlayDuration: duration });
    return;
  }

  const secondsLeft = Math.max(0, Math.ceil((state.taskDeadlineAt - Date.now()) / 1000));
  state = { ...state, totalPlayDuration: duration, taskSecondsLeft: secondsLeft };
  if (secondsLeft === 0) {
    finishTask(false);
  } else {
    publish();
  }
}
