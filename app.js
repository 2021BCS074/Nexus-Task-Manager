// Auth Check & Name Display
if (localStorage.getItem('isLoggedIn') !== 'true') { window.location.href = 'index.html'; }
document.getElementById('userName').innerText = localStorage.getItem('currentUser');
document.getElementById('logoutBtn').addEventListener('click', () => {
    localStorage.setItem('isLoggedIn', 'false');
    window.location.href = 'index.html';
});

// Task Logic
let tasks = JSON.parse(localStorage.getItem('nexus_tasks')) || [];

function renderTasks() {
    const list = document.getElementById('taskList');
    const today = new Date().toISOString().split('T')[0];
    list.innerHTML = '';
    document.getElementById('totalTasks').innerText = tasks.length;

    tasks.forEach((t, i) => {
        const isToday = t.deadline === today;
        const div = document.createElement('div');
        div.className = `task-item ${t.completed ? 'completed' : ''} ${isToday ? 'priority-alert' : ''}`;
        div.innerHTML = `
            <div>
                <strong>${t.title}</strong> ${isToday ? '<span class="badge">DUE TODAY</span>' : ''}
                <div style="font-size:0.8rem; color:#64748b;">${t.category} | ${t.deadline}</div>
            </div>
            <div>
                <button onclick="toggle(${i})" style="width:auto; background:none; border:none; cursor:pointer;">✔️</button>
                <button onclick="del(${i})" style="width:auto; background:none; border:none; cursor:pointer;">🗑️</button>
            </div>
        `;
        list.appendChild(div);
    });
}

document.getElementById('taskForm').addEventListener('submit', (e) => {
    e.preventDefault();
    tasks.push({
        title: document.getElementById('taskTitle').value,
        category: document.getElementById('taskCategory').value,
        deadline: document.getElementById('taskDeadline').value,
        completed: false
    });
    localStorage.setItem('nexus_tasks', JSON.stringify(tasks));
    renderTasks();
});

window.toggle = (i) => { tasks[i].completed = !tasks[i].completed; localStorage.setItem('nexus_tasks', JSON.stringify(tasks)); renderTasks(); };
window.del = (i) => { tasks.splice(i, 1); localStorage.setItem('nexus_tasks', JSON.stringify(tasks)); renderTasks(); };

// Notifications
if (Notification.permission !== 'granted') Notification.requestPermission();
setInterval(() => {
    const today = new Date().toISOString().split('T')[0];
    tasks.forEach(t => {
        if (t.deadline === today && !t.completed) {
            new Notification("Nexus Alert", { body: `Today's Deadline: ${t.title}` });
        }
    });
}, 3600000);

renderTasks();