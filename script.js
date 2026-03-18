const STORAGE_KEY = 'todo';
const RENDER_EVENT = 'RENDER_EVENT';
const todoListItem = [];
const btnAdd = document.querySelector('.action .btn-add');
const formClose = document.querySelector('.form-add .form-closed');
const todoList = document.querySelector('.list-todo');
const formInput = document.getElementById('form-input');
const formAdd = document.getElementById('form-add');

function isStorageExists() {
    if(typeof (Storage)  === 'undefined') {
        alert("Browser anda tidak mendukung localstorage")
        return false;
    }
    return true;
}

function generetID() {
    return +new Date();
}

function generetedObject(data) {
    return {
        id : generetID(),
        activity: data.activity,
        date_activity : data.date,
        time_activity: data.time,
        iscomplate: false,
    }
}

function showTodo(data) {
    const bgColor = data.iscomplate ? 'style="background-color: #28a745; color: white;"' : '';
    const txColor = data.iscomplate ? 'style="color:#28a745;"' : '';
    return `
    <section class="todo" data-id=${data.id} ${bgColor}>
        <div class="time-body">
            <h6 class="date-activity" ${txColor}>${data.date_activity}</h6>
            <h3 class="time-activity" ${txColor}>${data.time_activity}</h3>
        </div>
        <article class="item-todo">
            <h1 class="activity">${data.activity}</h1>
        </article>
        <article class="action">
            <button class="btn-done">Mark done</button>
        </article>
    </section>`
}

function saveTodo() {
    if(isStorageExists()) {
        const parsed = JSON.stringify(todoListItem);
        localStorage.setItem(STORAGE_KEY, parsed);
        document.dispatchEvent(new Event(RENDER_EVENT));
    }
}

function findTodo(id) {
    for(const index of todoListItem) {
        if(index.id == id) {
            return index;
        }
    }
    return null;
}

function loadDataFromStorage() {
    const serializedData = localStorage.getItem(STORAGE_KEY);
    const data = JSON.parse(serializedData);

    if(data) {
        for(const item of data) {
            todoListItem.push(item);
        }
    }

    document.dispatchEvent(new Event(RENDER_EVENT));
}

function markTodoDone(id) {
    const todo = findTodo(id);

    if(todo == null) return;
    
    todo.iscomplate = true;
    document.dispatchEvent(new Event(RENDER_EVENT));
    saveTodo();
}

btnAdd.addEventListener('click', () => {
    formInput.classList.toggle('hidden');
});

formClose.addEventListener('click', () => {
    formInput.classList.toggle('hidden');
});

formAdd.addEventListener('submit', (e) => {
    e.preventDefault();

    const formData = new FormData(e.target);
    const dataRaw = Object.fromEntries(formData.entries());

    const createdObject = generetedObject(dataRaw)
    todoListItem.push(createdObject);

    saveTodo();
    e.target.reset();
    formInput.classList.add('hidden');
});

document.addEventListener('click', (e) => {
    if(e.target.matches('.todo .btn-done')) {
        let getIDTodo = e.target.closest('.todo').dataset.id;
        markTodoDone(getIDTodo);
    }
});

document.addEventListener(RENDER_EVENT, () => {
    todoList.innerHTML = '';

    for(const item of todoListItem) {
        const list = showTodo(item);
        todoList.insertAdjacentHTML('beforeend', list);
    }
});

loadDataFromStorage();