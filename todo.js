const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

/* SAVE TO LOCAL STORAGE */
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* RENDER TASKS */
function renderTasks() {
    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {
        if (currentFilter === "active") return !task.completed;
        if (currentFilter === "completed") return task.completed;
        return true;
    });

    filteredTasks.forEach(task => {
        const li = document.createElement("li");
        li.className = task.completed
            ? "task-item completed"
            : "task-item";

        li.dataset.id = task.id;

        li.innerHTML = `
            <span>${task.text}</span>
            <div class="actions">
                <button class="toggle-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>
                <button class="edit-btn">Edit</button>
                <button class="delete-btn">Delete</button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

/* ADD TASK */
function addTask() {
    const text = taskInput.value.trim();

    if (!text) {
        alert("Please enter a task.");
        return;
    }

    tasks.push({
        id: Date.now(),
        text,
        completed: false
    });

    saveTasks();
    renderTasks();
    taskInput.value = "";
}

/* EVENT DELEGATION */
taskList.addEventListener("click", function (e) {
    const taskItem = e.target.closest(".task-item");
    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);
    const task = tasks.find(t => t.id === taskId);

    if (e.target.classList.contains("toggle-btn")) {
        task.completed = !task.completed;
    }

    if (e.target.classList.contains("delete-btn")) {
        tasks = tasks.filter(t => t.id !== taskId);
    }

    if (e.target.classList.contains("edit-btn")) {
        const updatedText = prompt("Edit task:", task.text);

        if (updatedText && updatedText.trim()) {
            task.text = updatedText.trim();
        }
    }

    saveTasks();
    renderTasks();
});

/* FILTERING */
filterButtons.forEach(button => {
    button.addEventListener("click", function () {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        this.classList.add("active");

        currentFilter = this.dataset.filter;
        renderTasks();
    });
});

/* ADD TASK EVENTS */
addTaskBtn.addEventListener("click", addTask);

taskInput.addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
        addTask();
    }
});

/* INITIAL LOAD */
renderTasks();
