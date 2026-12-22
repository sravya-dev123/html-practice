
// 1. HTML elements ni select chesthunnam

const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");


// 2. Existing tasks ni Local Storage nunchi load chesthunnam

let tasks = JSON.parse(localStorage.getItem("myTasks")) || [];


// 3. Tasks ni browser lo save chese function

function saveTasks() {
    localStorage.setItem("myTasks", JSON.stringify(tasks));
}


// 4. Tasks screen meedha display chese function

function displayTasks() {

    taskList.innerHTML = "";

    tasks.forEach(function(task, index) {

        const li = document.createElement("li");

        const span = document.createElement("span");

        span.textContent = task.name;
        span.classList.add("task-text");

        if (task.completed) {
            span.classList.add("completed");
        }

        // Task complete cheyyadam

        span.addEventListener("click", function() {

            tasks[index].completed = !tasks[index].completed;

            saveTasks();
            displayTasks();

        });


        // Delete button create cheyyadam

        const deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        deleteBtn.addEventListener("click", function() {

            tasks.splice(index, 1);

            saveTasks();
            displayTasks();

        });


        li.appendChild(span);
        li.appendChild(deleteBtn);

        taskList.appendChild(li);

    });


    // Task count update cheyyadam

    totalCount.textContent = "Total: " + tasks.length;

    const completed = tasks.filter(function(task) {
        return task.completed;
    }).length;

    completedCount.textContent = "Completed: " + completed;

}


// 5. New task add cheyyadam

function addTask() {

    const taskName = taskInput.value.trim();

    if (taskName === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    taskInput.value = "";

    saveTasks();
    displayTasks();

}


// 6. Add button click event

addBtn.addEventListener("click", addTask);


// 7. Enter key press chesthe kuda task add avvali

taskInput.addEventListener("keydown", function(event) {

    if (event.key === "Enter") {
        addTask();
    }

});


// 8. Page open ayinappudu saved tasks display avvali

displayTasks();
