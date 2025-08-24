function addTask(text = "", concluida = false) {
  const taskInput = document.getElementById('taskInput');
  const taskText = text || taskInput.value.trim();

  if (taskText === "") {
    alert("Digite uma nova tarefa");
    return;
  }

  const taskList = document.getElementById('taskList');

  const li = document.createElement('li');
  li.textContent = taskText;

  if (concluida) {
    li.classList.add("concluida");
  }

  li.addEventListener('click', function () {
    li.classList.toggle('concluida');
    saveTasks();
    aplicarFiltro(document.querySelector('.filtros .btn.active')?.dataset.filter || "todos");
  });

  // Botão de deletar
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = "x";
  deleteBtn.addEventListener('click', function (e) {
    e.stopPropagation(); 
    taskList.removeChild(li);
    saveTasks();
  });

  li.appendChild(deleteBtn);
  taskList.appendChild(li);

  taskInput.value = ""; 

  saveTasks(); 
}

function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach(li => {
    tasks.push({
      text: li.firstChild.textContent, 
      concluida: li.classList.contains('concluida')
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
  const saved = JSON.parse(localStorage.getItem("tasks")) || [];
  saved.forEach(task => addTask(task.text, task.concluida));
}

function limparConcluidas() {
  const tasks = document.querySelectorAll('#taskList li.concluida');
  tasks.forEach(task => task.remove());
  saveTasks();
}

function aplicarFiltro(filtro) {
  const tasks = document.querySelectorAll('#taskList li');

  tasks.forEach(task => {
    switch (filtro) {
      case "ativos":
        task.style.display = task.classList.contains("concluida") ? "none" : "flex";
        break;
      case "concluidos":
        task.style.display = task.classList.contains("concluida") ? "flex" : "none";
        break;
      default:
        task.style.display = "flex";
    }
  });


  document.querySelectorAll(".filtros .btn").forEach(btn => btn.classList.remove("active"));
  const btnAtivo = document.querySelector(`.filtros .btn[data-filter="${filtro}"]`);
  if (btnAtivo) btnAtivo.classList.add("active");
}

window.onload = () => {
  loadTasks();
  aplicarFiltro("todos"); 
};