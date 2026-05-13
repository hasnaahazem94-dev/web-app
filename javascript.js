let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

const taskInput = document.getElementById("taskInput");
const priorityInput = document.getElementById("priorityInput");
const dateInput = document.getElementById("dateInput");
const taskList = document.getElementById("taskList");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const pendingTasks = document.getElementById("pendingTasks");

document.getElementById("addBtn").onclick = addTask;

function addTask(){
  if(!taskInput.value) return;

  tasks.push({
    text: taskInput.value,
    priority: priorityInput.value,
    date: dateInput.value,
    completed:false
  });

  taskInput.value="";
  render();
}

function toggle(i){
  tasks[i].completed = !tasks[i].completed;
  render();
}

function del(i){
  tasks.splice(i,1);
  render();
}

function render(){
  taskList.innerHTML="";

  let done = tasks.filter(t=>t.completed).length;

  totalTasks.innerText = tasks.length;
  completedTasks.innerText = done;
  pendingTasks.innerText = tasks.length - done;

  tasks.forEach((t,i)=>{

    taskList.innerHTML += `
      <div class="task ${t.priority} ${t.completed ? "completed":""}">
        <div>
          <b>${t.text}</b><br/>
          <small>${t.date || ""}</small>
        </div>

        <div>
          <button onclick="toggle(${i})">✔</button>
          <button onclick="del(${i})">🗑</button>
        </div>
      </div>
    `;
  });

  localStorage.setItem("tasks", JSON.stringify(tasks));
}

render();