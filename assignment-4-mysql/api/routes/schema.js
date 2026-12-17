const express = require('express');
const { getPool } = require('../db/pool');

const router = express.Router();

router.post('/products/category', async (req, res, next) => {
  try {
    await getPool().query('ALTER TABLE Products ADD COLUMN Category VARCHAR(50)');
    res.json({ message: 'Category column added to Products' });
  } catch (err) {
    if (err.code === 'ER_DUP_FIELDNAME') {
      return res.status(409).json({ message: 'Category column already exists' });
    }
    next(err);
  }
});

router.delete('/products/category', async (req, res, next) => {
  try {
    await getPool().query('ALTER TABLE Products DROP COLUMN Category');
    res.json({ message: 'Category column removed from Products' });
  } catch (err) {
    if (err.code === 'ER_CANT_DROP_FIELD_OR_KEY') {
      return res.status(404).json({ message: 'Category column does not exist' });
    }
    next(err);
  }
});

router.put('/suppliers/contact-number', async (req, res, next) => {
  try {
    await getPool().query('ALTER TABLE Suppliers MODIFY COLUMN ContactNumber VARCHAR(15)');
    res.json({ message: 'ContactNumber is now VARCHAR(15)' });
  } catch (err) {
    next(err);
  }
});

router.put('/products/product-name-not-null', async (req, res, next) => {
  try {
    await getPool().query('ALTER TABLE Products MODIFY COLUMN ProductName VARCHAR(100) NOT NULL');
    res.json({ message: 'ProductName is now NOT NULL' });
  } catch (err) {
    if (err.code === 'ER_INVALID_USE_OF_NULL') {
      return res.status(409).json({ message: 'some products have no name, fill them before adding the constraint' });
    }
    next(err);
  }
});

module.exports = router;
