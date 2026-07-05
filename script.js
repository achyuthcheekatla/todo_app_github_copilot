const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const todoList = document.getElementById('todo-list');

function renderTodos(todos) {
  todoList.innerHTML = '';

  todos.forEach((todo, index) => {
    const item = document.createElement('li');
    item.className = 'todo-item';

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo;

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-btn';
    deleteButton.textContent = 'Delete';
    deleteButton.addEventListener('click', () => {
      const updatedTodos = todos.filter((_, todoIndex) => todoIndex !== index);
      renderTodos(updatedTodos);
    });

    item.append(text, deleteButton);
    todoList.appendChild(item);
  });
}

function addTodo(event) {
  event.preventDefault();
  const value = input.value.trim();

  if (!value) {
    return;
  }

  const todos = Array.from(todoList.children).map((item) => item.firstChild.textContent);
  todos.push(value);
  input.value = '';
  renderTodos(todos);
}

form.addEventListener('submit', addTodo);
renderTodos([]);
