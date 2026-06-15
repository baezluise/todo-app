// Get HTML elements by id
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Create and add a task to the list
function addTask(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;
  taskList.appendChild(li);
}

// Listen for button click
addBtn.addEventListener("click", function () {
  const taskText = input.value.trim();

  // Skip if input is empty
  if (taskText === "") return;

  addTask(taskText);

  // Clear input after adding
  input.value = "";
});
