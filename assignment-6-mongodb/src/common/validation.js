const { HttpError } = require('./errors');

function text(value, field) {
  if (typeof value !== 'string' || !value.trim()) {
    throw new HttpError(400, `${field} must be a non-empty string`);
  }
  return value.trim();
}

function year(value, field) {
  if (typeof value !== 'string' || !/^\d+$/.test(value) || !Number.isSafeInteger(Number(value))) {
    throw new HttpError(400, `${field} must be an integer`);
  }
  return Number(value);
}

function isDocument(value) {
  return value !== null && typeof value === 'object' && !Array.isArray(value);
}

module.exports = { text, year, isDocument };
