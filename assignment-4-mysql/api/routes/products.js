const express = require('express');
const { getPool } = require('../db/pool');

const router = express.Router();

// these two come before /:id so "bread" and "eggs" are not read as an id

router.patch('/bread/price', async (req, res, next) => {
  try {
    const [result] = await getPool().query(
      'UPDATE Products SET Price = ? WHERE ProductName = ?',
      [25.0, 'Bread']
    );
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Bread was not found' });
    }
    res.json({ message: 'price of Bread is now 25.00' });
  } catch (err) {
    next(err);
  }
});

router.delete('/eggs', async (req, res, next) => {
  try {
    const [result] = await getPool().query('DELETE FROM Products WHERE ProductName = ?', ['Eggs']);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: 'Eggs was not found' });
    }
    res.json({ message: 'Eggs deleted' });
  } catch (err) {
    next(err);
  }
});

router.post('/', async (req, res, next) => {
  const { productName, price, stockQuantity, supplierId } = req.body;

  if (!productName || price === undefined || stockQuantity === undefined) {
    return res.status(400).json({ message: 'productName, price and stockQuantity are required' });
  }

  try {
    const [result] = await getPool().query(
      'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
      [productName, price, stockQuantity, supplierId ?? null]
    );

    res.status(201).json({
      ProductID: result.insertId,
      ProductName: productName,
      Price: price,
      StockQuantity: stockQuantity,
      SupplierID: supplierId ?? null
    });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await getPool().query('SELECT * FROM Products ORDER BY ProductID');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'id must be a number' });
  }

  try {
    const [rows] = await getPool().query('SELECT * FROM Products WHERE ProductID = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({ message: `product ${id} was not found` });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

const editable = {
  productName: 'ProductName',
  price: 'Price',
  stockQuantity: 'StockQuantity',
  supplierId: 'SupplierID'
};

router.put('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'id must be a number' });
  }

  const columns = [];
  const values = [];

  for (const [field, column] of Object.entries(editable)) {
    if (req.body[field] !== undefined) {
      columns.push(`${column} = ?`);
      values.push(req.body[field]);
    }
  }

  if (columns.length === 0) {
    return res.status(400).json({ message: 'send at least one field to update' });
  }

  try {
    values.push(id);
    const [result] = await getPool().query(
      `UPDATE Products SET ${columns.join(', ')} WHERE ProductID = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `product ${id} was not found` });
    }

    const [rows] = await getPool().query('SELECT * FROM Products WHERE ProductID = ?', [id]);
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.delete('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'id must be a number' });
  }

  try {
    const [result] = await getPool().query('DELETE FROM Products WHERE ProductID = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `product ${id} was not found` });
    }
    res.json({ message: `product ${id} deleted` });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
