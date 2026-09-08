// Global State Architecture Tracker
let tasks = [];

// DOM References Matrix
const todoForm = document.getElementById('todoForm');
const todoInput = document.getElementById('todoInput');
const todoList = document.getElementById('todoList');

// Initialize application lifecycle 
document.addEventListener('DOMContentLoaded', () => {
    loadStoredTasks();
    renderTasks();
});

// Intercept dispatch execution events
todoForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const taskText = todoInput.value.trim();

    if (taskText !== '') {
        addTaskRecord(taskText);
        todoForm.reset();
    }
});

/**
 * Creates and appends new task elements to structural local tracking state arrays
 * @param {string} text Primary text content of the assignment
 */
function addTaskRecord(text) {
    const newTask = {
        id: crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(),
        text: text,
        completed: false
    };

    tasks.push(newTask);
    saveAndSyncLocalStorage();
}

/**
 * Modifies execution parameters to flip verification indices
 * @param {string} id Unique pointer identification hash string
 */
function toggleTaskCompletion(id) {
    tasks = tasks.map(task => {
        if (task.id === id) {
            return {...task, completed: !task.completed };
        }
        return task;
    });
    saveAndSyncLocalStorage();
}

/**
 * Expels custom indices structurally out of managed collections
 * @param {string} id Unique target trace descriptor key
 */
function deleteTaskRecord(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveAndSyncLocalStorage();
}

/**
 * Encodes array payloads safely directly to browser infrastructure pipelines
 */
function saveAndSyncLocalStorage() {
    localStorage.setItem('WEB_WORKSPACE_TASKS', JSON.stringify(tasks));
    renderTasks();
}

/**
 * Ingests storage layout structures safely back to run state frames
 */
function loadStoredTasks() {
    const storedData = localStorage.getItem('WEB_WORKSPACE_TASKS');
    if (storedData) {
        try {
            tasks = JSON.parse(storedData);
        } catch {
            tasks = [];
        }
    }
}

/**
 * Orchestrates complete redrawing passes across target node locations
 */
function renderTasks() {
    // Purge prior layout generation passes clean
    todoList.innerHTML = '';

    if (tasks.length === 0) {
        todoList.innerHTML = `<li class="empty-state">No current pending operations listed.</li>`;
        return;
    }

    // Manufacture an isolated structure node tree branch for compound insertion optimization
    const fragment = document.createDocumentFragment();

    tasks.forEach(task => {
        const li = document.createElement('li');
        li.className = `todo-item ${task.completed ? 'completed' : ''}`;

        // Content layout container mapping 
        const contentContainer = document.createElement('div');
        contentContainer.className = 'todo-content';

        // Native custom interactive status tracking marker check elements
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = task.completed;

        const textSpan = document.createElement('span');
        textSpan.className = 'todo-text';
        textSpan.textContent = task.text;

        contentContainer.appendChild(checkbox);
        contentContainer.appendChild(textSpan);

        // Execute completion alterations dynamically upon clicking card body content zones
        contentContainer.addEventListener('click', () => toggleTaskCompletion(task.id));

        // Purge/Erase action structure node creation
        const deleteButton = document.createElement('button');
        deleteButton.className = 'delete-btn';
        deleteButton.textContent = 'Remove';
        deleteButton.addEventListener('click', (e) => {
            e.stopPropagation(); // Avoid triggering state changes on parent structural containers
            deleteTaskRecord(task.id);
        });

        // Frame compounding assembly paths
        li.appendChild(contentContainer);
        li.appendChild(deleteButton);
        fragment.appendChild(li);
    });

    todoList.appendChild(fragment);
}