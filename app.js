// Get HTML elements by id
const input = document.getElementById("task-input");
const addBtn = document.getElementById("add-btn");
const taskList = document.getElementById("task-list");
const counter = document.getElementById("counter");

// Update pending tasks counter
function updateCounter() {
  const pending = taskList.querySelectorAll("li:not(.completed)").length;
  counter.textContent = `${pending} task${pending !== 1 ? "s" : ""} pending`;
}

// Create and add a task to the list
function addTask(taskText) {
  const li = document.createElement("li");
  li.textContent = taskText;
  taskList.appendChild(li);

  // Toggle completed state on click
  li.addEventListener("click", function () {
    li.classList.toggle("completed");
    updateCounter();
  });

  // Create delete button for the task
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  //Remove the task when delete button is clicked
  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation(); // Prevent triggering the task click event
    taskList.removeChild(li);
    updateCounter();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  updateCounter();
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

// Get all filter buttons
const filterBtns = document.querySelectorAll(".filter-btn");

// Filter tasks by state
filterBtns.forEach(function (btn) {
  btn.addEventListener("click", function (e) {
    // Remove active class from all buttons
    filterBtns.forEach((b) => b.classList.remove("active"));
    // Add active class to clicked button
    btn.classList.add("active");

    const filter = btn.dataset.filter;
    const tasks = taskList.querySelectorAll("li");

    tasks.forEach(function (task) {
      switch (filter) {
        case "all":
          task.style.display = "flex";
          break;
        case "active":
          task.style.display = ctask.classList.contains("completed") ? "none" : "flex";
          break;
        case "completed":
          task.style.display = task.classList.contains("completed") ? "flex" : "none";
          break;
      }
    });
  });
});
