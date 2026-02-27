const form = document.getElementById("taskForm");
const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");

const totalEl = document.getElementById("total");
const completedEl = document.getElementById("completed");
const activeEl = document.getElementById("active");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

form.addEventListener("submit", function(e) {
    e.preventDefault();

    if (input.value.trim() === "") return;

    const task = {
        id: Date.now(),
        text: input.value,
        completed: false
    };

    tasks.push(task);
    input.value = "";

    saveTasks();
    renderTasks();
});

function renderTasks() {

    list.innerHTML = "";

    let filteredTasks = tasks;

    if (currentFilter === "active") {
        filteredTasks = tasks.filter(t => !t.completed);
    }

    if (currentFilter === "completed") {
        filteredTasks = tasks.filter(t => t.completed);
    }

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>
            <div>
                <button onclick="toggleTask(${task.id})">&#10003;</button>
                <button onclick="deleteTask(${task.id})">X</button>
            </div>
        `;

        list.appendChild(li);
    });

    updateStats();
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function toggleTask(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {...task, completed: !task.completed};
        }
        return task;
    });

    saveTasks();
    renderTasks();
}

document.querySelectorAll(".filters button")
.forEach(button => {
    button.addEventListener("click", function() {
        currentFilter = this.dataset.filter;
        renderTasks();
    });
});

function updateStats() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const active = total - completed;

    totalEl.textContent = total;
    completedEl.textContent = completed;
    activeEl.textContent = active;
}

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

renderTasks();