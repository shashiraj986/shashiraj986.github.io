const STORAGE_KEY = "todos_v1";
let todos = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
let filter = "all";

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const list = document.getElementById("todo-list");
const itemsLeft = document.getElementById("items-left");
const filters = document.querySelectorAll(".filter");
const clearBtn = document.getElementById("clear-completed");

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}
function uid() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

function render() {
  list.innerHTML = "";
  const visible = todos.filter(
    (t) =>
      filter === "all" ||
      (filter === "active" && !t.completed) ||
      (filter === "completed" && t.completed),
  );
  visible.forEach((t) => {
    const li = document.createElement("li");
    li.dataset.id = t.id;
    if (t.completed) li.classList.add("completed");

    const label = document.createElement("label");
    label.className = "todo-item";
    const cb = document.createElement("input");
    cb.type = "checkbox";
    cb.checked = !!t.completed;
    cb.className = "toggle";
    const span = document.createElement("span");
    span.className = "text";
    span.textContent = t.text;

    label.appendChild(cb);
    label.appendChild(span);

    const del = document.createElement("button");
    del.className = "delete";
    del.title = "Delete task";
    del.textContent = "✕";

    li.appendChild(label);
    li.appendChild(del);
    list.appendChild(li);
  });
  updateFooter();
}

function updateFooter() {
  const left = todos.filter((t) => !t.completed).length;
  itemsLeft.textContent = `${left} item${left === 1 ? "" : "s"} left`;
  filters.forEach((b) =>
    b.classList.toggle("active", b.dataset.filter === filter),
  );
}

function addTodo(text) {
  todos.push({ id: uid(), text: text.trim(), completed: false });
  save();
  render();
}
function toggleTodo(id) {
  const t = todos.find((x) => x.id === id);
  if (!t) return;
  t.completed = !t.completed;
  save();
  render();
}
function deleteTodo(id) {
  todos = todos.filter((x) => x.id !== id);
  save();
  render();
}
function clearCompleted() {
  todos = todos.filter((x) => !x.completed);
  save();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const v = input.value.trim();
  if (!v) return;
  addTodo(v);
  input.value = "";
  input.focus();
});

list.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;
  const id = li.dataset.id;
  if (e.target.classList.contains("toggle")) {
    toggleTodo(id);
  }
  if (e.target.classList.contains("delete")) {
    deleteTodo(id);
  }
});

list.addEventListener("dblclick", (e) => {
  const span = e.target.closest(".text");
  if (!span) return;
  const li = span.closest("li");
  const id = li.dataset.id;
  const inputEdit = document.createElement("input");
  inputEdit.type = "text";
  inputEdit.value = span.textContent;
  inputEdit.className = "edit-input";
  span.replaceWith(inputEdit);
  inputEdit.focus();

  function finish() {
    const v = inputEdit.value.trim();
    if (!v) {
      deleteTodo(id);
      return;
    }
    const t = todos.find((x) => x.id === id);
    if (t) t.text = v;
    save();
    render();
  }
  inputEdit.addEventListener("blur", finish, { once: true });
  inputEdit.addEventListener("keydown", (ev) => {
    if (ev.key === "Enter") inputEdit.blur();
    if (ev.key === "Escape") render();
  });
});

filters.forEach((b) =>
  b.addEventListener("click", () => {
    filter = b.dataset.filter;
    render();
  }),
);
clearBtn.addEventListener("click", () => {
  clearCompleted();
});

// initial render
render();
