
let tasks = [];
let editingIndex = -1; 


function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    
    if (taskText === "") {
        alert("Task cannot be empty!");
        return;
    }

    
    if (editingIndex >= 0) {
        tasks[editingIndex] = taskText;
        editingIndex = -1;
    }
    else {
        
        tasks.push(taskText);
    }

    input.value = "";
    displayTasks();
}


function displayTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        let li = document.createElement("li");

        li.innerHTML = `
            ${index + 1}. ${task}
            <div class="task-buttons">
                <button class="edit-btn" onclick="editTask(${index})">Edit</button>
                <button class="delete-btn" onclick="deleteTask(${index})">Delete</button>
            </div>
        `;

        list.appendChild(li);
    });
}


function editTask(index) {
    let input = document.getElementById("taskInput");
    input.value = tasks[index];
    editingIndex = index;
}


function deleteTask(index) {
    tasks.splice(index, 1);
    displayTasks();
}
