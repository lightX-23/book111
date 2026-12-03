const axios = require('axios');
const BASE_URL = process.env.BOOK_API_URL || 'http://localhost:5000';
const getAllBooks = async () => (await axios.get(BASE_URL + '/')).data;
const getBooksByISBN = async isbn => (await axios.get(BASE_URL + '/isbn/' + encodeURIComponent(isbn))).data;
const getBooksByAuthor = async author => (await axios.get(BASE_URL + '/author/' + encodeURIComponent(author))).data;
const getBooksByTitle = async title => (await axios.get(BASE_URL + '/title/' + encodeURIComponent(title))).data;
module.exports = { getAllBooks, getBooksByISBN, getBooksByAuthor, getBooksByTitle };
