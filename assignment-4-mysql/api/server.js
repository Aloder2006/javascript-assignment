require('dotenv').config();
const express = require('express');
const { connect, getPool } = require('./db/pool');
const { createTables } = require('./db/schema');

const products = require('./routes/products');
const suppliers = require('./routes/suppliers');
const sales = require('./routes/sales');
const reports = require('./routes/reports');
const schema = require('./routes/schema');
const seed = require('./routes/seed');
const admin = require('./routes/admin');

const app = express();
app.use(express.json());

app.use('/products', products);
app.use('/suppliers', suppliers);
app.use('/sales', sales);
app.use('/reports', reports);
app.use('/schema', schema);
app.use('/seed', seed);
app.use('/admin', admin);

app.use((req, res) => {
  res.status(404).json({ message: `no route for ${req.method} ${req.originalUrl}` });
});

app.use((err, req, res, next) => {
  console.error(err.code || '', err.message);

  if (err.code === 'ER_NO_REFERENCED_ROW_2') {
    return res.status(400).json({ message: 'the supplier id or product id does not exist' });
  }
  if (err.code === 'ER_ROW_IS_REFERENCED_2') {
    return res.status(409).json({ message: 'this row is used by other records' });
  }
  res.status(500).json({ message: err.message });
});

const port = process.env.PORT || 3000;

connect()
  .then(() => createTables(getPool()))
  .then(() => {
    app.listen(port, () => console.log(`API is running on port ${port}`));
  })
  .catch((err) => {
    console.error('could not start the API:', err.message);
    process.exit(1);
  });

module.exports = app;
