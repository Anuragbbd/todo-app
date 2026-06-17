let tasksArray = [];
let savedTasks = localStorage.getItem("tasks");

let toggleBtn = document.querySelector("#toggle-btn");
let task = document.getElementById("task");
let info = document.getElementById("info");
let priority = document.getElementById("priority");
let btn = document.getElementById("btn");
let cancelBtn = document.getElementById("cancelBtn"); // Bug Fix #4
let tasks = document.getElementById("tasks");
let filter = document.querySelector("#filter");
let search = document.querySelector("#search");

let editing = false, editingElement;

// Load saved theme
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.checked = true;
}

toggleBtn.addEventListener("change", ()=>{
    document.body.classList.toggle("dark");


 if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  };
});


const createTask = (taskObj) => {

    let newTask = document.createElement("li");
    newTask.id = taskObj.id;

    let checkBox = document.createElement("input");
    checkBox.type = 'checkbox';
    checkBox.classList.add("checkbox");
    newTask.appendChild(checkBox);

    let p1 = document.createElement("p");
    p1.innerText = taskObj.task;
    p1.classList.add("task");
    newTask.appendChild(p1);

    let p2 = document.createElement("p");
    p2.textContent = taskObj.description;
    p2.classList.add("description");
    newTask.appendChild(p2);

    let p3 = document.createElement("p");
    p3.textContent = taskObj.priority;
    p3.classList.add("priority");
    newTask.appendChild(p3);

    let actionBox = document.createElement("div");
    actionBox.classList.add("actions");

    // Bug Fix #5: Restore completed state from saved data
    if (taskObj.completed) {
        checkBox.checked = true;
        p1.classList.add('done');
        p2.classList.add('done');
        p3.classList.add('done');
        newTask.classList.add('task-completed');
    }

    checkBox.addEventListener("change", () => {
        if (checkBox.checked) {
            p1.classList.add('done');
            p2.classList.add('done');
            p3.classList.add('done');
            newTask.classList.add('task-completed');
            editBtn.disabled = true;
        } else {
            p1.classList.remove('done');
            p2.classList.remove('done');
            p3.classList.remove('done');
            newTask.classList.remove('task-completed');
            editBtn.disabled = false;
        }

        // Bug Fix #5: Save completed state to localStorage
        let taskToUpdate = tasksArray.find(item => item.id === newTask.id);
        if (taskToUpdate) {
            taskToUpdate.completed = checkBox.checked;
            localStorage.setItem("tasks", JSON.stringify(tasksArray));
        }
    });

    newTask.appendChild(actionBox);

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit");
    actionBox.appendChild(editBtn);

    // Bug Fix #5: Disable edit button if task is already completed on load
    if (taskObj.completed) {
        editBtn.disabled = true;
    }

    editBtn.addEventListener("click", (evt) => {
        let taskToEdit = evt.target.closest("li");
        task.value = taskToEdit.querySelector(".task").innerText;
        info.value = taskToEdit.querySelector(".description").innerText;
        priority.value = taskToEdit.querySelector(".priority").innerText.toLowerCase();

        btn.innerText = "Update Task";
        editingElement = taskToEdit;
        editing = true;

        // Bug Fix #4: Show cancel button during editing
        cancelBtn.style.display = "block";
    });

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete");
    actionBox.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", () => {
        let taskId = newTask.id;
        tasksArray = tasksArray.filter(item => item.id !== taskId);
        localStorage.setItem("tasks", JSON.stringify(tasksArray));
        newTask.remove();
    });

    tasks.appendChild(newTask);
};


if (savedTasks) {
    tasksArray = JSON.parse(savedTasks);
    tasksArray.forEach((item) => {
        createTask(item);
    });
}


// Bug Fix #4: Cancel button resets edit mode
cancelBtn.addEventListener("click", () => {
    editing = false;
    editingElement = null;
    btn.innerText = "Add Task";
    task.value = "";
    info.value = "";
    priority.value = "";
    cancelBtn.style.display = "none";
});


btn.addEventListener("click", (evt) => {
    evt.preventDefault();

    if (task.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    // Suggestion: Validate priority is selected
    if (!priority.value) {
        alert("Please select a priority");
        return;
    }

    if (editing) {
        // Update DOM
        editingElement.querySelector('.task').innerText = task.value;
        editingElement.querySelector('.description').innerText = info.value;
        editingElement.querySelector('.priority').innerText = priority.value;

        // Update Array
        let taskToUpdate = tasksArray.find(item => item.id === editingElement.id);
        taskToUpdate.task = task.value;
        taskToUpdate.description = info.value;
        taskToUpdate.priority = priority.value;

        // Save to localStorage
        localStorage.setItem("tasks", JSON.stringify(tasksArray));

        btn.innerText = "Add Task";
        editing = false;
        editingElement = null;

        // Bug Fix #4: Hide cancel button after update
        cancelBtn.style.display = "none";

    } else {
        // Bug Fix #2: Use crypto.randomUUID() to avoid duplicate IDs on reload
        let taskObj = {
            id: crypto.randomUUID(),
            task: task.value,
            description: info.value,
            priority: priority.value,
            completed: false // Bug Fix #5: track completed state
        };
        tasksArray.push(taskObj);
        localStorage.setItem("tasks", JSON.stringify(tasksArray));
        createTask(taskObj);
    }

    task.value = "";
    info.value = "";
    priority.value = ""; 
});


filter.addEventListener("change", (evt) => {
    const value = evt.target.value.toLowerCase();

    document.querySelectorAll("#tasks li").forEach((item) => {
        const itemPriority = item
            .querySelector(".priority")
            .textContent
            .trim()
            .toLowerCase();

        item.style.display =
            value === "all" || itemPriority === value ? "" : "none";
    });
});


search.addEventListener("input", () => {
    let searchText = search.value.toLowerCase().trim();
    let allTasks = document.querySelectorAll("#tasks li");

    allTasks.forEach((item) => {
        let taskText = item.querySelector(".task").innerText.toLowerCase();
        item.style.display = taskText.includes(searchText) ? "" : "none";
    });
});