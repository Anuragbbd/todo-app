let tasksArray = [];
let savedTasks = localStorage.getItem("tasks");



let task = document.getElementById("task");
let info = document.getElementById("info");
let priority = document.getElementById("priority");
let btn = document.getElementById("btn");
// let card = document.getElementById("card");
let tasks = document.getElementById("tasks");
let filter = document.querySelector("#filter");
let search = document.querySelector("#search");


let editing = false, editingElement;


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


    checkBox.addEventListener("change", () => {
        if (checkBox.checked) {

            p1.classList.add('done');
            p2.classList.add('done');
            p3.classList.add('done');

            newTask.classList.add('task-completed');

            editBtn.disabled = true;
        }
        else {
            p1.classList.remove('done');
            p2.classList.remove('done');
            p3.classList.remove('done');

            newTask.classList.remove('task-completed');

            editBtn.disabled = false;

        }
    })



    newTask.appendChild(actionBox);

    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.classList.add("edit")
    actionBox.appendChild(editBtn);
    // newTask.appendChild(editBtn);

    editBtn.addEventListener("click", (evt) => {
        console.log(evt.target.parentElement)
        let taskToEdit = evt.target.closest("li");
        // console.log(taskToEdit.children[0])
        task.value = taskToEdit.querySelector(".task").innerText

        info.value = taskToEdit.querySelector(".description").innerText

        priority.value = taskToEdit.querySelector(".priority").innerText.toLowerCase()
        //    console.log( evt);a
        btn.innerText = "Update Task"
        editingElement = taskToEdit;
        editing = true;
    })

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("delete")
    actionBox.appendChild(deleteBtn);
    // newTask.appendChild(deleteBtn);

    deleteBtn.addEventListener("click", (evt) => {
        let taskId = newTask.id;
        tasksArray = tasksArray.filter(
            item => item.id !== taskId
        );


        console.log(taskId);
        localStorage.setItem(
            "tasks",
            JSON.stringify(tasksArray)
        );
        newTask.remove();
    });


    tasks.appendChild(newTask);


}


if (savedTasks) {
    tasksArray = JSON.parse(savedTasks);

    tasksArray.forEach((item) => {
        createTask(item);
    });
}
let count = tasksArray.length + 1;

console.log(tasksArray);


btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    if (task.value.trim() === "") {
        alert("Please enter a task");
        return;
    }

    if (editing) {
        //    Updating DOM
        editingElement.querySelector('.task').innerText = task.value
        editingElement.querySelector('.description').innerText = info.value
        editingElement.querySelector('.priority').innerText = priority.value

        //    Updating Array
        let taskToUpdate = tasksArray.find(
            item => item.id === editingElement.id
        );

        taskToUpdate.task = task.value;
        taskToUpdate.description = info.value;
        taskToUpdate.priority = priority.value;

        // Save Local Storage

        localStorage.setItem(
            "tasks",
            JSON.stringify(tasksArray)
        );

        btn.innerText = "Add Task"
        editing = false;
        editingElement = null;
    }
   


    else {
        let taskObj = {
            id: `Task${count++}`,
            task: task.value,
            description: info.value,
            priority: priority.value
        };
        tasksArray.push(taskObj);
        localStorage.setItem("tasks", JSON.stringify(tasksArray));
        createTask(taskObj);
    }




    task.value = ""
    info.value = ""
    priority.selectedIndex = 0;
    // saveData();

});



filter.addEventListener("change", (evt) => {
    const value = evt.target.value.toLowerCase();

    document.querySelectorAll("li").forEach((item) => {
        const priority = item
            .querySelector(".priority")
            .textContent
            .trim()
            .toLowerCase();

        console.log({
            filter: value,
            priority: priority
        });

        item.style.display =
            value === "all" || priority === value
                ? ""
                : "none";
    });
});

search.addEventListener("input", () => {
    let searchText = search.value.toLowerCase().trim();
    let allTasks = document.querySelectorAll("li")

    allTasks.forEach((item) => {

        let taskText = item.querySelector(".task").innerText.toLowerCase();

        if (taskText.includes(searchText)) {
            item.style.display = "";
        }
        else {
            item.style.display = "none";
        }
    });
});





