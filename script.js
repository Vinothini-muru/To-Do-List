const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  const li = document.createElement("li");
  li.innerHTML = `
    <input type="checkbox" onchange="toggleComplete(this)" />
    <span>${text}</span>
    <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
  `;
  taskList.appendChild(li);
  taskInput.value = "";
  taskInput.focus();
  saveTasks();
}

function toggleComplete(checkbox) {
  const li = checkbox.parentElement;
  li.classList.toggle("completed");
  saveTasks();
}

function deleteTask(btn) {
  const li = btn.parentElement;
  taskList.removeChild(li);
  saveTasks();
}

function saveTasks() {
  const tasks = Array.from(taskList.children).map(li => ({
    text: li.querySelector("span").textContent,
    completed: li.classList.contains("completed")
  }));
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks") || "[]");
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      <input type="checkbox" ${task.completed ? "checked" : ""} onchange="toggleComplete(this)" />
      <span>${task.text}</span>
      <button class="delete-btn" onclick="deleteTask(this)">Delete</button>
    `;
    if (task.completed) li.classList.add("completed");
    taskList.appendChild(li);
  });
}

taskInput.addEventListener("keypress", e => {
  if (e.key === "Enter") addTask();
});

loadTasks();
