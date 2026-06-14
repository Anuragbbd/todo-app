
let task = document.getElementById("task");
let info = document.getElementById("info");
let priority = document.getElementById("priority");
let btn = document.getElementById("btn");
// let card = document.getElementById("card");
let tasks = document.getElementById("tasks");
let filter = document.querySelector("#filter");
let search = document.querySelector("#search");


let count = 1;
let editing = false, editingElement;


btn.addEventListener("click", (evt) => {
    evt.preventDefault();
    if (editing) {
        //    console.log( editingElement.children[0].a) 
        editingElement.querySelector('.task').innerText = task.value
        editingElement.querySelector('.description').innerText = info.value
        editingElement.querySelector('.priority').innerText = priority.value
        btn.innerText = "Add Task"
        editing = false;
    } else if (task.value === "") {
        alert("Please enter a task");
    }
    else {

        let newTask = document.createElement("li");
        newTask.id = `Task${count++}`

        let checkBox = document.createElement("input");
        checkBox.type = 'checkbox';
        checkBox.classList.add("checkbox");
        newTask.appendChild(checkBox);

        let p1 = document.createElement("p");
        p1.innerText = task.value;
        p1.classList.add("task");
        newTask.appendChild(p1);

        let p2 = document.createElement("p");
        p2.textContent = info.value;
        p2.classList.add("description");
        newTask.appendChild(p2);

        let p3 = document.createElement("p");
        p3.textContent = priority.value;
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
            newTask.remove();
        });



        tasks.appendChild(newTask);


    }
    task.value = ""
    info.value = ""
    priority.selectedIndex = 0;
    // saveData();

});



filter.addEventListener("change", (evt) => {
    const value = String(evt.target.value).trim()
    console.log(value)
    const All = Array.from(document.querySelectorAll("li"))
    All.forEach((e) => {
        if (value == "all")
            e.style.removeProperty("display");
        else if (e.querySelector('.priority').innerText.trim() != value)
            e.style.display = "none";
        else
            e.style.removeProperty("display");

    })

    // const filtered = All.filter3(e=>String(e.children[2].innerText).trim()!=value)
    // filtered.forEach((e) => e.style.display="none")
})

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

// let saveData = ()=>{
//     localStorage.setItem("data", tasks.innerHTML);
// }

// let showTask = ()=>{
//     tasks.innerHTML = localStorage.getItem("data");
// }
// showTask();



