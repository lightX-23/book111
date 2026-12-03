const express = require('express');
const jwt = require('jsonwebtoken');
const { books } = require('./booksdb');
const router = express.Router();
const users = {};
const SECRET = process.env.JWT_SECRET || 'change-this-jwt-secret';

router.post('/register', (req, res) => {
  const { username, password } = req.body || {};
  if (!username || !password) return res.status(400).json({ message: 'Username and password are required' });
  if (users[username]) return res.status(409).json({ message: 'User already exists' });
  users[username] = { username, password };
  return res.status(201).json({ message: 'User successfully registered. You can now log in.' });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body || {};
  if (!users[username] || users[username].password !== password) {
    return res.status(401).json({ message: 'Invalid username or password' });
  }
  const accessToken = jwt.sign({ username }, SECRET, { expiresIn: '1h' });
  req.session.authorization = { accessToken };
  return res.json({ message: 'User successfully logged in', accessToken });
});

function authenticated(req, res, next) {
  const token = req.session.authorization?.accessToken;
  if (!token) return res.status(401).json({ message: 'User not logged in' });
  try { req.user = jwt.verify(token, SECRET); next(); }
  catch { return res.status(403).json({ message: 'Invalid or expired token' }); }
}

router.put('/auth/review/:isbn', authenticated, (req, res) => {
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({ message: 'Book not found' });
  const { review } = req.body || {};
  if (!review) return res.status(400).json({ message: 'Review is required' });
  book.reviews[req.user.username] = review;
  return res.json({ message: 'Review added/updated successfully', reviews: book.reviews });
});

router.delete('/auth/review/:isbn', authenticated, (req, res) => {
  const book = books[req.params.isbn];
  if (!book) return res.status(404).json({ message: 'Book not found' });
  if (!book.reviews[req.user.username]) return res.status(404).json({ message: 'Review not found' });
  delete book.reviews[req.user.username];
  return res.json({ message: 'Review deleted successfully', reviews: book.reviews });
});

module.exports = router;
