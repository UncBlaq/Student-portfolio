// ==========================================================================
// planner.js — Academic Planner: an interactive task catalog
// Demonstrates: arrays & functions, DOM manipulation, event handling,
// dynamic content updates, and localStorage persistence.
// ==========================================================================

const STORAGE_KEY = 'academicPlannerTasks';

/** @type {{id:string, title:string, due:string, priority:string, completed:boolean}[]} */
let tasks = loadTasks();
let currentFilter = 'all';

// ------------------------------- DOM refs -------------------------------
const form = document.getElementById('task-form');
const titleInput = document.getElementById('task-title');
const dueInput = document.getElementById('task-due');
const priorityInput = document.getElementById('task-priority');
const formError = document.getElementById('task-form-error');
const list = document.getElementById('task-list');
const emptyState = document.getElementById('empty-state');
const taskCount = document.getElementById('task-count');
const filterButtons = document.querySelectorAll('.filter-btn');

// -------------------------------- Storage --------------------------------
function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (err) {
    console.error('Could not load saved tasks:', err);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (err) {
    console.error('Could not save tasks:', err);
  }
}

// --------------------------------- CRUD ---------------------------------
function addTask(title, due, priority) {
  tasks.push({
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title,
    due,
    priority,
    completed: false,
  });
  saveTasks();
  render();
}

function toggleComplete(id) {
  tasks = tasks.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTasks();
  render();
}

function deleteTask(id) {
  tasks = tasks.filter((t) => t.id !== id);
  saveTasks();
  render();
}

// -------------------------------- Helpers --------------------------------
function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

function formatDue(dateStr) {
  if (!dateStr) return 'No due date';
  const d = new Date(dateStr + 'T00:00:00');
  if (Number.isNaN(d.getTime())) return 'No due date';
  return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
}

function getFilteredTasks() {
  if (currentFilter === 'active') return tasks.filter((t) => !t.completed);
  if (currentFilter === 'completed') return tasks.filter((t) => t.completed);
  return tasks;
}

// --------------------------------- Render ---------------------------------
function render() {
  const visible = getFilteredTasks();

  list.innerHTML = visible
    .map((t) => `
      <li class="task-card ${t.completed ? 'is-complete' : ''}" data-id="${t.id}">
        ${t.completed ? '<span class="task-card__stamp">DONE</span>' : ''}
        <label class="task-card__check">
          <input type="checkbox" ${t.completed ? 'checked' : ''} aria-label="Mark '${escapeHtml(t.title)}' complete">
        </label>
        <div class="task-card__body">
          <p class="task-card__title">${escapeHtml(t.title)}</p>
          <p class="task-card__meta text-mono">
            <span>Due: ${formatDue(t.due)}</span>
            <span class="priority priority--${t.priority}">${t.priority}</span>
          </p>
        </div>
        <button type="button" class="task-card__delete" aria-label="Delete '${escapeHtml(t.title)}'">✕</button>
      </li>
    `)
    .join('');

  emptyState.style.display = visible.length === 0 ? 'block' : 'none';
  emptyState.textContent = tasks.length === 0
    ? 'No tasks filed yet. Add your first one above.'
    : 'No tasks match this filter.';

  const remaining = tasks.filter((t) => !t.completed).length;
  taskCount.textContent = `${remaining} open · ${tasks.length} total`;
}

// -------------------------------- Events --------------------------------
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = titleInput.value.trim();

  if (!title) {
    formError.textContent = 'Give the task a title before filing it.';
    titleInput.focus();
    return;
  }

  formError.textContent = '';
  addTask(title, dueInput.value, priorityInput.value);
  form.reset();
  priorityInput.value = 'medium';
  titleInput.focus();
});

list.addEventListener('click', (e) => {
  const card = e.target.closest('.task-card');
  if (!card) return;
  const id = card.dataset.id;

  if (e.target.matches('input[type="checkbox"]')) {
    toggleComplete(id);
  } else if (e.target.closest('.task-card__delete')) {
    deleteTask(id);
  }
});

filterButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    filterButtons.forEach((b) => b.classList.remove('is-active'));
    btn.classList.add('is-active');
    currentFilter = btn.dataset.filter;
    render();
  });
});

// --------------------------------- Init ---------------------------------
render();