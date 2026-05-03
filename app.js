const STORAGE_KEY = "lifesim-daily-save-v1";

const TASK_POOL = [
  { title: "Take a 10-minute walk", stat: "Health", amount: 8, xp: 10 },
  { title: "Read for 15 minutes", stat: "Knowledge", amount: 8, xp: 10 },
  { title: "Message a friend", stat: "Social", amount: 8, xp: 10 },
  { title: "Clean one small area", stat: "Discipline", amount: 8, xp: 10 },
  { title: "Plan tomorrow", stat: "Discipline", amount: 6, xp: 8 },
  { title: "Drink a full glass of water", stat: "Health", amount: 6, xp: 8 },
  { title: "Learn one new thing", stat: "Knowledge", amount: 6, xp: 8 },
  { title: "Do one kind action", stat: "Social", amount: 6, xp: 8 }
];

const baseState = {
  day: 1,
  streak: 0,
  xp: 0,
  lastCompletedDay: 0,
  stats: { Health: 20, Knowledge: 20, Social: 20, Discipline: 20 },
  tasks: []
};

function randomTasks(count = 4) {
  return [...TASK_POOL].sort(() => Math.random() - 0.5).slice(0, count).map(task => ({ ...task, done: false }));
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function load() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (!saved) return { ...baseState, tasks: randomTasks() };
  try {
    const data = JSON.parse(saved);
    return {
      ...baseState,
      ...data,
      stats: { ...baseState.stats, ...(data.stats || {}) },
      tasks: Array.isArray(data.tasks) && data.tasks.length ? data.tasks : randomTasks()
    };
  } catch {
    return { ...baseState, tasks: randomTasks() };
  }
}

let state = load();

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
}

function renderStats() {
  const grid = document.getElementById("statGrid");
  grid.innerHTML = "";
  Object.entries(state.stats).forEach(([name, value]) => {
    const card = document.createElement("div");
    card.className = "stat";
    card.innerHTML = `
      <strong>${name}</strong>
      <div class="bar"><div class="fill" style="width:${value}%"></div></div>
      <small>${value}/100</small>
    `;
    grid.appendChild(card);
  });
}

function renderTasks() {
  const list = document.getElementById("taskList");
  const tpl = document.getElementById("taskTemplate");
  list.innerHTML = "";
  state.tasks.forEach((task, idx) => {
    const node = tpl.content.firstElementChild.cloneNode(true);
    const input = node.querySelector("input");
    input.checked = task.done;
    input.addEventListener("change", () => completeTask(idx));
    node.querySelector(".task-title").textContent = task.title;
    node.querySelector(".task-reward").textContent = `+${task.amount} ${task.stat}, +${task.xp} XP`;
    list.appendChild(node);
  });
}

function renderMeta() {
  document.getElementById("dayCount").textContent = state.day;
  document.getElementById("streakCount").textContent = state.streak;
  document.getElementById("xpCount").textContent = state.xp;
}

function completeTask(idx) {
  const task = state.tasks[idx];
  if (!task || task.done) return;
  task.done = true;
  state.stats[task.stat] = clamp(state.stats[task.stat] + task.amount, 0, 100);
  state.xp += task.xp;
  save();
  render();
}

function rerollOneTask() {
  const openIndexes = state.tasks.map((t, i) => (!t.done ? i : -1)).filter(i => i >= 0);
  if (!openIndexes.length) return;
  const target = openIndexes[Math.floor(Math.random() * openIndexes.length)];
  const replacement = randomTasks(1)[0];
  state.tasks[target] = { ...replacement, done: false };
  save();
  render();
}

function endDay() {
  const completed = state.tasks.filter(t => t.done).length;
  if (completed >= 3) {
    state.streak += 1;
    state.lastCompletedDay = state.day;
  } else {
    state.streak = 0;
  }

  Object.keys(state.stats).forEach(stat => {
    state.stats[stat] = clamp(state.stats[stat] - 3, 0, 100);
  });

  state.day += 1;
  state.tasks = randomTasks();
  save();
  render();
}

function bindEvents() {
  document.getElementById("rerollBtn").addEventListener("click", rerollOneTask);
  document.getElementById("nextDayBtn").addEventListener("click", endDay);
}

function render() {
  renderStats();
  renderTasks();
  renderMeta();
}

bindEvents();
render();
