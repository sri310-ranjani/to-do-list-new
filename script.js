const taskForm = document.getElementById("taskForm");
const taskList = document.getElementById("taskList");

let tasks = [];

taskForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("taskTitle").value;
  const category = document.getElementById("taskCategory").value;
  const priority = document.getElementById("taskPriority").value;
  const deadline = document.getElementById("taskDeadline").value;
  const steps = document
    .getElementById("taskSteps")
    .value.split(",")
    .map((step) => step.trim());

  const task = { id: Date.now(), title, category, priority, deadline, steps };
  tasks.push(task);
  renderTasks();
  taskForm.reset();
});

function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const taskCard = document.createElement("div");
    taskCard.className = `taskCard ${task.priority.toLowerCase()}`;

    taskCard.innerHTML = `
      <h3>${task.title}</h3>
      <div class="taskDetails">
        <strong>Category:</strong> ${task.category} |
        <strong>Priority:</strong> ${task.priority} |
        <strong>Deadline:</strong> ${task.deadline}
      </div>
      <ul class="taskSteps">
        ${task.steps.map((step) => `<li>${step}</li>`).join("")}
      </ul>
      <div class="taskActions">
        <button onclick="editTask(${task.id})" class="edit">✏️ Edit</button>
        <button onclick="deleteTask(${task.id})">🗑️ Delete</button>
      </div>
    `;
    taskList.appendChild(taskCard);
  });
}

function deleteTask(id) {
  if (confirm("Are you sure you want to delete this task? 🎯")) {
    tasks = tasks.filter((task) => task.id !== id);
    renderTasks();
  }
}

function editTask(id) {
  const task = tasks.find((task) => task.id === id);

  document.getElementById("taskTitle").value = task.title;
  document.getElementById("taskCategory").value = task.category;
  document.getElementById("taskPriority").value = task.priority;
  document.getElementById("taskDeadline").value = task.deadline;
  document.getElementById("taskSteps").value = task.steps.join(", ");

  tasks = tasks.filter((t) => t.id !== id);
  renderTasks();
}
