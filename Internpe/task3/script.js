// DOM Elements
const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

// Load tasks from Local Storage or start with an empty array
let tasks = JSON.parse(localStorage.getItem('tasks')) || [];

// Function to save tasks to Local Storage
function saveToLocalStorage() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Function to render tasks on the screen
function renderTasks() {
    todoList.innerHTML = '';

    tasks.forEach((task, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;

        li.innerHTML = `
            <input type="checkbox" class="checkbox" ${task.completed ? 'checked' : ''} data-index="${index}">
            <span class="task-text" data-index="${index}">${task.text}</span>
            <button class="delete-btn" data-index="${index}">❌</button>
        `;

        todoList.appendChild(li);
    });
}

// Event: Add a new task
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const taskText = todoInput.value.trim();
    if (taskText === '') return;

    const newTask = {
        text: taskText,
        completed: false
    };

    tasks.push(newTask);
    saveToLocalStorage();
    renderTasks();
    
    todoInput.value = ''; // Clear input field
});

// Event: Handle clicks on list items (Toggle Complete & Delete)
todoList.addEventListener('click', (e) => {
    const index = e.target.getAttribute('data-index');
    
    // Toggle completion status if checkbox or text is clicked
    if (e.target.classList.contains('checkbox') || e.target.classList.contains('task-text')) {
        tasks[index].completed = !tasks[index].completed;
        saveToLocalStorage();
        renderTasks();
    }

    // Delete task if delete button is clicked
    if (e.target.classList.contains('delete-btn')) {
        tasks.splice(index, 1);
        saveToLocalStorage();
        renderTasks();
    }
});

// Initial render on page load
renderTasks();