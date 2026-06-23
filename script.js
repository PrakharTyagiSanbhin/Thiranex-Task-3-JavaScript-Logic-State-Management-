const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );
}

function renderTasks() {

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        if (currentFilter === "active")
            return !task.completed;

        if (currentFilter === "completed")
            return task.completed;

        return true;
    });

    filteredTasks.forEach(task => {

        const li = document.createElement("li");

        li.dataset.id = task.id;

        if (task.completed) {
            li.classList.add("completed");
        }

        li.innerHTML = `
            <span>${task.text}</span>

            <div class="task-actions">

                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">
                    Edit/Update
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>
        `;

        taskList.appendChild(li);
    });

    updateTaskCount();
}

function updateTaskCount() {

    taskCount.textContent =
        `${tasks.length} Task(s)`;
}

addBtn.addEventListener("click", () => {

    const text = taskInput.value.trim();

    if (text === "") return;

    const newTask = {

        id: Date.now(),

        text: text,

        completed: false
    };

    tasks.push(newTask);

    saveTasks();

    renderTasks();

    taskInput.value = "";
});

taskList.addEventListener("click", (e) => {

    const li = e.target.closest("li");

    if (!li) return;

    const id = Number(li.dataset.id);

    const task = tasks.find(
        task => task.id === id
    );

    if (e.target.classList.contains("delete-btn")) {

        tasks = tasks.filter(
            task => task.id !== id
        );
    }

    if (e.target.classList.contains("complete-btn")) {

        task.completed =
            !task.completed;
    }

    if (e.target.classList.contains("edit-btn")) {

        const newText = prompt(
            "Edit/Update Task:",
            task.text
        );

        if (
            newText !== null &&
            newText.trim() !== ""
        ) {

            task.text =
                newText.trim();
        }
    }

    saveTasks();

    renderTasks();
});

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        currentFilter =
            button.dataset.filter;

        renderTasks();
    });
});

renderTasks();