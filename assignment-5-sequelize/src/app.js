const express = require('express');
const { UniqueConstraintError, ValidationError, ForeignKeyConstraintError } = require('sequelize');
const AppError = require('./common/errors');
const { duplicateEmail } = require('./app/users/errors');
const app = express();

app.use(express.json());
app.use(require('./app/users/route'));
app.use('/posts', require('./app/posts/route'));
app.use('/comments', require('./app/comments/route'));
app.use((req, res) => res.status(404).json({ message: 'Route not found.' }));

app.use((error, req, res, next) => {
  if (error instanceof UniqueConstraintError && error.errors.some(item => item.path === 'email' || item.path?.endsWith('.email'))) {
    const duplicate = duplicateEmail();
    return res.status(duplicate.status).json({ message: duplicate.message });
  }
  if (error instanceof AppError) return res.status(error.status).json({ message: error.message });
  if (error instanceof UniqueConstraintError) return res.status(409).json({ message: 'Duplicate value.' });
  if (error instanceof ValidationError) {
    return res.status(400).json({ message: error.errors.map(item => item.message).join(' ') || 'Validation failed.' });
  }
  if (error instanceof ForeignKeyConstraintError) {
    return res.status(400).json({ message: 'The referenced user or post does not exist.' });
  }
  if (error.type === 'entity.parse.failed') return res.status(400).json({ message: 'Invalid JSON.' });
  if (error.type === 'entity.too.large') return res.status(413).json({ message: 'Request body is too large.' });
  console.error(error.name);
  res.status(500).json({ message: 'Something went wrong.' });
});

module.exports = app;
