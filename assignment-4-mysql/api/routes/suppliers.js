const express = require('express');
const { getPool } = require('../db/pool');

const router = express.Router();

router.post('/', async (req, res, next) => {
  const { supplierName, contactNumber } = req.body;

  if (!supplierName) {
    return res.status(400).json({ message: 'supplierName is required' });
  }

  try {
    const [result] = await getPool().query(
      'INSERT INTO Suppliers (SupplierName, ContactNumber) VALUES (?, ?)',
      [supplierName, contactNumber ?? null]
    );

    res.status(201).json({
      SupplierID: result.insertId,
      SupplierName: supplierName,
      ContactNumber: contactNumber ?? null
    });
  } catch (err) {
    next(err);
  }
});

router.get('/', async (req, res, next) => {
  try {
    const [rows] = await getPool().query('SELECT * FROM Suppliers ORDER BY SupplierID');
    res.json(rows);
  } catch (err) {
    next(err);
  }
});

router.put('/:id', async (req, res, next) => {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ message: 'id must be a number' });
  }

  const columns = [];
  const values = [];

  if (req.body.supplierName !== undefined) {
    columns.push('SupplierName = ?');
    values.push(req.body.supplierName);
  }
  if (req.body.contactNumber !== undefined) {
    columns.push('ContactNumber = ?');
    values.push(req.body.contactNumber);
  }

  if (columns.length === 0) {
    return res.status(400).json({ message: 'send supplierName or contactNumber' });
  }

  try {
    values.push(id);
    const [result] = await getPool().query(
      `UPDATE Suppliers SET ${columns.join(', ')} WHERE SupplierID = ?`,
      values
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `supplier ${id} was not found` });
    }

    const [rows] = await getPool().query('SELECT * FROM Suppliers WHERE SupplierID = ?', [id]);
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
    const [result] = await getPool().query('DELETE FROM Suppliers WHERE SupplierID = ?', [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ message: `supplier ${id} was not found` });
    }
    res.json({ message: `supplier ${id} deleted` });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
