let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {

    let taskInput = document.getElementById("taskInput");
    let taskDate = document.getElementById("taskDate");

    if(taskInput.value.trim() === ""){
        alert("Please enter a task");
        return;
    }

    tasks.push({
        id: Date.now(),
        text: taskInput.value,
        date: taskDate.value,
        completed: false
    });

    taskInput.value = "";
    taskDate.value = "";

    saveTasks();
    renderTasks();
}

function deleteTask(id){
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    renderTasks();
}

function toggleTask(id){
    tasks = tasks.map(task=>{
        if(task.id === id){
            task.completed = !task.completed;
        }
        return task;
    });

    saveTasks();
    renderTasks();
}

function editTask(id){

    let task = tasks.find(task => task.id === id);

    let newText = prompt("Edit Task", task.text);

    if(newText !== null && newText.trim() !== ""){
        task.text = newText;
        saveTasks();
        renderTasks();
    }
}

function renderTasks(){

    const taskList = document.getElementById("taskList");
    const search = document.getElementById("searchTask").value.toLowerCase();
    const filter = document.getElementById("filterTasks").value;

    taskList.innerHTML = "";

    let filteredTasks = tasks.filter(task => {

        let matchesSearch =
        task.text.toLowerCase().includes(search);

        let matchesFilter =
        filter === "all" ||
        (filter === "completed" && task.completed) ||
        (filter === "pending" && !task.completed);

        return matchesSearch && matchesFilter;
    });

    filteredTasks.forEach(task => {

        taskList.innerHTML += `
        <div class="task ${task.completed ? 'completed' : ''}">
        
            <div class="task-info">
                <span class="task-title">${task.text}</span>
                <span class="task-date">
                ${task.date ? new Date(task.date).toLocaleString() : 'No Deadline'}
                </span>
            </div>

            <div class="actions">

                <button class="complete"
                onclick="toggleTask(${task.id})">
                <i class="fa-solid fa-check"></i>
                </button>

                <button class="edit"
                onclick="editTask(${task.id})">
                <i class="fa-solid fa-pen"></i>
                </button>

                <button class="delete"
                onclick="deleteTask(${task.id})">
                <i class="fa-solid fa-trash"></i>
                </button>

            </div>

        </div>
        `;
    });
}

document.getElementById("searchTask")
.addEventListener("keyup", renderTasks);

renderTasks();