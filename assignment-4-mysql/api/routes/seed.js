const express = require('express');
const { getPool } = require('../db/pool');

const router = express.Router();

async function supplierId(conn, name, contact) {
  const [rows] = await conn.query('SELECT SupplierID FROM Suppliers WHERE SupplierName = ? LIMIT 1', [name]);
  if (rows.length > 0) return rows[0].SupplierID;

  const [result] = await conn.query(
    'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
    [name, contact]
  );
  return result.insertId;
}

async function productId(conn, name, price, stock, supplier) {
  const [rows] = await conn.query('SELECT ProductID FROM Products WHERE ProductName = ? LIMIT 1', [name]);
  if (rows.length > 0) return rows[0].ProductID;

  const [result] = await conn.query(
    'INSERT INTO Products (ProductName, Price, StockQuantity, SupplierID) VALUES (?, ?, ?, ?)',
    [name, price, stock, supplier]
  );
  return result.insertId;
}

router.post('/', async (req, res, next) => {
  const conn = await getPool().getConnection();

  try {
    await conn.beginTransaction();

    const freshFoods = await supplierId(conn, 'FreshFoods', '01001234567');

    const milk = await productId(conn, 'Milk', 15.0, 50, freshFoods);
    await productId(conn, 'Bread', 10.0, 30, freshFoods);
    await productId(conn, 'Eggs', 20.0, 40, freshFoods);

    const [sale] = await conn.query(
      'SELECT SaleID FROM Sales WHERE ProductID = ? AND QuantitySold = ? AND SaleDate = ?',
      [milk, 2, '2025-05-20']
    );

    if (sale.length === 0) {
      await conn.query(
        'INSERT INTO Sales (ProductID, QuantitySold, SaleDate) VALUES (?, ?, ?)',
        [milk, 2, '2025-05-20']
      );
    }

    await conn.commit();
    res.status(201).json({ message: 'FreshFoods, Milk, Bread, Eggs and the Milk sale are in the database' });
  } catch (err) {
    await conn.rollback();
    next(err);
  } finally {
    conn.release();
  }
});

module.exports = router;
