const express = require('express');
const books = require('./booksdb.js');
const { isValid, users } = require('./auth_users.js');
const publicUsers = express.Router();
publicUsers.post('/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'Username and password are required' });
  if (isValid(username)) return res.status(409).json({ message: 'User already exists' });
  users.push({ username, password });
  return res.status(201).json({ message: 'User successfully registered. You can now log in.' });
});
publicUsers.get('/', (_req, res) => res.json(books));
publicUsers.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  return book ? res.json(book) : res.status(404).json({ message: 'Book not found' });
});
publicUsers.get('/author/:author', (req, res) => {
  const author = decodeURIComponent(req.params.author).toLowerCase();
  const found = Object.values(books).filter(book => book.author.toLowerCase() === author);
  return found.length ? res.json(found) : res.status(404).json({ message: 'No books found for author' });
});
publicUsers.get('/title/:title', (req, res) => {
  const title = decodeURIComponent(req.params.title).toLowerCase();
  const found = Object.values(books).filter(book => book.title.toLowerCase().includes(title));
  return found.length ? res.json(found) : res.status(404).json({ message: 'No books found for title' });
});
publicUsers.get('/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  return book ? res.json(book.reviews) : res.status(404).json({ message: 'Book not found' });
});
module.exports.general = publicUsers;
