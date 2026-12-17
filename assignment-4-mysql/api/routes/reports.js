const express = require('express');
const { getPool } = require('../db/pool');

const router = express.Router();

router.get('/total-quantity-sold', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(`
      SELECT p.ProductID, p.ProductName, COALESCE(SUM(s.QuantitySold), 0) AS TotalSold
      FROM Products p
      LEFT JOIN Sales s ON s.ProductID = p.ProductID
      GROUP BY p.ProductID, p.ProductName
      ORDER BY p.ProductID
    `);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/highest-stock', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      'SELECT * FROM Products ORDER BY StockQuantity DESC LIMIT 1'
    );
    if (rows.length === 0) {
      return res.status(404).json({ message: 'there are no products yet' });
    }
    res.json(rows[0]);
  } catch (err) {
    next(err);
  }
});

router.get('/suppliers-starting-with-f', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(
      "SELECT * FROM Suppliers WHERE SupplierName LIKE 'F%' ORDER BY SupplierName"
    );
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/never-sold', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(`
      SELECT p.*
      FROM Products p
      LEFT JOIN Sales s ON s.ProductID = p.ProductID
      WHERE s.SaleID IS NULL
      ORDER BY p.ProductID
    `);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.get('/sales-details', async (req, res, next) => {
  try {
    const [rows] = await getPool().query(`
      SELECT p.ProductName, s.QuantitySold, s.SaleDate
      FROM Sales s
      JOIN Products p ON p.ProductID = s.ProductID
      ORDER BY s.SaleDate, s.SaleID
    `);
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
