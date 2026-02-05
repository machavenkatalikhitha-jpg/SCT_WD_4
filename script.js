function addTask() {
    let taskText = document.getElementById("taskInput").value;
    let taskTime = document.getElementById("taskTime").value;

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = taskText + " (" + taskTime + ")";

    // Complete button
    let completeBtn = document.createElement("button");
    completeBtn.innerText = "✔";
    completeBtn.onclick = function () {
        li.classList.toggle("completed");
    };

    // Edit button
    let editBtn = document.createElement("button");
    editBtn.innerText = "✏";
    editBtn.onclick = function () {
        let newTask = prompt("Edit your task:", taskText);
        if (newTask) {
            taskText = newTask;
            span.innerText = taskText + " (" + taskTime + ")";
        }
    };

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.innerText = "❌";
    deleteBtn.onclick = function () {
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(completeBtn);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    document.getElementById("taskInput").value = "";
}