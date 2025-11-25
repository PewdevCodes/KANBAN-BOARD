let tasksData = {};

const todo = document.querySelector('#todo');
const progress = document.querySelector('#progress');
const done = document.querySelector('#done');

let dragElement = null;

// Function to save tasks to localStorage
function saveTasksToLocalStorage() {
  [todo, progress, done].forEach((col) => {
    const tasks = col.querySelectorAll('.task');
    tasksData[col.id] = Array.from(tasks).map((t) => {
      return {
        title: t.querySelector('h3').innerText,
        description: t.querySelector('p').innerText,
      };
    });
  });
  localStorage.setItem('tasksData', JSON.stringify(tasksData));
}

// Function to update task counts
function updateTaskCounts() {
  [todo, progress, done].forEach((col) => {
    const tasks = col.querySelectorAll('.task');
    const count = col.querySelector('.right');
    count.innerText = tasks.length;
  });
}

// Function to add delete functionality to a task
function addDeleteFunctionality(taskElement) {
  const deleteBtn = taskElement.querySelector('button');
  deleteBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    taskElement.remove();
    updateTaskCounts();
    saveTasksToLocalStorage();
  });
}

// Function to add drag functionality to a task
function addDragFunctionality(taskElement) {
  taskElement.addEventListener('drag', (e) => {
    dragElement = taskElement;
  });
}

// Load tasks from localStorage
if (localStorage.getItem('tasksData')) {
  tasksData = JSON.parse(localStorage.getItem('tasksData'));

  // Clear existing tasks from HTML to avoid duplication
  [todo, progress, done].forEach((col) => {
    col.querySelectorAll('.task').forEach((task) => task.remove());
  });

  // Load tasks from localStorage
  for (const col in tasksData) {
    tasksData[col].forEach((task) => {
      const div = document.createElement('div');
      div.classList.add('task');
      div.setAttribute('draggable', 'true');
      div.innerHTML = `<h3>${task.title}</h3><p>${task.description}</p>
            <button>Delete</button>
            `;
      document.querySelector(`#${col}`).appendChild(div);
      addDragFunctionality(div);
      addDeleteFunctionality(div);
    });
  }
} else {
  // If no localStorage data, add functionality to existing HTML tasks
  const tasks = document.querySelectorAll('.task');

  tasks.forEach((task) => {
    addDragFunctionality(task);
    addDeleteFunctionality(task);
  });
}

// Update counts on page load
updateTaskCounts();

function addDragEventsOnColumn(column) {
  column.addEventListener('dragenter', (e) => {
    e.preventDefault();
    column.classList.add('hover-over');
  });
  column.addEventListener('dragover', (e) => {
    e.preventDefault();
  });
  column.addEventListener('dragleave', (e) => {
    e.preventDefault();
    column.classList.remove('hover-over');
  });

  column.addEventListener('dragover', (e) => {});

  column.addEventListener('drop', (e) => {
    e.preventDefault();

    console.log('Dropped in ', dragElement, ' to ', column);

    column.appendChild(dragElement);
    column.classList.remove('hover-over');

    updateTaskCounts();
    saveTasksToLocalStorage();
  });
}

addDragEventsOnColumn(todo);
addDragEventsOnColumn(progress);
addDragEventsOnColumn(done);

/* Modal Related Logic */
const toggleModalButton = document.querySelector('#toggle-modal');
const modalBg = document.querySelector('.modal .bg');
const modal = document.querySelector('.modal');
const addTaskButton = document.querySelector('#add-new-task');

toggleModalButton.addEventListener('click', () => {
  modal.classList.toggle('active');
});

modalBg.addEventListener('click', () => {
  modal.classList.remove('active');
});

addTaskButton.addEventListener('click', () => {
  const taskTitleInput = document.querySelector('#task-title-input');
  const taskDescriptionInput = document.querySelector('#task-desc-input');

  const titleValue = taskTitleInput.value.trim();
  const descriptionValue = taskDescriptionInput.value.trim();

  // Validate inputs
  if (!titleValue) {
    alert('Please enter a task title');
    return;
  }

  const div = document.createElement('div');
  div.classList.add('task');
  div.setAttribute('draggable', 'true');

  div.innerHTML = `<h3>${titleValue}</h3><p>${descriptionValue}</p>
        <button>Delete</button>
        `;
  todo.appendChild(div);

  // Add drag and delete functionality to the new task
  addDragFunctionality(div);
  addDeleteFunctionality(div);

  // Update counts and save data
  updateTaskCounts();
  saveTasksToLocalStorage();

  // Clear input fields
  taskTitleInput.value = '';
  taskDescriptionInput.value = '';

  modal.classList.remove('active');
});
