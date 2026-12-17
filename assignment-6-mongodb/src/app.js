const express = require('express');
const books = require('./app/books/route');
const collections = require('./app/collections/route');
const logs = require('./app/logs/route');
const { HttpError, handleError } = require('./common/errors');

const app = express();
app.use(express.json());
app.use('/collection', collections);
app.use('/books', books);
app.use('/logs', logs);
app.use((req, res, next) => next(new HttpError(404, 'Route not found')));
app.use(handleError);

module.exports = app;
