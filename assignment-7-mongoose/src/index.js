const express = require('express');
const connect = require('./common/db');
const { handleError } = require('./common/error');
const User = require('./app/users/model');
const Note = require('./app/notes/model');

const app = express();
app.use(express.json());
app.use('/users', require('./app/users/route'));
app.use('/notes', require('./app/notes/route'));
app.use((req, res) => res.status(404).json({ message: 'Route not found' }));
app.use(handleError);

async function start() {
  await connect();
  await Promise.all([User.init(), Note.init()]);
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Listening on port ${port}`));
}

start().catch(error => {
  console.error(error.message);
  process.exit(1);
});
