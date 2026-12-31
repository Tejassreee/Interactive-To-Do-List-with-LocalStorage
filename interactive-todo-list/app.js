const STORAGE_KEY = "taskflow_tasks";

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const count = document.getElementById("task-count");
const totalCount = document.getElementById("total-count");
const message = document.getElementById("message");
const clearCompletedButton = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll("[data-filter]");

let tasks = loadTasks();
let currentFilter = "all";

function loadTasks() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    // Keep only valid task objects so unexpected stored data cannot break rendering.
    return parsed.filter(task =>
      task &&
      (typeof task.id === "number" || typeof task.id === "string") &&
      typeof task.text === "string" &&
      typeof task.done === "boolean"
    );
  } catch (error) {
    console.warn("Saved task data could not be read. Starting with an empty list.", error);
    return [];
  }
}

function saveTasks() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
    message.textContent = "";
  } catch (error) {
    message.textContent = "Could not save tasks in this browser. Check storage settings.";
    console.error("Unable to save tasks:", error);
  }
}

function renderTasks() {
  list.replaceChildren();

  const visibleTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  if (visibleTasks.length === 0) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = tasks.length === 0
      ? "No tasks yet. Add your first task above."
      : "No tasks in this filter.";
    list.append(empty);
  }

  visibleTasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task-item${task.done ? " done" : ""}`;
    item.dataset.id = String(task.id);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-check";
    checkbox.checked = task.done;
    checkbox.setAttribute("aria-label", `Mark ${task.text} ${task.done ? "active" : "complete"}`);
    checkbox.dataset.action = "toggle";

    const label = document.createElement("span");
    label.className = "task-text";
    // textContent safely displays user input without interpreting it as HTML.
    label.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.type = "button";
    deleteButton.className = "delete-button";
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.setAttribute("aria-label", `Delete ${task.text}`);

    item.append(checkbox, label, deleteButton);
    list.append(item);
  });

  const remaining = tasks.filter(task => !task.done).length;
  count.textContent = `${remaining} ${remaining === 1 ? "task" : "tasks"} left`;
  totalCount.textContent = `${tasks.length} total ${tasks.length === 1 ? "task" : "tasks"}`;

  filterButtons.forEach(button => {
    const selected = button.dataset.filter === currentFilter;
    button.classList.toggle("active", selected);
    button.setAttribute("aria-pressed", String(selected));
  });

  clearCompletedButton.disabled = !tasks.some(task => task.done);
  clearCompletedButton.style.opacity = clearCompletedButton.disabled ? "0.45" : "1";
}

form.addEventListener("submit", event => {
  event.preventDefault();
  const text = input.value.trim();

  if (!text) {
    message.textContent = "Please enter a task before adding.";
    input.focus();
    return;
  }

  tasks.push({ id: Date.now() + Math.random(), text, done: false });
  input.value = "";
  currentFilter = "all";
  saveTasks();
  renderTasks();
  input.focus();
});

// One delegated click listener handles completion and deletion for every task.
list.addEventListener("click", event => {
  const actionElement = event.target.closest("[data-action]");
  if (!actionElement) return;

  const item = actionElement.closest(".task-item");
  if (!item) return;

  const taskId = item.dataset.id;
  const task = tasks.find(entry => String(entry.id) === taskId);
  if (!task) return;

  if (actionElement.dataset.action === "toggle") {
    task.done = actionElement.checked;
  } else if (actionElement.dataset.action === "delete") {
    tasks = tasks.filter(entry => String(entry.id) !== taskId);
  }

  saveTasks();
  renderTasks();
});

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

clearCompletedButton.addEventListener("click", () => {
  tasks = tasks.filter(task => !task.done);
  saveTasks();
  renderTasks();
});

renderTasks();
