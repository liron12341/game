import assert from "node:assert/strict";
import { beforeEach, test } from "node:test";
import * as game from "../gameState.js";

const nativeRandom = Math.random;
const nativeNow = Date.now;

beforeEach(() => {
  Math.random = nativeRandom;
  Date.now = nativeNow;
  game.setLanguage("en");
  game.startGame("Test Player", "standard");
});

function withRandom(value, action) {
  const previousRandom = Math.random;
  Math.random = () => value;
  try {
    action();
  } finally {
    Math.random = previousRandom;
  }
}

test("starting a game trims the name and resets session progress", () => {
  game.drink();
  game.beginTask();

  game.startGame("  Avery  ", "expert");
  const state = game.getState();

  assert.equal(state.screen, "game");
  assert.equal(state.playerName, "Avery");
  assert.equal(state.difficulty, "expert");
  assert.equal(state.shots, 0);
  assert.equal(state.score, 0);
  assert.equal(state.completedTasks, 0);
  assert.equal(state.activeTask, null);
});

test("approaching a marker enables interaction", () => {
  game.interact();
  assert.equal(game.getState().feedback, "Get a little closer to the marker first.");

  game.approachObject();
  assert.equal(game.getState().proximity, 34);
  game.interact();
  assert.equal(game.getState().feedback, "Marker found. Ready when you are.");
});

test("drinks increase intoxication and the level is capped at 100", () => {
  game.drink();
  assert.equal(game.getState().shots, 1);
  assert.equal(game.getState().intoxication, 22);

  for (let shot = 0; shot < 4; shot += 1) game.drink();
  assert.equal(game.getState().shots, 5);
  assert.equal(game.getState().intoxication, 100);
});

test("completing all task steps awards score and advances progress", () => {
  game.beginTask();
  withRandom(0.5, () => {
    for (let step = 0; step < 4; step += 1) game.attemptTaskStep();
  });

  const state = game.getState();
  assert.equal(state.screen, "result");
  assert.equal(state.taskResult.success, true);
  assert.equal(state.taskResult.points, 120);
  assert.equal(state.score, 120);
  assert.equal(state.completedTasks, 1);
});

test("intoxication makes a failed task attempt reduce accuracy", () => {
  for (let shot = 0; shot < 5; shot += 1) game.drink();
  game.beginTask();

  withRandom(0.99, () => game.attemptTaskStep());

  const state = game.getState();
  assert.equal(state.intoxication, 100);
  assert.equal(state.taskProgress, 0);
  assert.equal(state.taskAccuracy, 92);
  assert.equal(state.screen, "task");
});

test("abandoning a task records failure without completing it", () => {
  game.beginTask();
  game.quitTask();

  const state = game.getState();
  assert.equal(state.screen, "result");
  assert.equal(state.taskResult.success, false);
  assert.equal(state.taskResult.message, "Mission abandoned");
  assert.equal(state.completedTasks, 0);
  assert.equal(state.score, 0);
});

test("task deadline ends the mission and records elapsed time", () => {
  let now = nativeNow();
  Date.now = () => now;

  try {
    game.startGame("Test Player", "standard");
    game.beginTask();
    now += 35_000;
    game.tick();

    const state = game.getState();
    assert.equal(state.screen, "result");
    assert.equal(state.taskResult.message, "Time ran out");
    assert.equal(state.taskSecondsLeft, 0);
    assert.equal(state.totalPlayDuration, 35);
  } finally {
    Date.now = nativeNow;
  }
});

test("language changes are validated and survive play-again reset", () => {
  game.setLanguage("he");
  game.startGame("Dana", "chill");
  game.openSettings();
  game.drink();
  game.playAgain();

  const state = game.getState();
  assert.equal(state.screen, "home");
  assert.equal(state.language, "he");
  assert.equal(state.settingsOpen, false);
  assert.equal(state.playerName, "Dana");
  assert.equal(state.difficulty, "chill");
  assert.equal(state.shots, 0);

  assert.throws(() => game.setLanguage("fr"), /Unsupported language/);
  assert.equal(game.getState().language, "he");
});
