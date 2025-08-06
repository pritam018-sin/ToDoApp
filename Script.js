const taskInput = document.getElementById('taskInput');
const addButton = document.getElementById('addBtn');
const taskList = document.getElementById('task-list');
const filterButtons = document.querySelectorAll('.filter-section button'); // ✅ fixed

let tasks = [];

addButton.addEventListener('click', () => {
  const text = taskInput.value.trim();
  if (text === '') return alert("Please enter a task!");

  const task = {
    id:Date.now(),
    text,
    completed: false
  }

  tasks.push(task);
  taskInput.value = '';
  renderTasks();
});

function renderTasks(filter = 'all'){
    taskList.innerHTML = '';
    const filtered = tasks.filter(task=>{
        if(filter === 'completed')return task.completed;
        if(filter === 'pending')return !task.completed;
        return true;
    });

    filtered.forEach(task=>{
        const li = document.createElement('li');
        
        const taskText = document.createElement('span');
        taskText.textContent = task.text;
        // const taskDate = document.createElement('span');
        // taskDate.textContent = task.id;
        // li.appendChild(taskText);
        // li.appendChild(taskDate);
        if(task.completed) taskText.classList.add('completed');

        taskText.addEventListener('click',()=>{
            task.completed = !task.completed;
            renderTasks(filter);

        });

        const delbtn = document.createElement('button');
        delbtn.textContent = '❌';
        delbtn.style.background = 'transparent';
       delbtn.style.border = 'none';
       delbtn.style.cursor = 'pointer';

       delbtn.addEventListener('click', ()=>{
        tasks = tasks.filter(t =>t.id !== task.id);
        renderTasks(filter);
       });
       li.appendChild(taskText);
    //    li.appendChild(taskDate);
       li.appendChild(delbtn);
       taskList.appendChild(li);
    });
}

filterButtons.forEach(btn=>{
 btn.addEventListener('click', ()=>{
    const type = btn.dataset.filter;
    renderTasks(type);
 });
});
renderTasks();