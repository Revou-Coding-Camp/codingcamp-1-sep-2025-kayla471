const todoForm = document.getElementById("todo-form");
const taskInput = document.getElementById("task-input");
const dateInput = document.getElementById("date-input");
const filterInput = document.getElementById("filter-input");
const todoList = document.getElementById("todo-list");
const deleteAllBtn = document.getElementById("delete-all");

let todos = [];

function renderTodos(filter = "") {
  todoList.innerHTML = "";

  let filteredTodos = todos.filter(todo =>
    todo.task.toLowerCase().includes(filter.toLowerCase())
  );

  if (filteredTodos.length === 0) {
    todoList.innerHTML = <tr><td colspan="4" class="empty">Belum ada tugas</td></tr>;
    return;
  }

  filteredTodos.forEach((todo, index) => {
    let row = document.createElement("tr");

    row.innerHTML = `
      <td>${todo.task}</td>
      <td>${todo.date}</td>
      <td>
        <input type="checkbox" ${todo.done ? "checked" : ""} onchange="toggleStatus(${index})">
      </td>
      <td>
        <button onclick="deleteTodo(${index})">Hapus</button>
      </td>
    `;

    todoList.appendChild(row);
  });
}

todoForm.addEventListener("submit", e => {
  e.preventDefault();

  let task = taskInput.value.trim();
  let date = dateInput.value;

  if (!task || !date) {
    alert("Isi semua kolom!");
    return;
  }

  todos.push({ task, date, done: false });
  taskInput.value = "";
  dateInput.value = "";

  renderTodos();
});

filterInput.addEventListener("input", e => {
  renderTodos(e.target.value);
});

deleteAllBtn.addEventListener("click", () => {
  if (confirm("Yakin ingin menghapus semua tugas?")) {
    todos = [];
    renderTodos();
  }
});

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

function toggleStatus(index) {
  todos[index].done = !todos[index].done;
  renderTodos(filterInput.value);
}

renderTodos();