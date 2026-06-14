// Get HTML elements by id
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");

// Listen for button click
addBtn.addEventListener("click", function () {
  const taskText = input.value.trim();

  // Skip if input is empty
  if (taskText === "") return;

  console.log(taskText);

  // Clear input after adding
  input.value = "";
});
