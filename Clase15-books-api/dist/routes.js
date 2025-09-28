"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.router = void 0;
const express_1 = require("express");
const database_1 = require("./database");
const middlewares_1 = require("./middlewares");
exports.router = (0, express_1.Router)();
// GET /books
exports.router.get('/', (req, res) => {
    const { author } = req.query;
    if (author) {
        const filtered = database_1.books.filter(b => b.author === author);
        return res.status(200).json(filtered);
    }
    res.status(200).json(database_1.books);
});
// GET /books/:id
exports.router.get('/:id', (req, res) => {
    const book = database_1.books.find(b => b.id === Number(req.params.id));
    if (!book)
        return res.status(404).json({ error: 'Libro no encontrado' });
    res.status(200).json(book);
});
// POST /books
exports.router.post('/', (req, res) => {
    const { title, author } = req.body;
    if (!title || !author)
        return res.status(400).json({ error: 'Datos incompletos' });
    const newBook = { id: Date.now(), title, author };
    database_1.books.push(newBook);
    res.status(201).json(newBook);
});
// PUT /books/:id
exports.router.put('/:id', (req, res) => {
    const index = database_1.books.findIndex(b => b.id === Number(req.params.id));
    if (index === -1)
        return res.status(404).json({ error: 'Libro no encontrado' });
    database_1.books[index] = { ...database_1.books[index], ...req.body };
    res.status(200).json(database_1.books[index]);
});
// DELETE /books/:id
exports.router.delete('/:id', (req, res) => {
    const index = database_1.books.findIndex(b => b.id === Number(req.params.id));
    if (index === -1)
        return res.status(404).json({ error: 'Libro no encontrado' });
    const deleted = database_1.books.splice(index, 1);
    res.status(200).json(deleted[0]);
});
// Ruta protegida con token
exports.router.get('/secure/data', middlewares_1.authMiddleware, (req, res) => {
    res.status(200).json({ message: 'Acceso autorizado con token válido' });
});
