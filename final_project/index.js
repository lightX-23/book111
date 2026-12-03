const express = require('express');
const session = require('express-session');
const customerRoutes = require('./router/auth_users');
const generalRoutes = require('./router/general');

const app = express();
app.use(express.json());
app.use(session({
  secret: process.env.SESSION_SECRET || 'change-this-session-secret',
  resave: false,
  saveUninitialized: true
}));
app.use('/customer', customerRoutes);
app.use('/', generalRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Book Review API running on port ${PORT}`));
