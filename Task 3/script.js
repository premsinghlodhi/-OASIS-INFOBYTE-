const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

function saveTasks() {
  localStorage.setItem("tasks", taskList.innerHTML);
}

function loadTasks() {
  taskList.innerHTML = localStorage.getItem("tasks") || "";
}

addBtn.addEventListener("click", () => {
  if (taskInput.value === "") return alert("Please enter a task!");
  
  const li = document.createElement("li");
  li.innerHTML = `
    <span>${taskInput.value}</span>
    <div>
      <button onclick="completeTask(this)">✔️</button>
      <button onclick="deleteTask(this)">🗑️</button>
    </div>
  `;
  
  taskList.appendChild(li);
  taskInput.value = "";
  saveTasks();
});

function completeTask(btn) {
  btn.parentElement.parentElement.classList.toggle("completed");
  saveTasks();
}

function deleteTask(btn) {
  btn.parentElement.parentElement.remove();
  saveTasks();
}

loadTasks();
