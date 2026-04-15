// Please see documentation at https://learn.microsoft.com/aspnet/core/client-side/bundling-and-minification
// for details on configuring this project to bundle and minify static web assets.

// Write your JavaScript code.

async function loadTasks() {
  const res = await fetch("/Task/GetTasks");
  const tasks = await res.json();

  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks.forEach((task) => {
    list.innerHTML += `
                <li>
                    ${task.title}
                    <button onclick = "deleteTask(${task.id})">Delete</button>
                </li>
            `;
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");
  await fetch("/Task/AddTask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: input.value,
      isCompleted: false,
    }),
  });

  input.value = "";
  loadTasks();
}

async function deleteTask(id) {
  await fetch(`/Task/DeleteTask?id=${id}`, {
    method: "DELETE",
  });

  loadTasks();
}

loadTasks();
