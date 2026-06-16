const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");

// Count Tasks
function updateCounts() {

    const totalTasks = taskList.children.length;
    totalCount.textContent = totalTasks;

    const checkboxes =
        taskList.querySelectorAll("input[type='checkbox']");

    let completed = 0;

    checkboxes.forEach(function (checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    completedCount.textContent = completed;
}

// Add Task
function addTask() {

    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }
  }

    let listElement = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskSpan = document.createElement("span")
    taskSpan.textContent = taskText;

    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Delete";

    // Checkbox Event
    checkbox.addEventListener("change", function () {

        if (checkbox.checked) {
            taskSpan.classList.add("completed");
        }
        else {
            taskSpan.classList.remove("completed");
        }

        updateCounts();
    });function addTask() {

    let taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let listElement = document.createElement("li");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const taskSpan = document.c

    // Delete Event
    deleteBtn.addEventListener("click", function () {

        listElement.remove();

        updateCounts();
    });

    listElement.prepend(checkbox);
    listElement.append(taskSpan);
    listElement.append(deleteBtn);

    taskList.append(listElement);

    taskInput.value = "";

    updateCounts();
}

// Add Button Click
addBtn.addEventListener("click", addTask);