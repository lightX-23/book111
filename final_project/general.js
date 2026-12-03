// Axios async/await functions for the Express Book Review API.
const axios = require('axios');
const BASE_URL = process.env.BOOK_API_URL || 'http://localhost:5000';

async function getAllBooks() {
  const { data } = await axios.get(`${BASE_URL}/`);
  return data;
}
async function getBooksByISBN(isbn) {
  const { data } = await axios.get(`${BASE_URL}/isbn/${encodeURIComponent(isbn)}`);
  return data;
}
async function getBooksByAuthor(author) {
  const { data } = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
  return data;
}
async function getBooksByTitle(title) {
  const { data } = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
  return data;
}
module.exports = { getAllBooks, getBooksByISBN, getBooksByAuthor, getBooksByTitle };
