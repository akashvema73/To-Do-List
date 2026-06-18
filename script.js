const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateStats() {
    totalTasks.textContent = tasks.length;

    const completed = tasks.filter(task => task.completed).length;
    completedTasks.textContent = completed;
}

function renderTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        li.className = `task-item ${task.completed ? "completed" : ""}`;

        li.innerHTML = `
            <div class="task-left">
                <span>${task.text}</span>
            </div>

            <div class="task-actions">
                <button class="complete-btn">✓</button>
                <button class="delete-btn">🗑</button>
            </div>
        `;

        li.querySelector(".complete-btn").addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            renderTasks();
        });

        li.querySelector(".delete-btn").addEventListener("click", () => {
            tasks.splice(index, 1);
            renderTasks();
        });

        taskList.appendChild(li);
    });

    updateStats();
    saveTasks();
}

function addTask() {
    const text = taskInput.value.trim();

    if (text === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: text,
        completed: false
    });

    taskInput.value = "";
    renderTasks();
}

addBtn.addEventListener("click", addTask);

taskInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
        addTask();
    }
});

renderTasks();