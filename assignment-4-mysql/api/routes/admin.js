const express = require('express');
const fs = require('fs');
const path = require('path');
const { getPool, db } = require('../db/pool');

const router = express.Router();

const scriptPath = path.join(__dirname, '..', 'sql', 'store_manager.sql');

function checkAdmin(req, res, next) {
  const key = req.get('x-admin-key');
  if (!key || key !== (process.env.ADMIN_KEY || 'admin-secret')) {
    return res.status(401).json({ message: 'send the admin key in the x-admin-key header' });
  }
  next();
}

router.post('/store-manager', checkAdmin, async (req, res, next) => {
  // the script is written for store_db, so keep DB_NAME as store_db
  const script = fs
    .readFileSync(scriptPath, 'utf8')
    .replace(/\{\{PASSWORD\}\}/g, process.env.STORE_MANAGER_PASSWORD || 'Store@12345')
    .replace(/\{\{DB\}\}/g, db.database);

  const statements = script
    .split('\n')
    .filter((line) => !line.trim().startsWith('--'))
    .join('\n')
    .split(';')
    .map((s) => s.trim())
    .filter(Boolean);

  const done = [];
  try {
    for (const statement of statements) {
      await getPool().query(statement);
      done.push(statement.split('\n')[0].trim());
    }
    res.json({ message: 'store_manager is ready', statements: done });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
