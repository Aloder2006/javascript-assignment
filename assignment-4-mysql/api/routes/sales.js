const express = require('express');
const { getPool } = require('../db/pool');

const router = express.Router();

router.post('/', async (req, res, next) => {
  const { productId, quantitySold, saleDate } = req.body;

  if (!productId || !quantitySold || !saleDate) {
    return res.status(400).json({ message: 'productId, quantitySold and saleDate are required' });
  }

  try {
    const [result] = await getPool().query(
      'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
      [productId, quantitySold, saleDate]
    );

    res.status(201).json({
      SaleID: result.insertId,
      ProductID: productId,
      QuantitySold: quantitySold,
      SaleDate: saleDate
    });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await getPool().query('SELECT * FROM Sales ORDER BY SaleID');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/product/:productId', async (req, res, next) => {
  const productId = Number(req.params.productId);
  if (!Number.isInteger(productId)) {
    return res.status(400).json({ message: 'productId must be a number' });
  }

  try {
    const [rows] = await getPool().query(
      'SELECT * FROM Sales WHERE ProductID = ? ORDER BY SaleDate',
      [productId]
    );

    if (rows.length === 0) {
      return res.status(404).json({ message: `no sales for product ${productId}` });
    }
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
