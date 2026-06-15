// Get HTML elements by id
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Create and add a task to the list
function addTask(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;
  taskList.appendChild(li);

  // Toggle completed state on click
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
  });

  // Create delete button for the task
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  //Remove the task when delete button is clicked
  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // Prevent triggering the task click event
    taskList.removeChild(li);
  });

  li.appendChild(deleteBtn);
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
