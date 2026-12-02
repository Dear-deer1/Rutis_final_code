/*
 * App state. It repeats the prototype variables from Figma
 * (collection "Prototype State"):
 *
 *   care/tasksLeft        -> state.tasksLeft
 *   care/xp               -> state.xp
 *   care/transplantDone   -> state.done.transplant
 *   care/waterDone        -> state.done.water
 *   care/pruneDone        -> state.done.prune
 *   care/allDone          -> allDone()
 *
 * The state is saved in sessionStorage, so a reload does not lose progress,
 * and "Start over" returns the start values.
 */
const TASKS = {
  transplant: { id: 'transplant', exp: 100, reaction: 'react.bigPot' },
  water:      { id: 'water',      exp: 30,  reaction: 'react.watered' },
  prune:      { id: 'prune',      exp: 60,  reaction: 'react.pruned' },
};
const TASK_ORDER = ['transplant', 'water', 'prune'];

const STORAGE_KEY = 'rutis-state-v1';

function initialState() {
  return {
    lang: 'ru',
    tasksLeft: TASK_ORDER.length,
    xp: 0,
    done: { transplant: false, water: false, prune: false },
  };
}

const state = (() => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (saved && saved.done) return saved;
  } catch (e) { /* storage may be blocked: use the start values */ }
  return initialState();
})();

function saveState() {
  try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) { /* ignore */ }
}

function allDone() {
  return state.tasksLeft === 0;
}

/** Marks a task as done once: a second call changes nothing. */
function completeTask(id) {
  if (state.done[id]) return false;
  state.done[id] = true;
  state.tasksLeft -= 1;
  state.xp += TASKS[id].exp;
  saveState();
  return true;
}

/** The first task that is not done yet, or null. */
function nextTask() {
  return TASK_ORDER.find((id) => !state.done[id]) || null;
}

function resetState() {
  const lang = state.lang;
  Object.assign(state, initialState(), { lang });
  saveState();
}
