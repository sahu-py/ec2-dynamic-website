document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('todo-form');
  const input = document.getElementById('todo-input');
  const list = document.getElementById('todo-list');

  const fetchTodos = async () => {
    const res = await fetch('/api/todos');
    const todos = await res.json();
    list.innerHTML = '';
    todos.forEach(todo => {
      const li = document.createElement('li');
      li.textContent = todo.text;
      const btn = document.createElement('button');
      btn.textContent = 'Delete';
      btn.onclick = () => deleteTodo(todo.id);
      li.appendChild(btn);
      list.appendChild(li);
    });
  };

  const addTodo = async (text) => {
    await fetch('/api/todos', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text })
    });
    input.value = '';
    fetchTodos();
  };

  const deleteTodo = async (id) => {
    await fetch(`/api/todos/${id}`, { method: 'DELETE' });
    fetchTodos();
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (text) addTodo(text);
  });

  fetchTodos();
});
