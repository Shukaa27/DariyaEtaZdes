
setInterval(() => {
  const now = new Date();
  const dt = document.getElementById("datetime");
  if (dt) dt.textContent = now.toLocaleString("ru-RU");
}, 1000);


let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.textContent = `${task.text} [${task.category}] (${task.priority})`;
    const doneBtn = document.createElement("button");
    doneBtn.textContent = "Готово";
    doneBtn.onclick = () => {
      li.style.textDecoration = "line-through";
    };
    const delBtn = document.createElement("button");
    delBtn.textContent = "Удалить";
    delBtn.onclick = () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    };
    li.appendChild(doneBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
    li.classList.add("fade-in");

  });
}
renderTasks();

function addTask() {
  const text = document.getElementById("taskInput").value;
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  if (text.trim()) {
    tasks.push({ text, category, priority });
    localStorage.setItem("tasks", JSON.stringify(tasks));
    renderTasks();
    document.getElementById("taskInput").value = "";
  }
}

function calculateProductivity() {
  const study = Number(document.getElementById("studyHours").value);
  const work = Number(document.getElementById("workHours").value);
  const rest = Number(document.getElementById("restHours").value);
  const fun = Number(document.getElementById("funHours").value);
  const total = study + work + rest + fun;
  if (total === 0) return;
  const productive = ((study + work) / total) * 100;
  const unproductive = 100 - productive;
  document.getElementById("result").innerHTML = `Продуктивно: ${Math.round(productive)}%<br>Непродуктивно: ${Math.round(unproductive)}%`;
  const res = document.getElementById("result");
res.classList.remove("result-animate");
void res.offsetWidth;
res.classList.add("result-animate");
}
