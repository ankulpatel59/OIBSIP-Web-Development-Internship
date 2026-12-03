let tasks = JSON.parse(localStorage.getItem("oibsibTodo")) || [];
let editId = null;

// Save to LocalStorage + Render
function saveToStorage() {
  localStorage.setItem("oibsibTodo", JSON.stringify(tasks));
  renderTasks();
}

function saveTask() {
  const title = document.getElementById("titleInput").value.trim();
  const desc = document.getElementById("descInput").value.trim();
  const date = document.getElementById("dateInput").value;
  const time = document.getElementById("timeInput").value;
  const priority = document.getElementById("priorityInput").value;
  const error = document.getElementById("errorMsg");

  // INPUT VALIDATION - Title is required
  if (title === "") {
    error.innerText = "⚠️ Please enter Task Title! Title cannot be empty.";
    document.getElementById("titleInput").style.borderColor = "#ff4757";
    return;
  }
  error.innerText = "";
  document.getElementById("titleInput").style.borderColor = "#ddd";

  if (editId !== null) {
    // EDIT MODE - Update existing task
    tasks = tasks.map(t => t.id === editId ? { ...t, title, desc, date, time, priority } : t);
    editId = null;
    document.getElementById("addBtn").innerText = "Add Task +";
    document.getElementById("addBtn").classList.remove("edit-mode");
    document.getElementById("cancelEditBtn").style.display = "none";
  } else {
    // ADD MODE - New task
    tasks.push({
      id: Date.now(),
      title: title,
      desc: desc,
      date: date || "No Date",
      time: time || "No Time",
      priority: priority,
      completed: false,
      createdAt: new Date().toLocaleString()
    });
  }

  // Clear form
  document.getElementById("titleInput").value = "";
  document.getElementById("descInput").value = "";
  document.getElementById("dateInput").value = "";
  document.getElementById("timeInput").value = "";
  saveToStorage();
}

function cancelEdit() {
  editId = null;
  document.getElementById("titleInput").value = "";
  document.getElementById("descInput").value = "";
  document.getElementById("addBtn").innerText = "Add Task +";
  document.getElementById("addBtn").classList.remove("edit-mode");
  document.getElementById("cancelEditBtn").style.display = "none";
}

function editTask(id) {
  const task = tasks.find(t => t.id === id);
  document.getElementById("titleInput").value = task.title;
  document.getElementById("descInput").value = task.desc;
  document.getElementById("dateInput").value = task.date === "No Date" ? "" : task.date;
  document.getElementById("timeInput").value = task.time === "No Time" ? "" : task.time;
  document.getElementById("priorityInput").value = task.priority;
  editId = id;
  document.getElementById("addBtn").innerText = "Update Task ✏️";
  document.getElementById("addBtn").classList.add("edit-mode");
  document.getElementById("cancelEditBtn").style.display = "block";
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function toggleComplete(id) {
  tasks = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
  saveToStorage();
}

function deleteTask(id) {
  if (confirm("Delete this task?")) {
    tasks = tasks.filter(t => t.id !== id);
    saveToStorage();
  }
}

function clearAll() {
  if (confirm("Delete ALL tasks?")) {
    tasks = [];
    saveToStorage();
  }
}

function createTaskElement(task) {
  const li = document.createElement("li");
  li.className = "task-item" + (task.completed ? " completed" : "");
  li.innerHTML = `
    <div class="task-top">
      <div>
        <div class="task-title">${task.title}</div>
        ${task.desc ? `<div class="task-desc">${task.desc}</div>` : ""}
        <div class="task-meta">
          <span>📅 ${task.date}</span>
          <span>⏰ ${task.time}</span>
          <span class="priority-${task.priority}">${task.priority} Priority</span>
        </div>
      </div>
      <div class="task-actions">
        ${!task.completed 
          ? `<button class="btn-complete" onclick="toggleComplete(${task.id})">✓ Done</button><button class="btn-edit" onclick="editTask(${task.id})">✏️ Edit</button>` 
          : `<button class="btn-undo" onclick="toggleComplete(${task.id})">↩ Undo</button>`
        }
        <button class="btn-delete" onclick="deleteTask(${task.id})">🗑️</button>
      </div>
    </div>
  `;
  return li;
}

function renderTasks() {
  const pendingList = document.getElementById("pendingList");
  const completedList = document.getElementById("completedList");
  pendingList.innerHTML = "";
  completedList.innerHTML = "";

  const pending = tasks.filter(t => !t.completed);
  const completed = tasks.filter(t => t.completed);

  pending.forEach(t => pendingList.appendChild(createTaskElement(t)));
  completed.forEach(t => completedList.appendChild(createTaskElement(t)));

  // Empty messages
  document.getElementById("emptyPending").style.display = pending.length === 0 ? "block" : "none";
  document.getElementById("emptyCompleted").style.display = completed.length === 0 ? "block" : "none";

  // Counts
  document.getElementById("totalCount").innerText = tasks.length;
  document.getElementById("pendingCount").innerText = pending.length;
  document.getElementById("completedCount").innerText = completed.length;
  document.getElementById("pendingTitleCount").innerText = pending.length;
  document.getElementById("completedTitleCount").innerText = completed.length;
}

// Enter key se add
document.getElementById("titleInput").addEventListener("keypress", e => {
  if (e.key === "Enter") saveTask();
});

renderTasks();