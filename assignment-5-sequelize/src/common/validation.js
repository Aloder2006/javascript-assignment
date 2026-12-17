const AppError = require('./errors');

function readId(value, field) {
  const text = typeof value === 'number' || typeof value === 'string' ? String(value) : '';
  if (!/^[1-9]\d*$/.test(text) || Number(text) > 2147483647) {
    throw new AppError(400, `${field} must be a positive integer.`);
  }
  return Number(text);
}

function readText(value, field) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new AppError(400, `${field} is required.`);
  }
  return value;
}

module.exports = { readId, readText };
