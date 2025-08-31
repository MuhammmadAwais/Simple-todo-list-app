document.addEventListener("DOMContentLoaded", () => {
  const todoInput = document.getElementById("Task_additor");
  const addTaskButton = document.getElementById("submit_button");
  const todoList = document.getElementById("list-items");
  const taskForm = document.getElementById("task-form");

  let Tasks = JSON.parse(localStorage.getItem("new_task")) || [];

  Tasks.forEach((task) => renderTask(task));

  taskForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();
    if (!taskText) return;

    const newTask = {
      id: Date.now(),
      Completed: false,
      Text: taskText,
    };

    Tasks.push(newTask);
    saveTasks();
    renderTask(newTask);
    todoInput.value = "";
  });

  function renderTask(task) {
    const listItem = document.createElement("li");

    if (task.Completed) listItem.classList.add("Completed");

    const span = document.createElement("span");
    span.textContent = task.Text;

    const delBtn = document.createElement("button");
    delBtn.textContent = "Delete";
    delBtn.addEventListener("click", () => {
      Tasks = Tasks.filter((t) => t.id !== task.id);
      saveTasks();
      listItem.remove();
    });

    listItem.appendChild(span);
    listItem.appendChild(delBtn);

    listItem.addEventListener("click", (e) => {
      if (e.target.tagName === "BUTTON") return;
      task.Completed = !task.Completed;
      listItem.classList.toggle("Completed");
      saveTasks();
    });

    todoList.appendChild(listItem);
  }

  function saveTasks() {
    localStorage.setItem("new_task", JSON.stringify(Tasks));
  }
});
