const taskList = document.getElementById('task-list');
const openModalBtn = document.getElementById('open-modal-btn');
const closeModalBtn = document.getElementById('close-modal-btn');
const saveTaskBtn = document.getElementById('save-task-btn');
const modal = document.getElementById('modal');

const taskTitleInput = document.getElementById('task-title');
const taskDescInput = document.getElementById('task-desc');
const taskStatusInput = document.getElementById('task-status');

let tasks = [
    { id: 1, title: 'Task 1', desc: 'Description for Task 1', status: 'pending' },
    { id: 2, title: 'Task 2', desc: 'Description for Task 2', status: 'in progress' },
    { id: 3, title: 'Task 3', desc: 'Description for Task 3', status: 'completed' }
];

function renderTasks() {
    taskList.innerHTML = '';
    tasks.forEach(task => {
        const taskItem = document.createElement('div');
        taskItem.className = 'task-item';
        
        let statusClass = '';
        if (task.status === 'pending') statusClass = 'status-pending';
        else if (task.status === 'in progress') statusClass = 'status-in-progress';
        else if (task.status === 'completed') statusClass = 'status-completed';

        taskItem.innerHTML = `
            <h4>${task.title}</h4>
            <p>${task.desc}</p>
            <span class="status-badge ${statusClass}">${task.status}</span>
            <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
        `;
        taskList.appendChild(taskItem);
    });
}

function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);
    renderTasks();
}

openModalBtn.addEventListener('click', () => {
    modal.style.display = 'block';
});

closeModalBtn.addEventListener('click', () => {
    modal.style.display = 'none';
    clearInputs();
});

saveTaskBtn.addEventListener('click', () => {
    const title = taskTitleInput.value.trim();
    const desc = taskDescInput.value.trim();
    const status = taskStatusInput.value;

    if (title && desc) {
        const newTask = {
            id: Date.now(),
            title,
            desc,
            status
        };
        tasks.push(newTask);
        renderTasks();
        modal.style.display = 'none';
        clearInputs();
    } else {
        alert('Iltimos, barcha maydonlarni to\'ldiring!');
    }
});

function clearInputs() {
    taskTitleInput.value = '';
    taskDescInput.value = '';
    taskStatusInput.value = 'pending';
}

// Dastlabki yuklash
renderTasks();
