const express = require('express');
const { validateUser } = require('./middlewares');

const usersRouter = express.Router();
let users = [];

// GET /api/users
usersRouter.get('/', (req, res) => {
  res.json(users);
});

// POST /api/users
usersRouter.post('/', validateUser, (req, res) => {
  const { id, name, email } = req.body;
  const newUser = { id, name, email };
  users.push(newUser);
  res.status(201).json({ message: 'Usuario creado', user: newUser });
});

// PUT /api/users/:id
usersRouter.put('/:id', validateUser, (req, res) => {
  const { id } = req.params;
  const index = users.findIndex(u => u.id == id);
  if (index === -1) return res.status(404).json({ error: 'Usuario no encontrado' });

  users[index] = { ...users[index], ...req.body };
  res.json({ message: 'Usuario actualizado', user: users[index] });
});

// DELETE /api/users/:id
usersRouter.delete('/:id', (req, res) => {
  const { id } = req.params;
  const index = users.findIndex(u => u.id == id);
  if (index === -1) return res.status(404).json({ error: 'Usuario no encontrado' });

  const deleted = users.splice(index, 1);
  res.json({ message: 'Usuario eliminado', user: deleted[0] });
});

module.exports = { usersRouter };
