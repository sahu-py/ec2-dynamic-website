const express = require('express');
const app = express();
const http = require('http');
const hostname = '13.60.99.119';
const port = 3000;

let todos = [];

app.use(express.json());
app.use(express.static('public'));

app.get('/api/todos', (req, res) => {
  res.json(todos);
});

app.post('/api/todos', (req, res) => {
  const { text } = req.body;
  if (text) {
    todos.push({ id: Date.now(), text });
    res.status(201).json({ success: true });
  } else {
    res.status(400).json({ error: 'Text is required' });
  }
});

app.delete('/api/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  todos = todos.filter(todo => todo.id !== id);
  res.json({ success: true });
});

app.listen(port, () => {
  console.log(`Server running at http://${hostname}:${port}`);
});

