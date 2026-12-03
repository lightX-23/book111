const express = require('express');
const axios = require('axios');
const { books } = require('./booksdb');
const router = express.Router();
const API_BASE = process.env.API_BASE || 'http://localhost:5000';

router.get('/', (_req, res) => res.json(books));
router.get('/isbn/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  return book ? res.json(book) : res.status(404).json({ message: 'Book not found' });
});
router.get('/author/:author', (req, res) => {
  const found = Object.values(books).filter(b => b.author.toLowerCase() === req.params.author.toLowerCase());
  return found.length ? res.json(found) : res.status(404).json({ message: 'No books found for author' });
});
router.get('/title/:title', (req, res) => {
  const q = req.params.title.toLowerCase();
  const found = Object.values(books).filter(b => b.title.toLowerCase().includes(q));
  return found.length ? res.json(found) : res.status(404).json({ message: 'No books found for title' });
});
router.get('/review/:isbn', (req, res) => {
  const book = books[req.params.isbn];
  return book ? res.json(book.reviews) : res.status(404).json({ message: 'Book not found' });
});

// Axios async/await client implementations required by the assignment.
async function getAllBooks() {
  const { data } = await axios.get(`${API_BASE}/`);
  return data;
}
async function getBooksByISBN(isbn) {
  const { data } = await axios.get(`${API_BASE}/isbn/${encodeURIComponent(isbn)}`);
  return data;
}
async function getBooksByAuthor(author) {
  const { data } = await axios.get(`${API_BASE}/author/${encodeURIComponent(author)}`);
  return data;
}
async function getBooksByTitle(title) {
  const { data } = await axios.get(`${API_BASE}/title/${encodeURIComponent(title)}`);
  return data;
}
module.exports = { router, getAllBooks, getBooksByISBN, getBooksByAuthor, getBooksByTitle };
